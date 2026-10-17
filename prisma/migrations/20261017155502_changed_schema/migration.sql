/*
  Warnings:

  - You are about to drop the column `BuyerId` on the `Products` table. All the data in the column will be lost.
  - You are about to drop the column `CreatorId` on the `Products` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Products` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[slug]` on the table `Products` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `creatorId` to the `Products` table without a default value. This is not possible if the table is not empty.
  - Added the required column `slug` to the `Products` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Products` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ProductStatus" AS ENUM ('DRAFT', 'PUBLISHED');

-- DropForeignKey
ALTER TABLE "Products" DROP CONSTRAINT "Products_BuyerId_fkey";

-- DropForeignKey
ALTER TABLE "Products" DROP CONSTRAINT "Products_CreatorId_fkey";

-- AlterTable
ALTER TABLE "Products" DROP COLUMN "BuyerId",
DROP COLUMN "CreatorId",
DROP COLUMN "name",
ADD COLUMN     "creatorId" TEXT NOT NULL,
ADD COLUMN     "fileUrl" TEXT,
ADD COLUMN     "price" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "slug" TEXT NOT NULL,
ADD COLUMN     "status" "ProductStatus" NOT NULL DEFAULT 'DRAFT',
ADD COLUMN     "title" TEXT NOT NULL,
ALTER COLUMN "image" DROP NOT NULL,
ALTER COLUMN "type" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Products_slug_key" ON "Products"("slug");

-- CreateIndex
CREATE INDEX "Products_creatorId_idx" ON "Products"("creatorId");

-- CreateIndex
CREATE INDEX "Products_status_idx" ON "Products"("status");

-- AddForeignKey
ALTER TABLE "Products" ADD CONSTRAINT "Products_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "Creator"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
