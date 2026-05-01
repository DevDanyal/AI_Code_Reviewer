import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { prisma } from '@/utils/prisma';

const ApproveSuggestionSchema = z.object({
  status: z.enum(['APPROVED', 'DISMISSED']),
});

export async function reviewRoutes(fastify: FastifyInstance) {
  // Get PRs for a repository
  fastify.get('/repos/:repoId/prs', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify();

      const { repoId } = request.params as { repoId: string };

      // Verify user has access to repo
      const repo = await prisma.repository.findUnique({
        where: { id: repoId },
        include: { team: { include: { members: true } } },
      });

      if (!repo) {
        return reply.status(404).send({ error: 'Repository not found' });
      }

      const isMember = repo.team.members.some((m) => m.userId === request.user.sub);
      if (!isMember) {
        return reply.status(403).send({ error: 'Forbidden' });
      }

      const prs = await prisma.pullRequest.findMany({
        where: { repoId },
        include: { reviews: true },
        orderBy: { createdAt: 'desc' },
      });

      return reply.send(prs);
    } catch (error) {
      return reply.status(401).send({ error: 'Unauthorized' });
    }
  });

  // Get PR details with reviews
  fastify.get('/prs/:prId', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify();

      const { prId } = request.params as { prId: string };

      const pr = await prisma.pullRequest.findUnique({
        where: { id: prId },
        include: {
          repo: {
            include: { team: { include: { members: true } } },
          },
          reviews: {
            include: { suggestions: true },
          },
        },
      });

      if (!pr) {
        return reply.status(404).send({ error: 'PR not found' });
      }

      const isMember = pr.repo.team.members.some((m) => m.userId === request.user.sub);
      if (!isMember) {
        return reply.status(403).send({ error: 'Forbidden' });
      }

      return reply.send(pr);
    } catch (error) {
      return reply.status(401).send({ error: 'Unauthorized' });
    }
  });

  // Get review results
  fastify.get('/reviews/:reviewId', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify();

      const { reviewId } = request.params as { reviewId: string };

      const review = await prisma.review.findUnique({
        where: { id: reviewId },
        include: {
          pr: {
            include: {
              repo: {
                include: { team: { include: { members: true } } },
              },
            },
          },
          suggestions: true,
        },
      });

      if (!review) {
        return reply.status(404).send({ error: 'Review not found' });
      }

      const isMember = review.pr.repo.team.members.some((m) => m.userId === request.user.sub);
      if (!isMember) {
        return reply.status(403).send({ error: 'Forbidden' });
      }

      return reply.send(review);
    } catch (error) {
      return reply.status(401).send({ error: 'Unauthorized' });
    }
  });

  // Approve/dismiss suggestion
  fastify.post(
    '/reviews/:reviewId/suggestions/:suggestionId/action',
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        await request.jwtVerify();

        const { reviewId, suggestionId } = request.params as { reviewId: string; suggestionId: string };
        const { status } = ApproveSuggestionSchema.parse(request.body);

        const review = await prisma.review.findUnique({
          where: { id: reviewId },
          include: {
            pr: {
              include: {
                repo: {
                  include: { team: { include: { members: true } } },
                },
              },
            },
          },
        });

        if (!review) {
          return reply.status(404).send({ error: 'Review not found' });
        }

        const isMember = review.pr.repo.team.members.some((m) => m.userId === request.user.sub);
        if (!isMember) {
          return reply.status(403).send({ error: 'Forbidden' });
        }

        const suggestion = await prisma.suggestion.update({
          where: { id: suggestionId },
          data: { status },
        });

        return reply.send(suggestion);
      } catch (error) {
        fastify.log.error(error);
        return reply.status(400).send({ error: 'Failed to update suggestion' });
      }
    }
  );
}
