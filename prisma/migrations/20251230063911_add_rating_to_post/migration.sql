/*
  Warnings:

  - You are about to drop the `Post` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Post" DROP CONSTRAINT "Post_authorId_fkey";

-- DropTable
DROP TABLE "Post";

-- CreateTable
CREATE TABLE "UploadList" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "fileName" TEXT NOT NULL,
    "fileType" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "filePath" TEXT NOT NULL,
    "fileMd5" TEXT NOT NULL,
    "status" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UploadList_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FileSlice" (
    "id" SERIAL NOT NULL,
    "uploadListId" INTEGER NOT NULL,
    "sliceIndex" INTEGER NOT NULL,
    "sliceSize" INTEGER NOT NULL,
    "sliceMd5" TEXT NOT NULL,
    "slicePath" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FileSlice_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "UploadList_fileMd5_key" ON "UploadList"("fileMd5");

-- CreateIndex
CREATE UNIQUE INDEX "FileSlice_sliceMd5_key" ON "FileSlice"("sliceMd5");

-- AddForeignKey
ALTER TABLE "UploadList" ADD CONSTRAINT "UploadList_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FileSlice" ADD CONSTRAINT "FileSlice_uploadListId_fkey" FOREIGN KEY ("uploadListId") REFERENCES "UploadList"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
