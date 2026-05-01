import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { prisma } from '@/utils/prisma';
import crypto from 'crypto';

const WebhookPayloadSchema = z.object({
  action: z.string(),
  pull_request: z.object({
    id: z.number(),
    number: z.number(),
    title: z.string(),
    body: z.string().optional(),
    state: z.string(),
    head: z.object({
      sha: z.string(),
    }),
  }),
  repository: z.object({
    id: z.number(),
    name: z.string(),
    full_name: z.string(),
  }),
});

export async function webhookRoutes(fastify: FastifyInstance) {
  fastify.post('/webhooks/github', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      // Verify webhook signature
      const signature = request.headers['x-hub-signature-256'] as string;
      const payload = JSON.stringify(request.body);

      const hmac = crypto.createHmac('sha256', process.env.GITHUB_WEBHOOK_SECRET || 'secret');
      hmac.update(payload);
      const expectedSignature = `sha256=${hmac.digest('hex')}`;

      if (signature !== expectedSignature) {
        return reply.status(401).send({ error: 'Invalid signature' });
      }

      const webhookData = WebhookPayloadSchema.parse(request.body);

      // Only process PR opened, synchronize, and reopened events
      if (!['opened', 'synchronize', 'reopened'].includes(webhookData.action)) {
        return reply.send({ received: true });
      }

      // Find or create repository
      let repo = await prisma.repository.findFirst({
        where: { githubId: webhookData.repository.id },
      });

      if (!repo) {
        // Repository not registered, skip
        return reply.send({ received: true });
      }

      // Find or create PR
      let pr = await prisma.pullRequest.findFirst({
        where: {
          repoId: repo.id,
          githubPrId: webhookData.pull_request.number,
        },
      });

      if (!pr) {
        pr = await prisma.pullRequest.create({
          data: {
            repoId: repo.id,
            githubPrId: webhookData.pull_request.number,
            title: webhookData.pull_request.title,
            description: webhookData.pull_request.body,
            status: 'OPEN',
          },
        });
      } else {
        // Update PR status
        pr = await prisma.pullRequest.update({
          where: { id: pr.id },
          data: {
            title: webhookData.pull_request.title,
            description: webhookData.pull_request.body,
            status: webhookData.pull_request.state === 'open' ? 'OPEN' : 'CLOSED',
          },
        });
      }

      // Create review record
      const review = await prisma.review.create({
        data: {
          prId: pr.id,
          status: 'PENDING',
        },
      });

      // Queue analysis job
      const analysisQueue = fastify.analysisQueue;
      if (analysisQueue) {
        await analysisQueue.add(
          {
            prId: pr.id,
            reviewId: review.id,
            githubPrNumber: webhookData.pull_request.number,
            repoFullName: webhookData.repository.full_name,
            headSha: webhookData.pull_request.head.sha,
          },
          {
            attempts: 3,
            backoff: {
              type: 'exponential',
              delay: 2000,
            },
          }
        );
      }

      return reply.send({ received: true, reviewId: review.id });
    } catch (error) {
      fastify.log.error(error);
      return reply.status(400).send({ error: 'Failed to process webhook' });
    }
  });
}
