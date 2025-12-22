import type { UserSelect } from "#/generated/prisma/models";
import { prisma } from "@/lib/prisma";
import { UserModel } from "./model";

export namespace UserService {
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
  export const getUserList = async (data: UserModel.userListQuery) => {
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
