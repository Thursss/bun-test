import { Elysia } from "elysia";
import terminalLink from "terminal-link";
import chalk from "chalk";
import { AppRoutes } from "./app.routes";
import { plugins } from "./plugins";

const app = new Elysia().use(plugins).use(AppRoutes).listen(Bun.env.PROT);

const link = terminalLink(
  `API`,
  `http://${app.server?.hostname}:${app.server?.port}/api/v1/openapi`
);
const documentLink = terminalLink(
  `API Document`,
  `http://${app.server?.hostname}:${app.server?.port}/openapi`
);

console.log(
  " 🦊 Welcome to Elysia \n",
  `🦊 Elysia is running at ${chalk.rgb(40, 156, 193).visible(link)}`,
  "\n",
  `🦊 document is running at ${chalk.rgb(40, 156, 193).visible(documentLink)}`
);
