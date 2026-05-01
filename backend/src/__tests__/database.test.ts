import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { prisma } from '@/utils/prisma';

describe('Database', () => {
  beforeAll(async () => {
    // Setup test database
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('should create a user', async () => {
    const user = await prisma.user.create({
      data: {
        email: 'test@example.com',
        name: 'Test User',
        githubId: 'test-123',
      },
    });

    expect(user.email).toBe('test@example.com');
    expect(user.githubId).toBe('test-123');

    // Cleanup
    await prisma.user.delete({ where: { id: user.id } });
  });

  it('should create a team with owner', async () => {
    const user = await prisma.user.create({
      data: {
        email: 'owner@example.com',
        name: 'Team Owner',
        githubId: 'owner-123',
      },
    });

    const team = await prisma.team.create({
      data: {
        name: 'Test Team',
        slug: 'test-team',
        ownerId: user.id,
        members: {
          create: {
            userId: user.id,
            role: 'ADMIN',
          },
        },
      },
      include: { members: true },
    });

    expect(team.name).toBe('Test Team');
    expect(team.members).toHaveLength(1);

    // Cleanup
    await prisma.team.delete({ where: { id: team.id } });
    await prisma.user.delete({ where: { id: user.id } });
  });
});
