import { AUTH_ERROR } from "@/errors/errors";
import { redis } from "@/lib/redis";
import { jwt } from "@elysiajs/jwt";
import { randomUUID } from "crypto";
import Elysia, { t } from "elysia";

export const accountJwt = jwt({
  name: "account_jwt",
  secret: Bun.env.JWT_ACCOUNT_SECRET,
  exp: "15m",
  schema: t.Object({
    userId: t.Number(),
    role: t.String(),
  }),
});

export const refreshJWT = jwt({
  name: "refresh_jwt",
  secret: Bun.env.JWT_REFRESH_SECRET,
  exp: "15d",
  schema: t.Object({
    userId: t.Number(),
    tokenId: t.String(),
  }),
});

export const createTokenPair = async (userId: number, role: string) => {
  const tokenId = randomUUID();

  await redis.set(`refresh:${tokenId}`, userId.toString(), "EX", 7 * 86400);

  return {
    accessToken: await accountJwt.decorator.account_jwt.sign({ userId, role }),
    refreshToken: await refreshJWT.decorator.refresh_jwt.sign({
      userId,
      tokenId,
    }),
  };
};

export const revokeRefreshToken = async (tokenId: string, redis: any) =>
  redis.del(`refresh:${tokenId}`);

export const verifyAccountToken = new Elysia().decorate(
  "verifyToken",
  async (token?: string) => {
    if (!token) throw AUTH_ERROR.UNAUTHORIZED;

    try {
      token = token.replace("Bearer ", "");
      const decoded = await accountJwt.decorator.account_jwt.verify(token);
      return decoded as { userId: number; role: string };
    } catch (error) {
      throw new Error("token error");
    }
  }
);
