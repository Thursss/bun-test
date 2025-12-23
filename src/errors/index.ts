import { handleValidation, handleAuth } from "./handlers";

export function globalErrorHandler(ctx) {
  const { code } = ctx;

  if (code === "VALIDATION") return handleValidation(ctx);
  if ([40101, 40102, 40103].includes(code)) return handleAuth(ctx);

  // 其他 code
  // if (code === 'AUTH') ...

  return {
    status: "error",
    message: ctx.error.message,
  };
}
