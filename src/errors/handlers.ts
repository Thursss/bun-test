// errors/handlers.ts
export function handleValidation({ error, set }) {
  set.status = 422;

  return {
    status: "error",
    code: 422,
    message: `请求参数校验失败`,
    detail: error.all.map((e: any) => ({
      field: e.path,
      message: e.schema?.error || e.message,
    })),
  };
}
