import { AuthModel } from "./model";
import { prisma } from "@/lib/prisma";
import type { UserSelect } from "#/generated/prisma/models";
import { redis } from "@/lib/redis";
import { refreshJWT } from "@/plugins/jwt";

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
      // 验证密码和确认密码是否一致
      if (data.password !== data.password_confirm) {
        return {
          code: 400,
          message: "两次输入的密码不一致",
          data: null,
        };
      }

      // 验证验证码是否正确
      const storedCode = await redis.get(`verify_code:register:${data.email}`);
      if (storedCode !== data.verify_code) {
        return {
          code: 400,
          message: "验证码错误或已过期",
          data: null,
        };
      }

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
      return {
        code: 500,
        message: "注册失败",
        data: error,
      };
    }
  };

  export const login = async (
    data: AuthModel.loginBody
  ): Promise<AuthModel.loginResponse> => {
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

  export const verifyRefreshToken = async (token: string) => {
    try {
      const decoded = await refreshJWT.decorator.refresh_jwt.verify(token);
      return decoded as { userId: number; tokenId: string };
    } catch (error) {
      return null;
    }
  };

  export const resetPassword = async (data: AuthModel.resetPasswordBody) => {
    try {
      // 验证密码和确认密码是否一致
      if (data.password !== data.password_confirm) {
        return {
          code: 400,
          message: "两次输入的密码不一致",
          data: null,
        };
      }

      // 验证验证码是否正确
      const storedCode = await redis.get(
        `verify_code:reset_password:${data.account}`
      );
      if (storedCode !== data.verify_code) {
        return {
          code: 400,
          message: "验证码错误或已过期",
          data: null,
        };
      }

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

  export const sendVerifyCode = async (data: AuthModel.sendVerifyCodeBody) => {
    try {
      // 这里可以集成第三方邮件服务发送验证码
      const storedCode = await redis.get(
        `verify_code:${data.code_type}:${data.email}`
      );
      if (storedCode) {
        return {
          code: 400,
          message: "验证码已发送，请勿重复发送",
          data: null,
        };
      }

      // 验证码有效期5分钟
      redis.set(
        `verify_code:${data.code_type}:${data.email}`,
        Array(6)
          .fill(0)
          .map(() => Math.floor(Math.random() * 10))
          .join(""),
        "EX",
        300
      );

      return {
        code: 200,
        message: "验证码发送成功",
        data: null,
      };
    } catch (error) {
      return {
        code: 500,
        message: "验证码发送失败",
        data: error,
      };
    }
  };
}
