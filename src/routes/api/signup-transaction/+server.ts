import { json, type RequestEvent } from '@sveltejs/kit';
import { prisma } from '$lib/server/prisma';
import { createClient } from '@supabase/supabase-js';
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from '$env/static/public';

interface StructuredCompanyData {
	productDescription: string;
	audienceSegment: string;
	productFunction: string;
	productCategory: string;
	lifecycleStage: string;
	usageContext: string;
	cacIntent: string[];
	companySizeBand: string;
	geography: string;
	audienceSizeMin: number;
	audienceSizeMax: number;
	exclusions: string[];
}

export async function POST({ request, cookies }: RequestEvent) {
	const supabase = createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
		auth: {
			flowType: 'pkce'
		}
	});

	let authUserId: string | null = null;

	try {
		const { email, password, companyName, structuredCompanyData } = await request.json() as {
			email: string;
			password: string;
			companyName: string;
			structuredCompanyData: StructuredCompanyData;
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
					companyName: companyName,
					productDescription: structuredCompanyData.productDescription,
					audienceSegment: structuredCompanyData.audienceSegment,
					productFunction: structuredCompanyData.productFunction,
					productCategory: structuredCompanyData.productCategory,
					lifecycleStage: structuredCompanyData.lifecycleStage,
					usageContext: structuredCompanyData.usageContext,
					cacIntent: structuredCompanyData.cacIntent,
					companySizeBand: structuredCompanyData.companySizeBand,
					geography: structuredCompanyData.geography,
					audienceSizeMin: structuredCompanyData.audienceSizeMin,
					audienceSizeMax: structuredCompanyData.audienceSizeMax,
					exclusions: structuredCompanyData.exclusions,
				}
			});
		});

		// Step 3: Set up session cookies for auto-login
		if (authData.session) {
			cookies.set('sb-access-token', authData.session.access_token, {
				path: '/',
				httpOnly: true,
				sameSite: 'lax',
				secure: process.env.NODE_ENV === 'production',
				maxAge: 60 * 60 * 24 * 7 // 7 days
			});
			cookies.set('sb-refresh-token', authData.session.refresh_token, {
				path: '/',
				httpOnly: true,
				sameSite: 'lax',
				secure: process.env.NODE_ENV === 'production',
				maxAge: 60 * 60 * 24 * 30 // 30 days
			});
		}

		return json({ success: true, company, autoLogin: true }, { status: 201 });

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
