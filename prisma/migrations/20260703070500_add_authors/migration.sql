-- CreateTable
CREATE TABLE "Author" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "bio" TEXT,
    "image" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Author_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Author_slug_key" ON "Author"("slug");

-- Backfill author data for existing posts before authorId becomes required.
INSERT INTO "Author" ("name", "slug", "bio", "image", "updatedAt")
VALUES (
    'Rajanrajak',
    'rajanrajak',
    'Full-stack developer and DevBlog creator focused on practical web development, AI tools, and developer productivity.',
    'https://placehold.co/160x160/4f46e5/ffffff.png?text=RR',
    CURRENT_TIMESTAMP
)
ON CONFLICT ("slug") DO NOTHING;

-- AlterTable
ALTER TABLE "Post" ADD COLUMN "authorId" INTEGER;

UPDATE "Post"
SET "authorId" = (SELECT "id" FROM "Author" WHERE "slug" = 'rajanrajak')
WHERE "authorId" IS NULL;

ALTER TABLE "Post" ALTER COLUMN "authorId" SET NOT NULL;

-- CreateIndex
CREATE INDEX "Post_authorId_idx" ON "Post"("authorId");

-- AddForeignKey
ALTER TABLE "Post" ADD CONSTRAINT "Post_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Author"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
