import { json } from '@sveltejs/kit';
import { createClient } from '@supabase/supabase-js';
import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY } from '$env/static/public';
import type { RequestEvent } from '@sveltejs/kit';

export interface MatchResult {
	company_id: string;
	company_name: string;
	final_score: number;
	r1_audience: number;
	r2_competition: number;
	r3_lifecycle: number;
	r4_usage: number;
	overlap_ratio: number;
	matched_intent: string;
}

export async function GET({ cookies }: RequestEvent) {
	try {
		// Get session from cookies
		const accessToken = cookies.get('sb-access-token');
		const refreshToken = cookies.get('sb-refresh-token');

		if (!accessToken || !refreshToken) {
			return json({ error: 'Not authenticated' }, { status: 401 });
		}

		// Create a Supabase client for this request
		const supabase = createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY);

		// Set the session from cookies
		const { error: sessionError } = await supabase.auth.setSession({
			access_token: accessToken,
			refresh_token: refreshToken
		});

		if (sessionError) {
			return json({ error: 'Not authenticated' }, { status: 401 });
		}

		// Call the match_me_companies RPC function
		const { data, error } = await supabase.rpc('match_me_companies', {
			p_intent: null, // Use the company's default intent
			p_limit: 50,
			p_min_overlap_ratio: 0.3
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

export async function POST({ request, cookies }: RequestEvent) {
	try {
		// Get session from cookies
		const accessToken = cookies.get('sb-access-token');
		const refreshToken = cookies.get('sb-refresh-token');

		if (!accessToken || !refreshToken) {
			return json({ error: 'Not authenticated' }, { status: 401 });
		}

		// Create a Supabase client for this request
		const supabase = createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY);

		// Set the session from cookies
		const { error: sessionError } = await supabase.auth.setSession({
			access_token: accessToken,
			refresh_token: refreshToken
		});

		if (sessionError) {
			return json({ error: 'Not authenticated' }, { status: 401 });
		}

		// Get parameters from request body
		const body = await request.json();
		const { intent, limit = 50, min_overlap_ratio = 0.3 } = body;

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
