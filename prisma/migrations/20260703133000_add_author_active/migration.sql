-- AlterTable
ALTER TABLE "Author" ADD COLUMN "active" BOOLEAN NOT NULL DEFAULT true;

-- CreateIndex
CREATE INDEX "Author_active_idx" ON "Author"("active");
