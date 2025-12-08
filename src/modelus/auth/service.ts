import { AuthModel } from "./model";
import { prisma } from "@/lib/prisma";
import type { UserSelect } from "#/generated/prisma/models";

export namespace AuthService {
  const selectColumns: UserSelect = {
    id: true,
    email: true,
    name: true,
    phone: true,
    sex: true,
    age: true,
    createdAt: true,
    posts: true,
  };

  export const register = async (data: AuthModel.registerBody) => {
    try {
      const user = await prisma.user.create({
        data: {
          email: data.email,
          name: data.name,
          phone: data.phone,
          sex: data.sex,
          password: data.password,
          age: data.age,
        },
        select: selectColumns,
      });
      return {
        code: 200,
        message: "注册成功",
        data: user,
      };
    } catch (error) {
      console.log(error);
      return {
        code: 500,
        message: "注册失败",
        data: error,
      };
    }
  };

  export const login = async (data: AuthModel.loginBody) => {
    try {
      const user = await prisma.user.findFirst({
        where: {
          email: data.account,
          password: data.password,
        },
        select: selectColumns,
      });
      if (user) {
        return {
          code: 200,
          message: "登录成功",
          data: user,
        };
      } else {
        return {
          code: 400,
          message: "账号或密码错误",
          data: null,
        };
      }
    } catch (error) {
      return {
        code: 500,
        message: "登录失败",
        data: error,
      };
    }
  };

  export const resetPassword = async (data: AuthModel.resetPasswordBody) => {
    try {
      const user = await prisma.user.update({
        where: {
          email: data.account,
        },
        data: {
          password: data.password,
        },
        select: selectColumns,
      });
      if (user) {
        return {
          code: 200,
          message: "重置密码成功",
          data: user,
        };
      } else {
        return {
          code: 400,
          message: "重置密码失败",
          data: null,
        };
      }
    } catch (error) {
      return {
        code: 500,
        message: "重置密码失败",
        data: error,
      };
    }
  };

  export const getUserList = async (data: AuthModel.userListQuery) => {
    try {
      const user = await prisma.user.findMany({
        skip: (data.page - 1) * data.pageSize,
        take: data.pageSize,
        where: {
          id: data.id ? Number(data.id) : undefined,
          email: data.account
            ? {
                contains: data.account,
              }
            : undefined,
          name: data.name
            ? {
                contains: data.name,
              }
            : undefined,
          phone: data.phone
            ? {
                contains: data.phone,
              }
            : undefined,
        },
        select: selectColumns,
      });
      const total = await prisma.user.count({
        where: {
          id: data.id ? Number(data.id) : undefined,
          email: data.account
            ? {
                contains: data.account,
              }
            : undefined,
          name: data.name
            ? {
                contains: data.name,
              }
            : undefined,
          phone: data.phone
            ? {
                contains: data.phone,
              }
            : undefined,
        },
      });
      if (user) {
        return {
          code: 200,
          message: "获取用户列表成功",
          data: user,
          pageInfo: {
            total,
            page: data.page,
            pageSize: data.pageSize,
          },
        };
      } else {
        return {
          code: 400,
          message: "获取用户列表失败",
          data: null,
        };
      }
    } catch (error) {
      return {
        code: 500,
        message: "获取用户列表失败",
        data: error,
      };
    }
  };
}
