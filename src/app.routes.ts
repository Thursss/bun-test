import Elysia from "elysia";
import Auth from "./modelus/auth";
import User from "./modelus/user";
import { globalErrorHandler } from "./errors";

const AppRoutes = new Elysia({
  prefix: "/api/v1",
})
  .onError(globalErrorHandler)
  .use(Auth)
  .use(User);

export { AppRoutes };
