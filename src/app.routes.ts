import Elysia from "elysia";
import Auth from "./modelus/auth";
import User from "./modelus/user";

const AppRoutes = new Elysia({
  prefix: "/api/v1",
})
  .use(Auth)
  .use(User);

export { AppRoutes };
