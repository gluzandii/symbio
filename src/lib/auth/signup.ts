export async function submitSignup(data: {
    email: string;
    password: string;
    companyName: string;
    geography: string;
    productDescription: string;
    idealCustomerProfile: string;
    audienceSize: string;
    cacIntent: string[]
}) {
    try {
        // Convert audience size range to min/max values
        const audienceSizeMap: Record<string, { min: number; max: number }> = {
            '0-1000': { min: 0, max: 1000 },
            '1000-10000': { min: 1000, max: 10000 },
            '10000-50000': { min: 10000, max: 50000 },
            '50000-100000': { min: 50000, max: 100000 },
            '100000+': { min: 100000, max: 999999999 }
        };
        const audienceSizeRange = audienceSizeMap[data.audienceSize] || { min: 0, max: 0 };

        // 1. Send user input to AI to generate structured company data
        const aiResponse = await fetch('/api/generate-company-profile', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                companyName: data.companyName,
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

        // Add the parsed audience size and cacIntent to the structured data
        const dataToSend = {
            ...structuredCompanyData,
            audienceSizeMin: audienceSizeRange.min,
            audienceSizeMax: audienceSizeRange.max,
            cacIntent: data.cacIntent,
        };

        // 2. Create auth user and company record in a transaction
        const response = await fetch('/api/signup-transaction', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: data.email,
                password: data.password,
                companyName: data.companyName,
                structuredCompanyData: dataToSend,
            }),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to complete signup');
        }

        const result = await response.json();
        console.log('Signup completed:', result);

        // 3. Redirect to home page (user is now logged in)
        if (result.autoLogin) {
            window.location.href = '/?signup=success';
        } else {
            window.location.href = '/login?signup=success';
        }

        return { success: true };
    } catch (error) {
        console.error('Signup error:', error);
        throw error;
    }
}
