import { json, type RequestEvent } from '@sveltejs/kit';
import { prisma } from '$lib/server/prisma';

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

export async function POST({ request, locals: { supabase } }: RequestEvent) {

    let authUserId: string | null = null;

    try {
        const { email, password, companyName, structuredCompanyData } = await request.json() as {
            email: string;
            password: string;
            companyName: string;
            structuredCompanyData: StructuredCompanyData;
        };

        // Step 1: Create user in Supabase Auth - cookies are automatically handled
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

        // Session cookies are automatically handled by Supabase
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
