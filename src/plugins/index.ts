import Elysia from "elysia";
import openapi from "@elysiajs/openapi";
import { cors } from "@elysiajs/cors";

const plugins = new Elysia().use(openapi()).use(cors());

export { plugins };
