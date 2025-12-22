declare module "bun" {
  interface Env {
    PROT: string;
    DATABASE_URL: string;
    REDIS_URL: string;
  }
}