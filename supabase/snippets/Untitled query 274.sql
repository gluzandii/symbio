create index if not exists company_audience_range_idx
  on public."Company" ("audienceSizeMin", "audienceSizeMax");

create index if not exists company_productcategory_idx
  on public."Company" ("productCategory");

create index if not exists company_audience_idx
  on public."Company" ("audienceSegment");

create index if not exists company_usage_idx
  on public."Company" ("usageContext");

create index if not exists company_lifecycle_idx
  on public."Company" ("lifecycleStage");

create index if not exists company_exclusions_gin
  on public."Company" using gin ("exclusions");