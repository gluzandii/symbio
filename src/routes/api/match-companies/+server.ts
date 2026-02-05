import { json } from '@sveltejs/kit';
import type { RequestEvent } from '@sveltejs/kit';

export interface MatchResult {
    company_id: string;
    company_name: string;
    company_email: string | null;
    final_score: number;
    r1_audience: number;
    r2_competition: number;
    r3_lifecycle: number;
    r4_usage: number;
    overlap_ratio: number;
    matched_intent: string;
}

export async function GET({ locals: { supabase, safeGetSession } }: RequestEvent) {
    try {
        // Get session
        const { session } = await safeGetSession();

        if (!session) {
            return json({ error: 'Not authenticated' }, { status: 401 });
        }

        // Call the match_me_companies RPC function
        const { data, error } = await supabase.rpc('match_me_companies', {
            p_intent: null, // Use the company's default intent
            p_limit: 50,
            p_min_overlap_ratio: 0.1
        });

        if (error) {
            console.error('RPC Error:', error);
            return json({ error: error.message }, { status: 400 });
        }

        return json({
            success: true,
            matches: data as MatchResult[],
            count: data?.length || 0
        });
    } catch (error) {
        console.error('Unexpected error:', error);
        return json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST({ request, locals: { supabase, safeGetSession } }: RequestEvent) {
    try {
        // Get session
        const { session } = await safeGetSession();

        if (!session) {
            return json({ error: 'Not authenticated' }, { status: 401 });
        }

        // Get parameters from request body
        const body = await request.json();
        const { intent, limit = 50, min_overlap_ratio = 0.1 } = body;

        // Call the match_me_companies RPC function with custom parameters
        const { data, error } = await supabase.rpc('match_me_companies', {
            p_intent: intent || null,
            p_limit: Math.min(limit, 100), // Cap at 100
            p_min_overlap_ratio: Math.max(0, Math.min(min_overlap_ratio, 1)) // Ensure between 0-1
        });

        if (error) {
            console.error('RPC Error:', error);
            return json({ error: error.message }, { status: 400 });
        }

        return json({
            success: true,
            matches: data as MatchResult[],
            count: data?.length || 0,
            parameters: {
                intent: intent || 'default',
                limit,
                min_overlap_ratio
            }
        });
    } catch (error) {
        console.error('Unexpected error:', error);
        return json({ error: 'Internal server error' }, { status: 500 });
    }
}
