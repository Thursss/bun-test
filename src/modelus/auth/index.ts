import { Elysia } from "elysia";
import { AuthModel } from "./model";
import { AuthService } from "./service";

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
      async ({ body }) => {
        const res = await AuthService.login(body);
        return res;
      },
      {
        body: AuthModel.loginBody,
        detail: {
          summary: "用户登录",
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
