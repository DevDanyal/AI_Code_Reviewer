import jwt from '@fastify/jwt';

export function generateTokens(userId: string) {
  const secret = process.env.JWT_SECRET || 'dev-secret-key';

  const accessToken = jwt.sign(
    { sub: userId },
    secret,
    { expiresIn: '1h' }
  );

  const refreshToken = jwt.sign(
    { sub: userId },
    secret,
    { expiresIn: '7d' }
  );

  return { accessToken, refreshToken };
}
