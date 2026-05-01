import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { prisma } from '@/utils/prisma';
import { generateTokens } from '@/utils/jwt';

const GitHubCallbackSchema = z.object({
  code: z.string(),
  state: z.string().optional(),
});

export async function authRoutes(fastify: FastifyInstance) {
  // Initiate GitHub OAuth
  fastify.get('/auth/github', async (request: FastifyRequest, reply: FastifyReply) => {
    const clientId = process.env.GITHUB_CLIENT_ID;
    const redirectUri = process.env.GITHUB_CALLBACK_URL;
    const state = Math.random().toString(36).substring(7);

    const url = new URL('https://github.com/login/oauth/authorize');
    url.searchParams.append('client_id', clientId!);
    url.searchParams.append('redirect_uri', redirectUri!);
    url.searchParams.append('scope', 'repo read:user user:email');
    url.searchParams.append('state', state);

    return reply.redirect(url.toString());
  });

  // GitHub OAuth callback
  fastify.get('/auth/callback', async (request: FastifyRequest, reply: FastifyReply) => {
    const { code } = GitHubCallbackSchema.parse(request.query);

    try {
      // Exchange code for access token
      const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code,
        }),
      });

      const tokenData = await tokenResponse.json() as { access_token: string };

      // Get user info from GitHub
      const userResponse = await fetch('https://api.github.com/user', {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
          Accept: 'application/vnd.github.v3+json',
        },
      });

      const githubUser = await userResponse.json() as {
        id: number;
        login: string;
        name: string;
        email: string;
        avatar_url: string;
      };

      // Upsert user in database
      const user = await prisma.user.upsert({
        where: { githubId: githubUser.id.toString() },
        update: {
          name: githubUser.name || githubUser.login,
          email: githubUser.email,
          avatarUrl: githubUser.avatar_url,
        },
        create: {
          githubId: githubUser.id.toString(),
          email: githubUser.email,
          name: githubUser.name || githubUser.login,
          avatarUrl: githubUser.avatar_url,
        },
      });

      // Generate JWT tokens
      const { accessToken, refreshToken } = generateTokens(user.id);

      // Set refresh token as HTTP-only cookie
      reply.setCookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60, // 7 days
      });

      // Redirect to frontend with access token
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
      return reply.redirect(`${frontendUrl}/auth/callback?token=${accessToken}`);
    } catch (error) {
      fastify.log.error(error);
      return reply.status(500).send({ error: 'Authentication failed' });
    }
  });

  // Logout
  fastify.post('/auth/logout', async (request: FastifyRequest, reply: FastifyReply) => {
    reply.clearCookie('refreshToken');
    return reply.send({ success: true });
  });

  // Refresh token
  fastify.post('/auth/refresh', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const refreshToken = request.cookies.refreshToken;
      if (!refreshToken) {
        return reply.status(401).send({ error: 'No refresh token' });
      }

      const decoded = fastify.jwt.verify(refreshToken) as { sub: string };
      const user = await prisma.user.findUnique({ where: { id: decoded.sub } });

      if (!user) {
        return reply.status(401).send({ error: 'User not found' });
      }

      const { accessToken, refreshToken: newRefreshToken } = generateTokens(user.id);

      reply.setCookie('refreshToken', newRefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60,
      });

      return reply.send({ accessToken });
    } catch (error) {
      fastify.log.error(error);
      return reply.status(401).send({ error: 'Invalid refresh token' });
    }
  });

  // Get current user
  fastify.get('/auth/me', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify();
      const user = await prisma.user.findUnique({
        where: { id: request.user.sub },
        include: {
          teamMembers: {
            include: { team: true },
          },
        },
      });

      return reply.send(user);
    } catch (error) {
      return reply.status(401).send({ error: 'Unauthorized' });
    }
  });
}
