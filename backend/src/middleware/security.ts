import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import helmet from '@fastify/helmet';
import { prisma } from '@/utils/prisma';

export async function securityMiddleware(fastify: FastifyInstance) {
  // Security headers
  await fastify.register(helmet, {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', 'https:'],
      },
    },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true,
    },
  });

  // Input validation middleware
  fastify.addHook('preHandler', async (request: FastifyRequest, reply: FastifyReply) => {
    // Validate request size
    if (request.headers['content-length']) {
      const contentLength = parseInt(request.headers['content-length'], 10);
      if (contentLength > 10 * 1024 * 1024) {
        // 10MB limit
        return reply.status(413).send({ error: 'Payload too large' });
      }
    }
  });

  // CSRF protection for state-changing requests
  fastify.addHook('preHandler', async (request: FastifyRequest, reply: FastifyReply) => {
    if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(request.method)) {
      // Verify origin matches
      const origin = request.headers.origin;
      const allowedOrigins = [
        process.env.FRONTEND_URL || 'http://localhost:3000',
      ];

      if (origin && !allowedOrigins.includes(origin)) {
        return reply.status(403).send({ error: 'CSRF validation failed' });
      }
    }
  });

  // Audit logging
  fastify.addHook('onResponse', async (request: FastifyRequest, reply: FastifyReply) => {
    // Log sensitive operations
    if (
      request.user &&
      ['POST', 'PUT', 'DELETE', 'PATCH'].includes(request.method) &&
      !request.url.includes('/auth')
    ) {
      try {
        // Extract team ID from request if available
        const teamId = (request.body as any)?.teamId ||
          (request.params as any)?.teamId;

        if (teamId) {
          await prisma.auditLog.create({
            data: {
              teamId,
              userId: request.user.sub,
              action: `${request.method} ${request.url}`,
              resourceType: request.url.split('/')[1],
              resourceId: (request.params as any)?.id || '',
              changes: request.body,
            },
          });
        }
      } catch (error) {
        fastify.log.error('Audit logging error:', error);
      }
    }
  });
}
