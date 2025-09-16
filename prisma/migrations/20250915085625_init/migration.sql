/*
  Warnings:

  - You are about to alter the column `tags` on the `Buyer` table. The data in that column could be lost. The data in that column will be cast from `String` to `Json`.
  - You are about to alter the column `diff` on the `BuyerHistory` table. The data in that column could be lost. The data in that column will be cast from `String` to `Json`.
  - You are about to drop the column `createdAt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `User` table. All the data in the column will be lost.
  - Made the column `purpose` on table `Buyer` required. This step will fail if there are existing NULL values in that column.
  - Made the column `source` on table `Buyer` required. This step will fail if there are existing NULL values in that column.
  - Made the column `timeline` on table `Buyer` required. This step will fail if there are existing NULL values in that column.
  - Made the column `email` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `name` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Buyer" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fullName" TEXT NOT NULL,
    "email" TEXT,
    "phone" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "propertyType" TEXT NOT NULL,
    "bhk" TEXT,
    "purpose" TEXT NOT NULL,
    "budgetMin" INTEGER,
    "budgetMax" INTEGER,
    "timeline" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'New',
    "notes" TEXT,
    "tags" JSONB,
    "ownerId" TEXT,
    "updatedAt" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Buyer_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Buyer" ("bhk", "budgetMax", "budgetMin", "city", "createdAt", "email", "fullName", "id", "notes", "ownerId", "phone", "propertyType", "purpose", "source", "status", "tags", "timeline", "updatedAt") SELECT "bhk", "budgetMax", "budgetMin", "city", "createdAt", "email", "fullName", "id", "notes", "ownerId", "phone", "propertyType", "purpose", "source", coalesce("status", 'New') AS "status", "tags", "timeline", "updatedAt" FROM "Buyer";
DROP TABLE "Buyer";
ALTER TABLE "new_Buyer" RENAME TO "Buyer";
CREATE TABLE "new_BuyerHistory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "buyerId" TEXT NOT NULL,
    "changedBy" TEXT NOT NULL,
    "changedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "diff" JSONB NOT NULL,
    CONSTRAINT "BuyerHistory_buyerId_fkey" FOREIGN KEY ("buyerId") REFERENCES "Buyer" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_BuyerHistory" ("buyerId", "changedAt", "changedBy", "diff", "id") SELECT "buyerId", "changedAt", "changedBy", "diff", "id" FROM "BuyerHistory";
DROP TABLE "BuyerHistory";
ALTER TABLE "new_BuyerHistory" RENAME TO "BuyerHistory";
CREATE TABLE "new_User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL
);
INSERT INTO "new_User" ("email", "id", "name") SELECT "email", "id", "name" FROM "User";
DROP TABLE "User";
ALTER TABLE "new_User" RENAME TO "User";
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
