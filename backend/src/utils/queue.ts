import Bull from 'bull';
import { prisma } from '@/utils/prisma';
import { analyzePRDiff, fetchPRDiff, postReviewComment } from '@/services/claude';

let wsNotifier: any = null;

export function setWebSocketNotifier(notifier: any) {
  wsNotifier = notifier;
}

export function createAnalysisQueue() {
  const queue = new Bull('code-analysis', {
    redis: process.env.REDIS_URL || 'redis://localhost:6379',
  });

  queue.process(async (job) => {
    const { prId, reviewId, githubPrNumber, repoFullName } = job.data;

    try {
      // Update review status to processing
      await prisma.review.update({
        where: { id: reviewId },
        data: { status: 'PENDING' },
      });

      // Fetch PR diff from GitHub
      const diff = await fetchPRDiff(repoFullName, githubPrNumber);

      // Analyze with Claude
      const startTime = Date.now();
      const suggestions = await analyzePRDiff(diff);
      const analysisTime = Date.now() - startTime;

      // Save suggestions to database
      await prisma.suggestion.createMany({
        data: suggestions.map((s) => ({
          reviewId,
          filePath: s.filePath,
          lineNumber: s.lineNumber,
          type: s.type,
          severity: s.severity,
          message: s.message,
          suggestedFix: s.suggestedFix,
          confidence: s.confidence,
          status: 'PENDING',
        })),
      });

      // Update review status to completed
      const review = await prisma.review.update({
        where: { id: reviewId },
        data: {
          status: 'COMPLETED',
          analysisTime,
        },
        include: { pr: { include: { repo: { include: { team: true } } } } },
      });

      // Post review comment to GitHub
      await postReviewComment(repoFullName, githubPrNumber, suggestions);

      // Notify via WebSocket
      if (wsNotifier) {
        const teamOwnerId = review.pr.repo.team.ownerId;
        wsNotifier.notifyReviewComplete(teamOwnerId, reviewId, suggestions.length);
      }

      return { success: true, suggestionCount: suggestions.length };
    } catch (error) {
      console.error('Analysis job failed:', error);

      // Update review status to failed
      const review = await prisma.review.findUnique({
        where: { id: reviewId },
        include: { pr: { include: { repo: { include: { team: true } } } } },
      });

      await prisma.review.update({
        where: { id: reviewId },
        data: { status: 'FAILED' },
      });

      // Notify via WebSocket
      if (wsNotifier && review) {
        const teamOwnerId = review.pr.repo.team.ownerId;
        wsNotifier.notifyReviewFailed(teamOwnerId, reviewId, (error as Error).message);
      }

      throw error;
    }
  });

  // Handle job completion
  queue.on('completed', (job) => {
    console.log(`Job ${job.id} completed:`, job.returnvalue);
  });

  // Handle job failure
  queue.on('failed', (job, err) => {
    console.error(`Job ${job.id} failed:`, err.message);
  });

  return queue;
}
