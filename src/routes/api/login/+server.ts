import { json, type RequestEvent } from '@sveltejs/kit';

export async function POST({ request, locals: { supabase } }: RequestEvent) {
	try {
		const { email, password } = await request.json() as {
			email: string;
			password: string;
		};

		// Sign in with Supabase Auth - cookies are automatically handled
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
