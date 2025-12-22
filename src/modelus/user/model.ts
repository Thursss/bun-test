import { t } from "elysia";

export namespace UserModel {
  // 用户列表
  export const userListQuery = t.Object({
    id: t.Optional(
      t.String({
        description: "用户id",
        error: "用户id格式错误",
      })
    ),
    account: t.Optional(
      t.String({
        description: "用户邮箱",
        error: "邮箱格式错误",
      })
    ),
    name: t.Optional(
      t.String({
        description: "用户名",
        error: "用户名格式错误",
      })
    ),
    phone: t.Optional(
      t.String({
        pattern: "^1[3-9]\\d{9}$",
        description: "用户手机号",
        error: "手机号格式错误",
      })
    ),
    page: t.Number({
      minimum: 1,
      description: "页码",
      default: 1,
      error: "页码格式错误",
    }),
    pageSize: t.Number({
      minimum: 0,
      description: "每页条数",
      default: 10,
      error: "每页条数格式错误",
    }),
  });
  export type userListQuery = typeof userListQuery.static;
}
