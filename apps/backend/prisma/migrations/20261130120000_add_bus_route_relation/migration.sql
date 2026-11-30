BEGIN;

CREATE TABLE "BusRoute" (
    "id" SERIAL NOT NULL,
    "routeName" TEXT NOT NULL,
    CONSTRAINT "BusRoute_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "BusRoute_routeName_key" ON "BusRoute"("routeName");

ALTER TABLE "FavouriteRoute" ADD COLUMN "busRouteId" INTEGER;

INSERT INTO "BusRoute" ("routeName")
SELECT DISTINCT "routeName" FROM "FavouriteRoute";

UPDATE "FavouriteRoute" AS f
SET "busRouteId" = b."id"
FROM "BusRoute" AS b
WHERE f."routeName" = b."routeName";

ALTER TABLE "FavouriteRoute"
    ALTER COLUMN "busRouteId" SET NOT NULL,
    ADD CONSTRAINT "FavouriteRoute_busRouteId_fkey"
        FOREIGN KEY ("busRouteId") REFERENCES "BusRoute"("id")
        ON DELETE RESTRICT ON UPDATE CASCADE,
    DROP COLUMN "routeName";

CREATE INDEX "FavouriteRoute_busRouteId_idx" ON "FavouriteRoute"("busRouteId");

COMMIT;