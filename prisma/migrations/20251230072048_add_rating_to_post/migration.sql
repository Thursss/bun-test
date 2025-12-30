/*
  Warnings:

  - You are about to drop the column `sliceIndex` on the `FileChunk` table. All the data in the column will be lost.
  - You are about to drop the column `sliceMd5` on the `FileChunk` table. All the data in the column will be lost.
  - You are about to drop the column `slicePath` on the `FileChunk` table. All the data in the column will be lost.
  - You are about to drop the column `sliceSize` on the `FileChunk` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[chunkMd5]` on the table `FileChunk` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `chunkIndex` to the `FileChunk` table without a default value. This is not possible if the table is not empty.
  - Added the required column `chunkMd5` to the `FileChunk` table without a default value. This is not possible if the table is not empty.
  - Added the required column `chunkPath` to the `FileChunk` table without a default value. This is not possible if the table is not empty.
  - Added the required column `chunkSize` to the `FileChunk` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "FileChunk_sliceMd5_key";

-- AlterTable
ALTER TABLE "FileChunk" DROP COLUMN "sliceIndex",
DROP COLUMN "sliceMd5",
DROP COLUMN "slicePath",
DROP COLUMN "sliceSize",
ADD COLUMN     "chunkIndex" INTEGER NOT NULL,
ADD COLUMN     "chunkMd5" TEXT NOT NULL,
ADD COLUMN     "chunkPath" TEXT NOT NULL,
ADD COLUMN     "chunkSize" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "FileChunk_chunkMd5_key" ON "FileChunk"("chunkMd5");
