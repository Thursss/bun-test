declare module "bun" {
  interface Env {
    PROT: string;
    DATABASE_URL: string;
    REDIS_URL: string;
    JWT_ACCOUNT_SECRET: string;
    JWT_REFRESH_SECRET: string;
  }
}