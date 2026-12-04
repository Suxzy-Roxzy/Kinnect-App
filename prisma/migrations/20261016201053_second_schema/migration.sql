/*
  Warnings:

  - You are about to drop the column `profile` on the `Onboarding` table. All the data in the column will be lost.
  - Added the required column `img_url` to the `Onboarding` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Onboarding" DROP COLUMN "profile",
ADD COLUMN     "img_url" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "isProfileCompleted" BOOLEAN NOT NULL DEFAULT false;
