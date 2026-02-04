export async function submitSignup(data: {
	email: string;
	password: string;
	companyName: string;
	websiteUrl: string;
	geography: string;
	productDescription: string;
	idealCustomerProfile: string;
	audienceSize: string;
}) {
	try {
		// 1. Send user input to AI to generate structured company data
		const aiResponse = await fetch('/api/generate-company-profile', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				companyName: data.companyName,
				websiteUrl: data.websiteUrl,
				geography: data.geography,
				productDescription: data.productDescription,
				idealCustomerProfile: data.idealCustomerProfile,
				audienceSize: data.audienceSize,
			}),
		});

		if (!aiResponse.ok) {
			const error = await aiResponse.json();
			throw new Error(error.message || 'Failed to generate company profile');
		}

		const structuredCompanyData = await aiResponse.json();

		// 2. Create auth user and company record in a transaction
		const response = await fetch('/api/signup-transaction', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				email: data.email,
				password: data.password,
				structuredCompanyData,
			}),
		});

		if (!response.ok) {
			const error = await response.json();
			throw new Error(error.message || 'Failed to complete signup');
		}

		const result = await response.json();
		console.log('Signup completed:', result);

		// 3. Redirect to success page
		window.location.href = '/login?signup=success';

		return { success: true };
	} catch (error) {
		console.error('Signup error:', error);
		throw error;
	}
}
