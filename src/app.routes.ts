import Elysia from "elysia";
import Auth from "./modelus/auth";

const AppRoutes = new Elysia({
  prefix: "/api/v1",
}).use(Auth);

export { AppRoutes };
