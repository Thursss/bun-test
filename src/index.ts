import { Elysia } from "elysia";
import terminalLink from "terminal-link";
import chalk from "chalk";
import { prisma } from "./lib";

const app = new Elysia()
  .get("/", async () => {
    const allUsers = await prisma.user.findMany({
      include: {
        posts: true,
      },
    });
    return allUsers;
  })
  .listen(Bun.env.PROT);

const link = terminalLink(
  `http://${app.server?.hostname}:${app.server?.port}`,
  `http://${app.server?.hostname}:${app.server?.port}`
);
console.log(
  " 🦊 Welcome to Elysia \n",
  `🦊 Elysia is running at ${chalk.rgb(40, 156, 193).visible(link)}`
);
