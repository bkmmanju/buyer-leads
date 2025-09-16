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
    "purpose" TEXT NOT NULL DEFAULT 'Buy',
    "status" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "userId" TEXT,
    CONSTRAINT "Buyer_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

INSERT INTO "new_Buyer" (
    "budgetMax",
    "budgetMin",
    "city",
    "createdAt",
    "email",
    "fullName",
    "id",
    "phone",
    "propertyType",
    "status",
    "timeline",
    "updatedAt",
    "userId",
    "purpose"
)
SELECT
    "budgetMax",
    "budgetMin",
    "city",
    "createdAt",
    "email",
    "fullName",
    "id",
    "phone",
    "propertyType",
    "status",
    "timeline",
    "updatedAt",
    "userId",
    'Buy' -- ✅ Default value for existing rows
FROM "Buyer";

DROP TABLE "Buyer";
ALTER TABLE "new_Buyer" RENAME TO "Buyer";

PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
