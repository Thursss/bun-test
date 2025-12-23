import { Elysia } from "elysia";
import { AuthModel } from "./model";
import { AuthService } from "./service";
import { createTokenPair } from "@/plugins/jwt";
import { redis } from "@/lib/redis";
import { AUTH_ERROR, AuthError } from "@/errors/errors";

const Auth = new Elysia({
  tags: ["权限管理"],
}).group("/auth", (app) =>
  app
    .post(
      "/register",
      async ({ body }) => {
        const res = await AuthService.register(body);
        return res;
      },
      {
        body: AuthModel.registerBody,
        detail: {
          summary: "用户注册",
        },
      }
    )
    .post(
      "/login",
      async ({ body, cookie: { refresh_token } }) => {
        const res = await AuthService.login(body);
        if (res.code === 200 && res.data) {
          const { accessToken, refreshToken } = await createTokenPair(
            res.data.id,
            "user"
          );

          // Set tokens in cookies
          refresh_token.set({
            value: refreshToken,
            httpOnly: true,
            maxAge: 7 * 86400,
            sameSite: "strict",
            path: "/",
          });

          res.data = {
            ...res.data,
            token: accessToken,
          };
        }
        return res;
      },
      {
        cookie: AuthModel.cookie,
        body: AuthModel.loginBody,
        detail: {
          summary: "用户登录",
        },
      }
    )
    .post(
      "/refreshToken",
      async ({ cookie: { refresh_token } }) => {
        const token = refresh_token.value;
        if (!token) {
          return {
            code: 401,
            message: "未提供刷新令牌",
            data: null,
          };
        }

        // Verify the refresh token
        const decoded = await AuthService.verifyRefreshToken(token);
        if (!decoded) {
          throw AUTH_ERROR.TOKEN_EXPIRED;
        }

        // Check if the token is revoked
        const userId = await redis.get(`refresh:${decoded.tokenId}`);
        if (!userId) {
          throw AUTH_ERROR.TOKEN_REVOKED;
        }
        // del old token
        await redis.del(`refresh:${decoded.tokenId}`);

        // Create new token pair
        const { accessToken, refreshToken } = await createTokenPair(
          parseInt(userId),
          "user"
        );
        // Set new refresh token in cookie
        refresh_token.set({
          value: refreshToken,
          httpOnly: true,
          maxAge: 7 * 86400,
          sameSite: "strict",
          path: "/",
        });

        return {
          code: 200,
          message: "令牌刷新成功",
          data: {
            token: accessToken,
          },
        };
      },
      {
        cookie: AuthModel.cookie,
        detail: {
          summary: "刷新令牌",
        },
      }
    )
    .post(
      "/logout",
      async ({ cookie: { refresh_token } }) => {
        const token = refresh_token.value;

        if (!token) {
          return {
            code: 400,
            message: "未提供刷新令牌",
            data: null,
          };
        }

        const decoded = await AuthService.verifyRefreshToken(token);
        if (decoded) {
          await redis.del(`refresh:${decoded.tokenId}`);
        }

        return {
          code: 200,
          message: "注销成功",
          data: null,
        };
      },
      {
        cookie: AuthModel.cookie,
        detail: {
          summary: "用户注销",
        },
      }
    )
    .put(
      "/reset-password",
      async ({ body }) => {
        const res = await AuthService.resetPassword(body);
        return res;
      },
      {
        body: AuthModel.resetPasswordBody,
        detail: {
          summary: "重置密码",
        },
      }
    )
    .post(
      "sendVerifyCode",
      async ({ body }) => {
        const res = await AuthService.sendVerifyCode(body);
        return res;
      },
      {
        body: AuthModel.sendVerifyCodeBody,
        detail: {
          summary: "发送验证码",
        },
      }
    )
);

export default Auth;
