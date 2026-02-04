import { json, type RequestEvent } from '@sveltejs/kit';

export async function POST({ cookies }: RequestEvent) {
	try {
		// Clear session cookies
		cookies.delete('sb-access-token', { path: '/' });
		cookies.delete('sb-refresh-token', { path: '/' });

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
