import { json, type RequestEvent } from '@sveltejs/kit';

export async function POST({ locals: { supabase } }: RequestEvent) {
	try {
		// Sign out using Supabase - cookies are automatically cleared
		const { error } = await supabase.auth.signOut();

		if (error) {
			console.error('Logout error:', error);
			return json(
				{
					success: false,
					message: error.message
				},
				{ status: 500 }
			);
		}

		return json({ success: true }, { status: 200 });
	} catch (error) {
		console.error('Logout error:', error);

		return json(
			{
				success: false,
				message: error instanceof Error ? error.message : 'Failed to sign out'
			},
			{ status: 500 }
		);
	}
}
