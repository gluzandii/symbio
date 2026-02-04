-- CreateTable
CREATE TABLE "Company" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "websiteUrl" TEXT NOT NULL,
    "productDescription" TEXT NOT NULL,
    "audienceSegment" TEXT NOT NULL,
    "productFunction" TEXT NOT NULL,
    "productCategory" TEXT NOT NULL,
    "lifecycleStage" TEXT NOT NULL,
    "usageContext" TEXT NOT NULL,
    "cacIntent" TEXT[],
    "companySizeBand" TEXT NOT NULL,
    "geography" TEXT NOT NULL,
    "exclusions" TEXT[],
    "matchStatus" TEXT NOT NULL DEFAULT 'IDLE',

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Match" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "score" INTEGER NOT NULL,
    "reason" TEXT NOT NULL,
    "companyAId" TEXT NOT NULL,
    "companyBId" TEXT NOT NULL,

    CONSTRAINT "Match_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Match_companyAId_companyBId_key" ON "Match"("companyAId", "companyBId");

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_companyAId_fkey" FOREIGN KEY ("companyAId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_companyBId_fkey" FOREIGN KEY ("companyBId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
