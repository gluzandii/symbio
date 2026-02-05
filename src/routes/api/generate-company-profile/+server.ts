import { json, type RequestEvent } from '@sveltejs/kit';
import { generateText, Output } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import { z } from 'zod';
import { OPENAI_API_KEY } from '$env/static/private';

// Initialize OpenAI client
const openai = createOpenAI({
	apiKey: OPENAI_API_KEY,
});

const productFunctionEnum = z.enum(['consumable', 'tool', 'service']);
const lifecycleStageEnum = z.enum(['pre_setup', 'setup', 'operation', 'consumption', 'compliance', 'scaling']);

const UNKNOWN_TOKEN = 'unknown';

const audienceSizeMap: Record<string, { min: number; max: number }> = {
	'0-1000': { min: 0, max: 1000 },
	'1000-10000': { min: 1000, max: 10000 },
	'10000-50000': { min: 10000, max: 50000 },
	'50000-100000': { min: 50000, max: 100000 },
	'100000+': { min: 100000, max: 999999999 },
};

function normalizeToken(input: string | null | undefined): string {
	const raw = (input ?? '').trim().toLowerCase();
	if (!raw) return UNKNOWN_TOKEN;
	const token = raw.replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
	return token || UNKNOWN_TOKEN;
}

function normalizeTokenArray(values: string[] | null | undefined): string[] {
	if (!values?.length) return [];
	const blocked = new Set(['none', 'n_a', 'na', 'not_applicable', UNKNOWN_TOKEN]);
	const normalized = values
		.map((value) => normalizeToken(value))
		.filter((value) => value && !blocked.has(value));
	return Array.from(new Set(normalized));
}

function mapAudienceSize(value: string | null | undefined): { min: number; max: number } {
	if (!value) return { min: 0, max: 0 };
	return audienceSizeMap[value] ?? { min: 0, max: 0 };
}

function inferCompanySizeBand(icp: string | null | undefined): 'smb' | 'enterprise' {
	const text = (icp ?? '').toLowerCase();
	if (!text) return 'smb';
	if (
		/\benterprise\b/.test(text) ||
		/\bfortune\b/.test(text) ||
		/\bglobal\s+enterprise\b/.test(text) ||
		/\b(1,?000\+?|>=\s*1000|over\s*1000)\s*(employees|employee|staff|seats)\b/.test(text)
	) {
		return 'enterprise';
	}
	if (/\b(smb|small\s+business|small-?to-?medium|startup|mid-market)\b/.test(text)) {
		return 'smb';
	}
	return 'smb';
}

// Define the schema for the company profile that matches Prisma schema
const companyProfileSchema = z.object({
	audienceSegment: z.string().describe('Primary audience segment (snake_case)'),
	productFunction: productFunctionEnum.describe('Product function type'),
	productCategory: z.string().describe('Specific product category (snake_case)'),
	lifecycleStage: lifecycleStageEnum.describe('Customer lifecycle stage'),
	usageContext: z.string().describe('Context where product is used (snake_case)'),
	exclusions: z.array(z.string()).describe('Competitor categories to avoid (snake_case)'),
});

export async function POST({ request }: RequestEvent) {
	try {
		const { companyName, geography, productDescription, idealCustomerProfile, audienceSize } = await request.json();
		const audienceRange = mapAudienceSize(audienceSize);
		const companySizeBand = inferCompanySizeBand(idealCustomerProfile);
		const sanitizedDescription = (productDescription ?? '').trim();
		const sanitizedGeography = (geography ?? '').trim();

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
2. Only use allowed values for enumerated fields.
3. Do NOT invent information.
4. Prefer evidence in this priority order:
   (1) Ideal Customer Profile (ICP)
   (2) Product Description
   (3) Geography and Audience Size hints
5. If evidence is weak, choose the closest allowed value.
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
Return JSON with exactly these keys (camelCase):
- audienceSegment
- productFunction
- productCategory
- lifecycleStage
- usageContext
- exclusions

ENUM VALUES:
productFunction:
- consumable (physical products consumed/used up)
- tool (software or equipment used repeatedly)
- service (labor/expertise delivered)

lifecycleStage:
- pre_setup (discovery/validation phase)
- setup (initial implementation/onboarding)
- operation (day-to-day usage)
- consumption (using up resources)
- compliance (regulatory/governance needs)
- scaling (growth/expansion phase)

FORMATTING:
- audienceSegment, productCategory, usageContext must be short snake_case tokens (no spaces).
- Avoid generic categories like "software", "platform", "product", "service".
- productCategory should be what is sold (specific noun).
- usageContext should be when/how the product is used.
- Do NOT output "unknown" or "none" tokens; pick the closest valid label.
- exclusions: [] unless the input explicitly names competitor categories to avoid; if present, use snake_case product categories.

EXAMPLES:
- Cookies brand -> productFunction: consumable, productCategory: cookies, usageContext: daily_snacking, audienceSegment: snack_lovers
- Data analytics SaaS -> productFunction: tool, productCategory: data_analytics_platform, usageContext: data_analysis, audienceSegment: data_teams
`,
		});

		const normalizedOutput = {
			productDescription: sanitizedDescription,
			audienceSegment: normalizeToken(output.audienceSegment),
			productFunction: output.productFunction,
			productCategory: normalizeToken(output.productCategory),
			lifecycleStage: output.lifecycleStage,
			usageContext: normalizeToken(output.usageContext),
			companySizeBand,
			geography: sanitizedGeography,
			audienceSizeMin: audienceRange.min,
			audienceSizeMax: audienceRange.max,
			exclusions: normalizeTokenArray(output.exclusions),
		};

		return json(normalizedOutput, { status: 200 });
	} catch (error) {
		console.error('Error generating company profile:', error);
		return json(

			{ message: error instanceof Error ? error.message : 'Failed to generate company profile' },
			{ status: 500 }
		);
	}
}
