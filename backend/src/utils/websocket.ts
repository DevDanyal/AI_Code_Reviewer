import { FastifyInstance } from 'fastify';
import { WebSocketServer } from 'ws';
import { createServer } from 'http';

export function setupWebSocket(fastify: FastifyInstance) {
  const wss = new WebSocketServer({ noServer: true });

  const clients = new Map<string, Set<any>>();

  fastify.server.on('upgrade', (request, socket, head) => {
    const token = new URL(request.url || '', `http://${request.headers.host}`).searchParams.get('token');

    if (!token) {
      socket.destroy();
      return;
    }

    try {
      const decoded = fastify.jwt.verify(token) as { sub: string };
      const userId = decoded.sub;

      wss.handleUpgrade(request, socket, head, (ws) => {
        if (!clients.has(userId)) {
          clients.set(userId, new Set());
        }
        clients.get(userId)!.add(ws);

        ws.on('close', () => {
          clients.get(userId)?.delete(ws);
          if (clients.get(userId)?.size === 0) {
            clients.delete(userId);
          }
        });

        ws.on('error', (error) => {
          fastify.log.error('WebSocket error:', error);
        });
      });
    } catch (error) {
      socket.destroy();
    }
  });

  return {
    notifyReviewComplete: (userId: string, reviewId: string, suggestionCount: number) => {
      const userClients = clients.get(userId);
      if (userClients) {
        const message = JSON.stringify({
          type: 'review_complete',
          reviewId,
          suggestionCount,
          timestamp: new Date().toISOString(),
        });

        userClients.forEach((ws) => {
          if (ws.readyState === 1) {
            ws.send(message);
          }
        });
      }
    },

    notifyReviewFailed: (userId: string, reviewId: string, error: string) => {
      const userClients = clients.get(userId);
      if (userClients) {
        const message = JSON.stringify({
          type: 'review_failed',
          reviewId,
          error,
          timestamp: new Date().toISOString(),
        });

        userClients.forEach((ws) => {
          if (ws.readyState === 1) {
            ws.send(message);
          }
        });
      }
    },
  };
}
