/*
  Warnings:

  - A unique constraint covering the columns `[assetCode]` on the table `Asset` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `assetCode` to the `Asset` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `Asset` DROP FOREIGN KEY `Asset_assignedEmployeeId_fkey`;

-- DropIndex
DROP INDEX `Asset_assignedEmployeeId_key` ON `Asset`;

-- DropIndex
DROP INDEX `Asset_name_key` ON `Asset`;

-- AlterTable
ALTER TABLE `Asset` ADD COLUMN `assetCode` VARCHAR(191) NOT NULL;

-- CreateTable
CREATE TABLE `AssetAssignment` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employeeId` INTEGER NOT NULL,
    `assetId` INTEGER NOT NULL,
    `assignedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `revokedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `AssetAssignment_employeeId_idx`(`employeeId`),
    INDEX `AssetAssignment_assetId_idx`(`assetId`),
    INDEX `AssetAssignment_revokedAt_idx`(`revokedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `Asset_assetCode_key` ON `Asset`(`assetCode`);

-- AddForeignKey
ALTER TABLE `Asset` ADD CONSTRAINT `Asset_assignedEmployeeId_fkey` FOREIGN KEY (`assignedEmployeeId`) REFERENCES `Employee`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AssetAssignment` ADD CONSTRAINT `AssetAssignment_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `Employee`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AssetAssignment` ADD CONSTRAINT `AssetAssignment_assetId_fkey` FOREIGN KEY (`assetId`) REFERENCES `Asset`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
