/*
  Warnings:

  - A unique constraint covering the columns `[assignedEmployeeId]` on the table `Asset` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `Asset` ADD COLUMN `assignedEmployeeId` INTEGER NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Asset_assignedEmployeeId_key` ON `Asset`(`assignedEmployeeId`);

-- AddForeignKey
ALTER TABLE `Asset` ADD CONSTRAINT `Asset_assignedEmployeeId_fkey` FOREIGN KEY (`assignedEmployeeId`) REFERENCES `Employee`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
