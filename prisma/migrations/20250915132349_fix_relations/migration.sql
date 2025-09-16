/*
  Warnings:

  - You are about to drop the column `bhk` on the `Buyer` table. All the data in the column will be lost.
  - You are about to drop the column `notes` on the `Buyer` table. All the data in the column will be lost.
  - You are about to drop the column `ownerId` on the `Buyer` table. All the data in the column will be lost.
  - You are about to drop the column `purpose` on the `Buyer` table. All the data in the column will be lost.
  - You are about to drop the column `source` on the `Buyer` table. All the data in the column will be lost.
  - You are about to drop the column `tags` on the `Buyer` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Buyer" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fullName" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "city" TEXT NOT NULL,
    "propertyType" TEXT NOT NULL,
    "budgetMin" INTEGER,
    "budgetMax" INTEGER,
    "timeline" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "userId" TEXT,
    CONSTRAINT "Buyer_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Buyer" ("budgetMax", "budgetMin", "city", "createdAt", "email", "fullName", "id", "phone", "propertyType", "status", "timeline", "updatedAt") SELECT "budgetMax", "budgetMin", "city", "createdAt", "email", "fullName", "id", "phone", "propertyType", "status", "timeline", "updatedAt" FROM "Buyer";
DROP TABLE "Buyer";
ALTER TABLE "new_Buyer" RENAME TO "Buyer";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
