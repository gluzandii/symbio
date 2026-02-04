import { json, type RequestEvent } from '@sveltejs/kit';
import { generateText, Output } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import { z } from 'zod';
import { OPENAI_API_KEY } from '$env/static/private';

// Initialize OpenAI client
const openai = createOpenAI({
	apiKey: OPENAI_API_KEY,
});

// Define the schema for the company profile that matches Prisma schema
const companyProfileSchema = z.object({
	productDescription: z.string().describe('Detailed description of the product or service'),
	audienceSegment: z.string().describe('Primary audience segment (e.g., "coffee_drinkers", "tech_enthusiasts", "fitness_enthusiasts")'),
	productFunction: z.string().describe('Product function type: "consumable", "tool", or "service"'),
	productCategory: z.string().describe('Specific product category (e.g., "coffee_beans", "payroll", "crm_software", "fitness_equipment")'),
	lifecycleStage: z.string().describe('Customer lifecycle stage: "setup", "operation", or "scaling"'),
	usageContext: z.string().describe('Context where product is used (e.g., "employee_onboarding", "daily_operations", "quarterly_planning")'),
	cacIntent: z.array(z.string()).describe('Partnership intents: ["marketing_distribution", "sales_trust", "customer_retention", "product_integration", "brand_association"]'),
	companySizeBand: z.string().describe('Target company size: "smb" (small-medium business) or "enterprise"'),
	geography: z.string().describe('Geographic region or market'),
	audienceSizeMin: z.number().describe('Minimum audience size from the selected range'),
	audienceSizeMax: z.number().describe('Maximum audience size from the selected range'),
	exclusions: z.array(z.string()).describe('Competitor types or categories to avoid partnering with'),
});

export async function POST({ request }: RequestEvent) {
	try {
		const { companyName,  geography, productDescription, idealCustomerProfile, audienceSize } = await request.json();

		// Use OpenAI to generate structured company profile
		const { output } = await generateText({
			model: openai('gpt-4o'),
			output: Output.object({
				schema: companyProfileSchema,
			}),
			prompt: `You are a structured business-context extractor.

Your task is to classify a startup into a fixed schema.
You MUST follow these rules strictly:

RULES:
1. Output VALID JSON ONLY. No explanations. No markdown.
2. Use ONLY the allowed enum values provided.
3. Do NOT invent information.
4. Prefer evidence in this priority order:
   (1) Ideal Customer Profile (ICP)
   (2) Product Description
   (3) Geography and Company Size hints
5. If evidence is weak, choose the closest value.
6. NEVER rank companies or suggest partners.
7. NEVER include fields not explicitly requested.

Your output will be validated programmatically.
Invalid output will be discarded.

INPUTS:
- companyName: ${companyName ?? ''}
- geography: ${geography ?? ''}
- productDescription: ${productDescription ?? ''}
- idealCustomerProfile: ${idealCustomerProfile ?? ''}
- audienceSize: ${audienceSize ?? ''}

PRODUCT DESCRIPTION:
<<<${productDescription ?? ''}>>>

IDEAL CUSTOMER PROFILE (ICP):
<<<${idealCustomerProfile ?? ''}>>>

GEOGRAPHY & AUDIENCE SIZE:
- Geography: ${geography ?? 'Not specified'}
- Audience Size: ${audienceSize ?? 'Not specified'}

TASK:
Classify the startup into the schema below.

ALLOWED VALUES:

productFunction (required):
- consumable (physical products consumed/used up)
- tool (software or equipment used repeatedly)
- service (labor/expertise delivered)
- accessory (complementary physical product)
- infrastructure (foundational technology/platform)

lifecycleStage (required):
- pre_setup (discovery/validation phase)
- setup (initial implementation/onboarding)
- operation (day-to-day usage)
- consumption (using up resources)
- compliance (regulatory/governance needs)
- scaling (growth/expansion phase)

audienceSegment (required):
Examples: coffee_drinkers, tech_enthusiasts, fitness_enthusiasts, entrepreneurs, remote_workers, students, small_business_owners, health_conscious, software_developers, gym_members, etc.
(Use specific, descriptive segments from the ICP)

productCategory (required):
Examples: coffee_beans, payroll, crm_software, fitness_equipment, project_management, accounting, marketing_automation, etc.
(Be specific and match the product type)

usageContext (required):
Examples: employee_onboarding, daily_operations, quarterly_planning, annual_strategy, customer_discovery, customer_engagement, sales_enablement, team_collaboration, etc.
(Should reflect when/how the product is used)

cacIntent (required - array):
Select from: marketing_distribution, sales_trust, customer_retention, product_integration, brand_association
(These represent partnership/growth intents)

OUTPUT SCHEMA:
Return JSON with exactly these keys (camelCase):
- audienceSegment
- productFunction
- productCategory
- lifecycleStage
- usageContext
- cacIntent (array of strings)

IMPORTANT:
- Output must be JSON only (no surrounding text).
- Use only the allowed enum values above.
- If a field cannot be confidently inferred, choose the closest value based on evidence priority.
- cacIntent must be an array with 1-3 items from the allowed list.
- Do not add extra keys.
`,
		});

		return json(output, { status: 200 });
	} catch (error) {
		console.error('Error generating company profile:', error);
		return json(

			{ message: error instanceof Error ? error.message : 'Failed to generate company profile' },
			{ status: 500 }
		);
	}
}
