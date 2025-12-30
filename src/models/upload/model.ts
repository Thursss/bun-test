import { t } from "elysia";

export namespace UploadModel {
  export const uploadInitBody = t.Object({
    file_name: t.String({
      description: "文件名称",
      default: "test.txt",
      error: "文件名称格式错误",
    }),
    file_size: t.Number({
      description: "文件大小",
      default: 1024,
      error: "文件大小格式错误",
    }),
    file_type: t.String({
      description: "文件类型",
      default: "text/plain",
      error: "文件类型格式错误",
    }),
    file_md5: t.String({
      description: "文件MD5",
      default: "1234567890abcdef",
      error: "文件MD5格式错误",
    }),
    totalChunks: t.Number({
      description: "总分片数",
      default: 200,
      error: "总分片数格式错误",
    }),
    chunkSize: t.Number({
      description: "分片大小",
      default: 1024 * 5,
      error: "分片大小格式错误",
    }),
  });
  export type uploadInitBody = typeof uploadInitBody.static;
}
