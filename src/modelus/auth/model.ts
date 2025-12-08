import { t } from "elysia";

export namespace AuthModel {
  export const registerBody = t.Object({
    email: t.String({
      format: "email",
      description: "用户邮箱",
      default: "333@qq.com",
      error: "邮箱格式错误",
    }),
    verify_code: t.String({
      pattern: "^\\d{6}$",
      description: "验证码",
      error: "验证码格式错误",
      default: "123456",
    }),
    password: t.String(),
    password_confirm: t.String(),
    name: t.Optional(
      t.String({
        description: "用户名",
        default: "elysia",
        error: "用户名格式错误",
      })
    ),
    phone: t.Optional(
      t.String({
        pattern: "^1[3-9]\\d{9}$",
        description: "用户手机号",
        default: "15526433153",
        error: "手机号格式错误",
      })
    ),
    sex: t.UnionEnum([0, 1], {
      description: "用户性别 1 为男 0 为女",
      default: 0,
      error: "性别格式错误",
    }),
    age: t.Optional(
      t.Number({
        description: "用户年龄",
        default: 18,
        error: "年龄格式错误",
      })
    ),
  });
  export type registerBody = typeof registerBody.static;

  //登录
  export const loginBody = t.Object({
    account: t.String({
      description: "用户邮箱",
      default: "<EMAIL>",
      error: "邮箱格式错误",
    }),
    password: t.String({
      minLength: 6,
      description: "用户密码",
      default: "<PASSWORD>",
      error: "密码格式错误",
    }),
  });
  export type loginBody = typeof loginBody.static;

  //   重置密码
  export const resetPasswordBody = t.Object({
    account: t.String({
      format: "email",
      description: "用户邮箱",
      default: "<EMAIL>",
      error: "邮箱格式错误",
    }),
    verify_code: t.String({
      pattern: "^\\d{6}$",
      description: "验证码",
      error: "验证码格式错误",
      default: "123456",
    }),
    password: t.String({
      minLength: 6,
      description: "用户密码",
      default: "<PASSWORD>",
      error: "密码格式错误",
    }),
    password_confirm: t.String({
      minLength: 6,
      description: "用户密码",
      default: "<PASSWORD>",
      error: "密码格式错误",
    }),
  });
  export type resetPasswordBody = typeof resetPasswordBody.static;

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
