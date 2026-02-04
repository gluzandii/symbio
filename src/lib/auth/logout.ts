export async function submitLogout() {
	try {
		const response = await fetch('/api/logout', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
		});

		if (!response.ok) {
			const error = await response.json();
			throw new Error(error.message || 'Failed to sign out');
		}

		// Redirect to home page
		window.location.href = '/';

		return { success: true };
	} catch (error) {
		console.error('Logout error:', error);
		throw error;
	}
}
