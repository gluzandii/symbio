import { json, type RequestEvent } from '@sveltejs/kit';
import { createClient } from '@supabase/supabase-js';
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from '$env/static/public';

export async function POST({ request, cookies }: RequestEvent) {
	const supabase = createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
		auth: {
			flowType: 'pkce'
		}
	});

	try {
		const { email, password } = await request.json() as {
			email: string;
			password: string;
		};

		// Sign in with Supabase Auth
		const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
			email,
			password,
		});

		if (authError) {
			console.error('Supabase auth error:', authError);
			return json(
				{
					success: false,
					message: authError.message
				},
				{ status: 401 }
			);
		}

		if (!authData.user || !authData.session) {
			return json(
				{
					success: false,
					message: 'Failed to sign in'
				},
				{ status: 401 }
			);
		}

		// Set up session cookies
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

		return json({
			success: true,
			user: {
				id: authData.user.id,
				email: authData.user.email
			}
		}, { status: 200 });

	} catch (error) {
		console.error('Login error:', error);

		return json(
			{
				success: false,
				message: error instanceof Error ? error.message : 'Failed to sign in'
			},
			{ status: 500 }
		);
	}
}
