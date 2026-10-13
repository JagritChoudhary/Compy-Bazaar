/*
  Warnings:

  - You are about to drop the column `clerkID` on the `Buyer` table. All the data in the column will be lost.
  - You are about to drop the column `clerkID` on the `Creator` table. All the data in the column will be lost.
  - You are about to drop the column `socials` on the `Creator` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[clerkId]` on the table `Buyer` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[clerkId]` on the table `Creator` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `clerkId` to the `Buyer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Buyer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `clerkId` to the `Creator` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Creator` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Buyer_clerkID_key";

-- DropIndex
DROP INDEX "Creator_clerkID_key";

-- AlterTable
ALTER TABLE "Buyer" DROP COLUMN "clerkID",
ADD COLUMN     "clerkId" TEXT NOT NULL,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Creator" DROP COLUMN "clerkID",
DROP COLUMN "socials",
ADD COLUMN     "GithubUrl" TEXT,
ADD COLUMN     "OnboardingComplete" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "TwitterUrl" TEXT,
ADD COLUMN     "avatar" TEXT,
ADD COLUMN     "clerkId" TEXT NOT NULL,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Buyer_clerkId_key" ON "Buyer"("clerkId");

-- CreateIndex
CREATE UNIQUE INDEX "Creator_clerkId_key" ON "Creator"("clerkId");
