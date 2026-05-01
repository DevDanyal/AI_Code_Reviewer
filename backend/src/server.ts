import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import rateLimit from '@fastify/rate-limit';
import { config } from 'dotenv';
import { authRoutes } from '@/routes/auth';
import { teamRoutes } from '@/routes/teams';
import { reviewRoutes } from '@/routes/reviews';
import { webhookRoutes } from '@/routes/webhooks';
import { createAnalysisQueue, setWebSocketNotifier } from '@/utils/queue';
import { securityMiddleware } from '@/middleware/security';
import { setupWebSocket } from '@/utils/websocket';

config();

const fastify = Fastify({
  logger: true,
});

// Create analysis queue
const analysisQueue = createAnalysisQueue();

// Attach queue to fastify instance for access in routes
fastify.decorate('analysisQueue', analysisQueue);

// Setup WebSocket
const wsNotifier = setupWebSocket(fastify);
setWebSocketNotifier(wsNotifier);

// Register plugins
await fastify.register(cors, {
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
});

await fastify.register(jwt, {
  secret: process.env.JWT_SECRET || 'dev-secret-key',
});

await fastify.register(rateLimit, {
  max: 100,
  timeWindow: '1 minute',
});

// Register security middleware
await securityMiddleware(fastify);

// Register routes
await fastify.register(authRoutes);
await fastify.register(teamRoutes);
await fastify.register(reviewRoutes);
await fastify.register(webhookRoutes);

// Health check
fastify.get('/health', async () => {
  return { status: 'ok' };
});

// Start server
const start = async () => {
  try {
    const port = parseInt(process.env.BACKEND_PORT || '3001', 10);
    await fastify.listen({ port, host: '0.0.0.0' });
    console.log(`Server running at http://localhost:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
