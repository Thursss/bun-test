import Elysia from "elysia";
import { UserModel } from "./model";
import { UserService } from "./service";

const User = new Elysia({
  tags: ["用户管理"],
}).group("/user", (app) =>
  app.get(
    "/list",
    async ({ query }) => {
      const res = await UserService.getUserList(query);
      return res;
    },
    {
      query: UserModel.userListQuery,
      detail: {
        summary: "获取用户列表",
      },
    }
  )
);

export default User;
