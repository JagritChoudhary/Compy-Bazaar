-- CreateEnum
CREATE TYPE "TYPE" AS ENUM ('COMPONENT', 'CODE_SNIPPET', 'LOGO');

-- CreateTable
CREATE TABLE "Creator" (
    "id" TEXT NOT NULL,
    "clerkID" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "socials" TEXT[],

    CONSTRAINT "Creator_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Buyer" (
    "id" TEXT NOT NULL,
    "clerkID" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "library" TEXT[],

    CONSTRAINT "Buyer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Products" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "type" "TYPE" NOT NULL,
    "description" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "tags" TEXT[],
    "BuyerId" TEXT NOT NULL,
    "CreatorId" TEXT NOT NULL,

    CONSTRAINT "Products_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Creator_clerkID_key" ON "Creator"("clerkID");

-- CreateIndex
CREATE UNIQUE INDEX "Buyer_clerkID_key" ON "Buyer"("clerkID");

-- AddForeignKey
ALTER TABLE "Products" ADD CONSTRAINT "Products_BuyerId_fkey" FOREIGN KEY ("BuyerId") REFERENCES "Buyer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Products" ADD CONSTRAINT "Products_CreatorId_fkey" FOREIGN KEY ("CreatorId") REFERENCES "Creator"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
