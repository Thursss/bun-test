/*
  Warnings:

  - You are about to drop the column `uploadListId` on the `FileChunk` table. All the data in the column will be lost.
  - You are about to drop the `UploadList` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `uploadFileId` to the `FileChunk` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "FileChunk" DROP CONSTRAINT "FileChunk_uploadListId_fkey";

-- DropForeignKey
ALTER TABLE "UploadList" DROP CONSTRAINT "UploadList_userId_fkey";

-- AlterTable
ALTER TABLE "FileChunk" DROP COLUMN "uploadListId",
ADD COLUMN     "uploadFileId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "UploadList";

-- CreateTable
CREATE TABLE "UploadFile" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "fileName" TEXT NOT NULL,
    "fileType" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "totalChunks" INTEGER NOT NULL,
    "filePath" TEXT NOT NULL,
    "fileMd5" TEXT NOT NULL,
    "status" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UploadFile_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "UploadFile_fileMd5_key" ON "UploadFile"("fileMd5");

-- AddForeignKey
ALTER TABLE "UploadFile" ADD CONSTRAINT "UploadFile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FileChunk" ADD CONSTRAINT "FileChunk_uploadFileId_fkey" FOREIGN KEY ("uploadFileId") REFERENCES "UploadFile"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
