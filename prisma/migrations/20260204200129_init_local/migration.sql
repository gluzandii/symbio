/*
  Warnings:

  - You are about to drop the column `matchStatus` on the `Company` table. All the data in the column will be lost.
  - You are about to drop the `Match` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Match" DROP CONSTRAINT "Match_companyAId_fkey";

-- DropForeignKey
ALTER TABLE "Match" DROP CONSTRAINT "Match_companyBId_fkey";

-- AlterTable
ALTER TABLE "Company" DROP COLUMN "matchStatus";

-- DropTable
DROP TABLE "Match";
