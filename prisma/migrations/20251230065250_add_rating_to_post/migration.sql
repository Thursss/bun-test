/*
  Warnings:

  - You are about to drop the `FileSlice` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `totalChunks` to the `UploadList` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "FileSlice" DROP CONSTRAINT "FileSlice_uploadListId_fkey";

-- AlterTable
ALTER TABLE "UploadList" ADD COLUMN     "totalChunks" INTEGER NOT NULL;

-- DropTable
DROP TABLE "FileSlice";

-- CreateTable
CREATE TABLE "FileChunk" (
    "id" SERIAL NOT NULL,
    "uploadListId" INTEGER NOT NULL,
    "sliceIndex" INTEGER NOT NULL,
    "sliceSize" INTEGER NOT NULL,
    "sliceMd5" TEXT NOT NULL,
    "slicePath" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FileChunk_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FileChunk_sliceMd5_key" ON "FileChunk"("sliceMd5");

-- AddForeignKey
ALTER TABLE "FileChunk" ADD CONSTRAINT "FileChunk_uploadListId_fkey" FOREIGN KEY ("uploadListId") REFERENCES "UploadList"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
