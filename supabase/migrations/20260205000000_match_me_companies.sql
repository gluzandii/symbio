-- Create necessary tables for the matching algorithm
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


-- Table for audience adjacency relationships
create table if not exists public.audience_adjacency (
  id bigserial primary key,
  a text not null,
  b text not null,
  score numeric not null check (score >= 0 and score <= 1),
  created_at timestamp with time zone default now(),
  unique(a, b)
);

-- Table for usage context adjacency relationships
create table if not exists public.usage_adjacency (
  id bigserial primary key,
  a text not null,
  b text not null,
  score numeric not null check (score >= 0 and score <= 1),
  created_at timestamp with time zone default now(),
  unique(a, b)
);

-- Table for lifecycle stage ordering
create table if not exists public.lifecycle_order (
  id bigserial primary key,
  stage text not null unique,
  stage_index int not null unique,
  created_at timestamp with time zone default now()
);

-- Table for CAC weights per intent
create table if not exists public.cac_weights (
  id bigserial primary key,
  intent text not null unique,
  w1 numeric not null default 0.40 check (w1 >= 0 and w1 <= 1),
  w2 numeric not null default 0.30 check (w2 >= 0 and w2 <= 1),
  w3 numeric not null default 0.20 check (w3 >= 0 and w3 <= 1),
  w4 numeric not null default 0.10 check (w4 >= 0 and w4 <= 1),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create RPC function for matching companies
create or replace function public.match_me_companies(
  p_intent text default null,
  p_limit int default 50,
  p_min_overlap_ratio numeric default 0.10
)
returns table (
  company_id text,
  company_name text,
  final_score numeric,
  r1_audience numeric,
  r2_competition numeric,
  r3_lifecycle numeric,
  r4_usage numeric,
  overlap_ratio numeric,
  matched_intent text
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_me text := auth.uid()::text;
  v_intent text;
  v_me_record record;
  v_w1 numeric := 0.35;
  v_w2 numeric := 0.30;
  v_w3 numeric := 0.20;
  v_w4 numeric := 0.15;
begin
  if v_me is null then
    raise exception 'Not authenticated';
  end if;

  -- Check if user company exists
  select * into v_me_record from public."Company" where "id" = v_me;
  if v_me_record is null then
    -- Return empty result set if user hasn't created their company profile yet
    return;
  end if;

  -- pick intent: caller override > my cacIntent[1] > 'default'
  select coalesce(
    p_intent,
    (select c."cacIntent"[1] from public."Company" c where c."id" = v_me),
    'default'
  )
  into v_intent;

  -- load weights if exist
  select cw.w1, cw.w2, cw.w3, cw.w4
    into v_w1, v_w2, v_w3, v_w4
  from public.cac_weights cw
  where cw.intent = v_intent;

  -- if no weights row, restore defaults (adjusted for better distribution)
  if v_w1 is null then
    v_w1 := 0.40; v_w2 := 0.25; v_w3 := 0.20; v_w4 := 0.15;
  end if;

  return query
  with me as (
    select *
    from public."Company"
    where "id" = v_me
  ),
  candidates as (
    select
      b.*,

      -- overlap math
      greatest(
        0,
        least(m."audienceSizeMax", b."audienceSizeMax")
        - greatest(m."audienceSizeMin", b."audienceSizeMin")
      )::numeric as overlap_amount,

      greatest(1, (m."audienceSizeMax" - m."audienceSizeMin"))::numeric as width_me,
      greatest(1, (b."audienceSizeMax" - b."audienceSizeMin"))::numeric as width_b
    from me m
    join public."Company" b on b."id" <> m."id"
  ),
  prefiltered as (
    select
      c.*,
      (c.overlap_amount / least(c.width_me, c.width_b)) as overlap_ratio_calc
    from candidates c
    where (c.overlap_amount / least(c.width_me, c.width_b)) >= p_min_overlap_ratio
  ),
  scored as (
    select
      b."id" as company_id,
      b."companyName" as company_name,
      b.overlap_ratio_calc as overlap_ratio,

      -- R1: audience segment match (weight: 0.35 - highest priority)
      case
        when m."audienceSegment" is null or b."audienceSegment" is null then 0.0
        when lower(m."audienceSegment") in ('unknown', 'unspecified') then 0.0
        when lower(b."audienceSegment") in ('unknown', 'unspecified') then 0.0
        when m."audienceSegment" = b."audienceSegment" then 1.0
        when exists (
          select 1 from public.audience_adjacency aa
          where aa.a = m."audienceSegment" and aa.b = b."audienceSegment"
        ) then (
          select aa.score from public.audience_adjacency aa
          where aa.a = m."audienceSegment" and aa.b = b."audienceSegment"
          limit 1
        )
        else 0.3
      end as r1_audience,

      -- R2: conflict gate - no direct competitors (weight: 0.25)
      case
        when m."productCategory" is null or b."productCategory" is null then 1.0
        when lower(m."productCategory") in ('unknown', 'unspecified') then 1.0
        when lower(b."productCategory") in ('unknown', 'unspecified') then 1.0
        when exists (
          select 1 from unnest(coalesce(m."exclusions", '{}'::text[])) ex
          where lower(ex) = lower(b."productCategory")
        ) then 0.0
        when exists (
          select 1 from unnest(coalesce(b."exclusions", '{}'::text[])) ex
          where lower(ex) = lower(m."productCategory")
        ) then 0.0
        when lower(m."productFunction") = lower(b."productFunction")
          and lower(m."productCategory") = lower(b."productCategory") then 0.0
        else 1.0
      end as r2_competition,

      -- R3: lifecycle progression (weight: 0.20)
      case
        when la.stage_index is null or lb.stage_index is null then 0.5
        when la.stage_index = lb.stage_index then 0.0
        when la.stage_index < lb.stage_index then
          case
            when lb.stage_index - la.stage_index = 1 then 1.0
            when lb.stage_index - la.stage_index = 2 then 0.6
            else 0.3
          end
        else -0.3
      end as r3_lifecycle,

      -- R4: usage context alignment (weight: 0.15)
      case
        when m."usageContext" is null or b."usageContext" is null then 0.0
        when lower(m."usageContext") in ('unknown', 'unspecified') then 0.0
        when lower(b."usageContext") in ('unknown', 'unspecified') then 0.0
        when m."usageContext" = b."usageContext" then 1.0
        when exists (
          select 1 from public.usage_adjacency ua
          where ua.a = m."usageContext" and ua.b = b."usageContext"
        ) then (
          select ua.score from public.usage_adjacency ua
          where ua.a = m."usageContext" and ua.b = b."usageContext"
          limit 1
        )
        else 0.2
      end as r4_usage

    from me m
    join prefiltered b on true
    left join public.lifecycle_order la on la.stage = m."lifecycleStage"
    left join public.lifecycle_order lb on lb.stage = b."lifecycleStage"
  )
  select
    s.company_id,
    s.company_name,
    (v_w1*s.r1_audience + v_w2*s.r2_competition + v_w3*s.r3_lifecycle + v_w4*s.r4_usage) as final_score,
    s.r1_audience,
    s.r2_competition,
    s.r3_lifecycle,
    s.r4_usage,
    s.overlap_ratio,
    v_intent as matched_intent
  from scored s
  where
    -- Exclude competitors or explicitly excluded categories
    s.r2_competition > 0
  order by final_score desc, s.r1_audience desc, s.overlap_ratio desc
  limit p_limit;

end;
$$;

-- Create indexes for query optimization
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

-- Grant execute permission to authenticated users
-- grant execute on function public.match_me_companies(text, int, numeric) to authenticated;
