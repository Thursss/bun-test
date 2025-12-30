import Elysia, { t } from "elysia";
import { UploadModel } from "./model";
import { UploadService } from "./service";
import { accountJwt, verifyAccountToken } from "@/plugins/jwt";

const Upload = new Elysia({
  tags: ["文件上传"],
}).group("/upload", (app) =>
  app.use(verifyAccountToken).post(
    "/init",
    async ({ body, verifyToken, headers }) => {
      const payload = await verifyToken(headers.authorization!);
      const res = await UploadService.initUploadTask(body, payload);
      return res;
    },
    {
      body: UploadModel.uploadInitBody,
      detail: {
        summary: "文件上传初始化",
      },
    }
  )
);

export default Upload;
