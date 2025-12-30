import { prisma } from "@/lib/prisma";
import { UploadModel } from "./model";
import path from "path";
import fs from "fs";

export namespace UploadService {
  export const initUploadTask = async (
    data: UploadModel.uploadInitBody,
    payload
  ) => {
    try {
      // 验证文件是否存在
      const file = await prisma.uploadFile.findFirst({
        where: {
          fileMd5: data.file_md5,
        },
        select: {
          id: true,
          fileName: true,
          fileMd5: true,
          totalChunks: true,
          status: true,
        },
      });
      if (file) {
        // 文件已存在，查询chunk记录
        const chunks = await prisma.fileChunk.findMany({
          where: {
            uploadFileId: file.id,
          },
          select: {
            chunkIndex: true,
            chunkSize: true,
          },
        });
        const chunksIndex = chunks.map((chunk) => chunk.chunkIndex);
        if (chunksIndex.length === file.totalChunks) {
          // 所有分片已上传
          return {
            code: 200,
            message: "文件上传完成",
            data: file,
          };
        } else {
          // 返回已上传的分片信息
          return {
            code: 200,
            message: "文件上传未完成，返回已上传分片信息",
            data: {
              file,
              chunksIndex,
            },
          };
        }
      } else {
        // 创建文件夹
        const filePath = path.join(
          process.cwd(),
          ".cache/uploads",
          data.file_md5
        );
        fs.mkdirSync(filePath, { recursive: true });

        // 创建上传任务记录
        const res = await prisma.uploadFile.create({
          data: {
            userId: payload.userId,
            fileName: data.file_name,
            fileType: data.file_type,
            fileSize: data.file_size,
            totalChunks: data.totalChunks,
            filePath: filePath,
            fileMd5: data.file_md5,
            status: 0,
          },
          select: {
            id: true,
            fileName: true,
            fileMd5: true,
          },
        });
        return {
          code: 200,
          message: "初始化成功",
          data: res,
        };
      }
    } catch (error) {
      return {
        code: 500,
        message: "初始化上传任务失败",
        data: error,
      };
    }
  };
}
