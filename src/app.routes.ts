import Elysia from "elysia";
import Auth from "./models/auth";
import User from "./models/user";
import { globalErrorHandler } from "./errors";
import { accountJwt, refreshJWT } from "./plugins/jwt";
import { AUTH_ERROR } from "./errors/errors";

const AppJwtRouters = new Elysia()
  .use(accountJwt)
  .use(refreshJWT)
  .guard(
    {
      beforeHandle: async ({ headers, account_jwt }) => {
        const token = headers.authorization?.replace("Bearer ", "");
        if (!token) throw AUTH_ERROR.UNAUTHORIZED;

        const payload = await account_jwt.verify(token);
        if (!payload) throw AUTH_ERROR.TOKEN_EXPIRED;
      },
    },
    (app) => app.use(User)
  );

const AppRoutes = new Elysia({
  prefix: "/api/v1",
})
  .onError(globalErrorHandler)
  .use(Auth)
  .use(AppJwtRouters);


export { AppRoutes };
