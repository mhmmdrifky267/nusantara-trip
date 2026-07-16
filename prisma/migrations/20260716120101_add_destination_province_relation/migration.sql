/*
  Warnings:

  - You are about to drop the column `province` on the `destinations` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "destinations" DROP COLUMN "province",
ADD COLUMN     "city" TEXT,
ADD COLUMN     "provinceId" TEXT;

-- CreateTable
CREATE TABLE "islands" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "islands_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "provinces" (
    "id" TEXT NOT NULL,
    "islandId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "provinces_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "islands_slug_key" ON "islands"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "provinces_slug_key" ON "provinces"("slug");

-- AddForeignKey
ALTER TABLE "destinations" ADD CONSTRAINT "destinations_provinceId_fkey" FOREIGN KEY ("provinceId") REFERENCES "provinces"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "provinces" ADD CONSTRAINT "provinces_islandId_fkey" FOREIGN KEY ("islandId") REFERENCES "islands"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
