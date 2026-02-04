export async function submitLogin(data: {
	email: string;
	password: string;
}) {
	try {
		const response = await fetch('/api/login', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				email: data.email,
				password: data.password,
			}),
		});

		if (!response.ok) {
			const error = await response.json();
			throw new Error(error.message || 'Failed to sign in');
		}

		const result = await response.json();
		console.log('Login successful:', result);

		// Redirect to home page
		window.location.href = '/';

		return { success: true };
	} catch (error) {
		console.error('Login error:', error);
		throw error;
	}
}
