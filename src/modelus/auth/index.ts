import { Elysia } from "elysia";
import { AuthModel } from "./model";
import { AuthService } from "./service";

const Auth = new Elysia({
  tags: ["用户管理"],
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
    .get(
      "/user-list",
      async ({ query }) => {
        const res = await AuthService.getUserList(query);
        return res;
      },
      {
        query: AuthModel.userListQuery,
        detail: {
          summary: "获取用户列表",
        },
      }
    )
);

export default Auth;
