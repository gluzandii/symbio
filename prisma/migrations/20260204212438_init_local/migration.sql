-- CreateTable
CREATE TABLE "Company" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "companyName" TEXT NOT NULL,
    "productDescription" TEXT NOT NULL,
    "audienceSegment" TEXT NOT NULL,
    "productFunction" TEXT NOT NULL,
    "productCategory" TEXT NOT NULL,
    "lifecycleStage" TEXT NOT NULL,
    "usageContext" TEXT NOT NULL,
    "cacIntent" TEXT[],
    "companySizeBand" TEXT NOT NULL,
    "geography" TEXT NOT NULL,
    "audienceSizeMin" INTEGER NOT NULL,
    "audienceSizeMax" INTEGER NOT NULL,
    "exclusions" TEXT[],

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);
