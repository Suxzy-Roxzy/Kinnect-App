/*
  Warnings:

  - You are about to drop the column `img_url` on the `Onboarding` table. All the data in the column will be lost.
  - Added the required column `imgUrl` to the `Onboarding` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Onboarding" DROP COLUMN "img_url",
ADD COLUMN     "imgUrl" TEXT NOT NULL;
