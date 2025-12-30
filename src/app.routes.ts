import Elysia from "elysia";
import Auth from "./models/auth";
import User from "./models/user";
import Upload from "./models/upload";
import { globalErrorHandler } from "./errors";
import { verifyAccountToken } from "./plugins/jwt";
import { AUTH_ERROR } from "./errors/errors";

const AppJwtRouters = new Elysia().use(verifyAccountToken).guard(
  {
    beforeHandle: async ({ headers, verifyToken }) => {
      const payload = await verifyToken(headers.authorization);
      if (!payload) throw AUTH_ERROR.TOKEN_EXPIRED;
    },
  },
  (app) => app.use(User).use(Upload)
);

const AppRoutes = new Elysia({
  prefix: "/api/v1",
})
  .onError(globalErrorHandler)
  .use(Auth)
  .use(AppJwtRouters);


export { AppRoutes };
