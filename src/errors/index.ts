import { handleValidation } from "./handlers";

export function globalErrorHandler(ctx) {
  const { code } = ctx;

  if (code === "VALIDATION") return handleValidation(ctx);

  // 其他 code
  // if (code === 'AUTH') ...

  return {
    status: "error",
    message: ctx.error.message,
  };
}
