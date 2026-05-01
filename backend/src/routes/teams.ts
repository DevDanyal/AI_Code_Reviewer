import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { prisma } from '@/utils/prisma';

const CreateTeamSchema = z.object({
  name: z.string().min(1).max(100),
});

const UpdateTeamSchema = z.object({
  name: z.string().min(1).max(100).optional(),
});

const AddRepoSchema = z.object({
  githubUrl: z.string().url(),
});

export async function teamRoutes(fastify: FastifyInstance) {
  // Get user's teams
  fastify.get('/teams', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify();

      const teams = await prisma.team.findMany({
        where: {
          members: {
            some: { userId: request.user.sub },
          },
        },
        include: {
          members: true,
          repos: true,
        },
      });

      return reply.send(teams);
    } catch (error) {
      return reply.status(401).send({ error: 'Unauthorized' });
    }
  });

  // Create team
  fastify.post('/teams', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify();

      const { name } = CreateTeamSchema.parse(request.body);

      const slug = name.toLowerCase().replace(/\s+/g, '-');

      const team = await prisma.team.create({
        data: {
          name,
          slug,
          ownerId: request.user.sub,
          members: {
            create: {
              userId: request.user.sub,
              role: 'ADMIN',
            },
          },
        },
        include: { members: true },
      });

      return reply.status(201).send(team);
    } catch (error) {
      fastify.log.error(error);
      return reply.status(400).send({ error: 'Failed to create team' });
    }
  });

  // Get team details
  fastify.get('/teams/:teamId', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify();

      const { teamId } = request.params as { teamId: string };

      const team = await prisma.team.findUnique({
        where: { id: teamId },
        include: {
          members: {
            include: { user: true },
          },
          repos: true,
        },
      });

      if (!team) {
        return reply.status(404).send({ error: 'Team not found' });
      }

      // Check if user is member
      const isMember = team.members.some((m) => m.userId === request.user.sub);
      if (!isMember) {
        return reply.status(403).send({ error: 'Forbidden' });
      }

      return reply.send(team);
    } catch (error) {
      return reply.status(401).send({ error: 'Unauthorized' });
    }
  });

  // Add repository to team
  fastify.post('/teams/:teamId/repos', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify();

      const { teamId } = request.params as { teamId: string };
      const { githubUrl } = AddRepoSchema.parse(request.body);

      // Verify user is team admin
      const team = await prisma.team.findUnique({
        where: { id: teamId },
        include: { members: true },
      });

      if (!team) {
        return reply.status(404).send({ error: 'Team not found' });
      }

      const member = team.members.find((m) => m.userId === request.user.sub);
      if (!member || member.role !== 'ADMIN') {
        return reply.status(403).send({ error: 'Only admins can add repos' });
      }

      // Parse GitHub URL to get owner and repo name
      const urlParts = githubUrl.replace('https://github.com/', '').split('/');
      const [owner, repoName] = urlParts;

      // Fetch repo info from GitHub API
      const repoResponse = await fetch(`https://api.github.com/repos/${owner}/${repoName}`, {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          Accept: 'application/vnd.github.v3+json',
        },
      });

      if (!repoResponse.ok) {
        return reply.status(400).send({ error: 'Repository not found on GitHub' });
      }

      const repoData = await repoResponse.json() as {
        id: number;
        name: string;
        html_url: string;
        language: string;
      };

      const repo = await prisma.repository.create({
        data: {
          teamId,
          githubId: repoData.id,
          name: repoData.name,
          url: repoData.html_url,
          language: repoData.language,
        },
      });

      return reply.status(201).send(repo);
    } catch (error) {
      fastify.log.error(error);
      return reply.status(400).send({ error: 'Failed to add repository' });
    }
  });

  // Remove repository
  fastify.delete('/teams/:teamId/repos/:repoId', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify();

      const { teamId, repoId } = request.params as { teamId: string; repoId: string };

      // Verify user is team admin
      const team = await prisma.team.findUnique({
        where: { id: teamId },
        include: { members: true },
      });

      if (!team) {
        return reply.status(404).send({ error: 'Team not found' });
      }

      const member = team.members.find((m) => m.userId === request.user.sub);
      if (!member || member.role !== 'ADMIN') {
        return reply.status(403).send({ error: 'Only admins can remove repos' });
      }

      await prisma.repository.delete({
        where: { id: repoId },
      });

      return reply.send({ success: true });
    } catch (error) {
      fastify.log.error(error);
      return reply.status(400).send({ error: 'Failed to remove repository' });
    }
  });
}
