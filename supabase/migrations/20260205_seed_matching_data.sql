-- Seed data for matching algorithm tables

-- Insert lifecycle order
INSERT INTO public.lifecycle_order (stage, stage_index) VALUES
  ('pre_setup', 0),
  ('setup', 1),
  ('operation', 2),
  ('consumption', 3),
  ('compliance', 4),
  ('scaling', 5)
ON CONFLICT (stage) DO NOTHING;

-- Insert default CAC weights (optimized for better matching)
INSERT INTO public.cac_weights (intent, w1, w2, w3, w4) VALUES
  ('default', 0.40, 0.25, 0.20, 0.15),
  ('marketing_distribution', 0.45, 0.20, 0.20, 0.15),
  ('sales_trust', 0.35, 0.35, 0.20, 0.10),
  ('customer_retention', 0.30, 0.25, 0.30, 0.15),
  ('product_integration', 0.25, 0.30, 0.30, 0.15),
  ('brand_association', 0.40, 0.20, 0.25, 0.15)
ON CONFLICT (intent) DO NOTHING;

-- Insert audience adjacency (relationships between audience segments)
INSERT INTO public.audience_adjacency (a, b, score) VALUES
  -- High overlap audiences
  ('coffee_drinkers', 'caffeine_enthusiasts', 0.9),
  ('caffeine_enthusiasts', 'coffee_drinkers', 0.9),
  ('tech_enthusiasts', 'software_developers', 0.85),
  ('software_developers', 'tech_enthusiasts', 0.85),
  ('fitness_enthusiasts', 'gym_members', 0.8),
  ('gym_members', 'fitness_enthusiasts', 0.8),
  ('small_business_owners', 'entrepreneurs', 0.85),
  ('entrepreneurs', 'small_business_owners', 0.85),

  -- Medium overlap audiences
  ('coffee_drinkers', 'remote_workers', 0.7),
  ('remote_workers', 'coffee_drinkers', 0.7),
  ('tech_enthusiasts', 'remote_workers', 0.75),
  ('remote_workers', 'tech_enthusiasts', 0.75),
  ('fitness_enthusiasts', 'health_conscious', 0.75),
  ('health_conscious', 'fitness_enthusiasts', 0.75),
  ('small_business_owners', 'tech_enthusiasts', 0.6),
  ('tech_enthusiasts', 'small_business_owners', 0.6),

  -- Lower overlap audiences
  ('coffee_drinkers', 'students', 0.5),
  ('students', 'coffee_drinkers', 0.5),
  ('fitness_enthusiasts', 'students', 0.55),
  ('students', 'fitness_enthusiasts', 0.55)
ON CONFLICT (a, b) DO NOTHING;

-- Insert usage context adjacency
INSERT INTO public.usage_adjacency (a, b, score) VALUES
  -- High overlap contexts
  ('employee_onboarding', 'daily_operations', 0.85),
  ('daily_operations', 'employee_onboarding', 0.85),
  ('quarterly_planning', 'annual_strategy', 0.8),
  ('annual_strategy', 'quarterly_planning', 0.8),
  ('customer_discovery', 'customer_engagement', 0.85),
  ('customer_engagement', 'customer_discovery', 0.85),

  -- Medium overlap contexts
  ('daily_operations', 'quarterly_planning', 0.6),
  ('quarterly_planning', 'daily_operations', 0.6),
  ('customer_engagement', 'sales_enablement', 0.7),
  ('sales_enablement', 'customer_engagement', 0.7),
  ('employee_onboarding', 'team_collaboration', 0.75),
  ('team_collaboration', 'employee_onboarding', 0.75),

  -- Lower overlap contexts
  ('customer_discovery', 'annual_strategy', 0.5),
  ('annual_strategy', 'customer_discovery', 0.5),
  ('daily_operations', 'annual_strategy', 0.4),
  ('annual_strategy', 'daily_operations', 0.4)
ON CONFLICT (a, b) DO NOTHING;
