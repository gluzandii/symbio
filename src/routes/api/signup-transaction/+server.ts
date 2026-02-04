import { json, type RequestEvent } from '@sveltejs/kit';
import { prisma } from '$lib/server/prisma';
import { createClient } from '@supabase/supabase-js';
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from '$env/static/public';

export async function POST({ request }: RequestEvent) {
	const supabase = createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY);

	let authUserId: string | null = null;

	try {
		const { email, password, structuredCompanyData } = await request.json() as {
			email: string;
			password: string;
			structuredCompanyData: any;
		};

		// Step 1: Create user in Supabase Auth
		const { data: authData, error: authError } = await supabase.auth.signUp({
			email,
			password,
		});

		if (authError) {
			console.error('Supabase auth error:', authError);
			throw new Error(authError.message);
		}

		if (!authData.user) {
			throw new Error('Failed to create user');
		}

		authUserId = authData.user.id;

		// Step 2: Create Company record in database using Prisma transaction
		const company = await prisma.$transaction(async (tx) => {
			return tx.company.create({
				data: {
					id: authUserId!,
					websiteUrl: structuredCompanyData.websiteUrl,
					productDescription: structuredCompanyData.productDescription,
					audienceSegment: structuredCompanyData.audienceSegment,
					productFunction: structuredCompanyData.productFunction,
					productCategory: structuredCompanyData.productCategory,
					lifecycleStage: structuredCompanyData.lifecycleStage,
					usageContext: structuredCompanyData.usageContext,
					cacIntent: structuredCompanyData.cacIntent,
					companySizeBand: structuredCompanyData.companySizeBand,
					geography: structuredCompanyData.geography,
					exclusions: structuredCompanyData.exclusions,
					matchStatus: 'IDLE'
				}
			});
		});

		return json({ success: true, company }, { status: 201 });

	} catch (error) {
		console.error('Signup transaction error:', error);

		return json(
			{
				success: false,
				message: error instanceof Error ? error.message : 'Failed to complete signup'
			},
			{ status: 500 }
		);
	}
}
