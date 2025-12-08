import openapi from "@elysiajs/openapi";
import Elysia from "elysia";

const plugins = new Elysia().use(openapi());

export { plugins };
