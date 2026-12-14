-- AlterTable
ALTER TABLE "FavouriteRoute" ADD COLUMN     "userId" TEXT;

-- AddForeignKey
ALTER TABLE "FavouriteRoute" ADD CONSTRAINT "FavouriteRoute_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
