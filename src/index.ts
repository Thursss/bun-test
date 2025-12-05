import { Elysia } from "elysia";
import terminalLink from "terminal-link";
import chalk from "chalk";

const app = new Elysia().get("/", () => "Hello Elysia").listen(Bun.env.PROT);

const link = terminalLink(`http://${app.server?.hostname}:${app.server?.port}`, `http://${app.server?.hostname}:${app.server?.port}`)
console.log(
  ' 🦊 Welcome to Elysia \n',
  `🦊 Elysia is running at ${chalk
    .rgb(40, 156, 193)
    .visible(link)}`
);
