<script lang="ts">
	import { fly, fade } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { submitSignup } from '$lib/auth/signup';

	// ...existing code...
	let email = $state('');
	let password = $state('');
	let confirmPassword = $state('');
	let companyName = $state('');
	let idealCustomerProfile = $state('');
	let audienceSize = $state('');
	let productDescription = $state('');
	let geography = $state('');
	let isSubmitting = $state(false);
	let errorMessage = $state<string | null>(null);

	let currentStep = $state(1);
	const totalSteps = 4;

	// Email validation helper
	function isValidEmail(email: string): boolean {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return emailRegex.test(email.trim());
	}

	// Validation function to check if current step is complete
	function isStepValid(step: number): boolean {
		switch (step) {
			case 1:
				return (
					email.trim() !== '' &&
					isValidEmail(email) &&
					password.trim() !== '' &&
					confirmPassword.trim() !== '' &&
					password === confirmPassword &&
					password.length >= 8
				);
			case 2:
				return companyName.trim() !== '' && geography.trim() !== '';
			case 3:
				return productDescription.trim() !== '';
			case 4:
				return idealCustomerProfile.trim() !== '' && audienceSize !== '';
			default:
				return false;
		}
	}

	function nextStep() {
		if (currentStep < totalSteps && isStepValid(currentStep)) {
			currentStep++;
		}
	}

	function previousStep() {
		if (currentStep > 1) {
			currentStep--;
		}
	}

	async function handleSubmit(e: Event) {
		e.preventDefault();
		if (!isStepValid(currentStep)) {
			return;
		}

		isSubmitting = true;
		errorMessage = null;

		try {
			await submitSignup({
				email,
				password,
				companyName,
				geography,
				productDescription,
				idealCustomerProfile,
				audienceSize
			});
		} catch (error) {
			console.error('Signup error:', error);
			errorMessage = error instanceof Error ? error.message : 'An error occurred during signup';
			isSubmitting = false;
		}
	}
</script>

<div class="min-h-screen bg-linear-to-br from-purple-50 to-blue-50 dark:from-gray-950 dark:to-gray-900">
	<!-- Sticky Navbar -->
	<nav class="sticky top-0 z-50 bg-white shadow-md dark:bg-gray-800 dark:shadow-lg">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="flex h-16 items-center justify-between">
				<div class="shrink-0">
					<a href="/" class="text-2xl font-bold text-purple-600">Symbio</a>
				</div>
			<div class="flex items-center space-x-4">
				<a
					href="/"
					class="rounded-md border border-purple-600 px-4 py-2 text-sm font-medium text-purple-600 transition-colors hover:bg-purple-50 dark:border-purple-400 dark:text-purple-400 dark:hover:bg-gray-700"
				>
					Back to Home
				</a>
			</div>
			</div>
		</div>
	</nav>

	<!-- Main Content -->
	<main class="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
		<!-- Header -->
		<div class="mb-8 text-center" in:fade={{ duration: 600, delay: 100 }}>
			<h1 class="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
				Join <span class="text-purple-600">Symbio</span>
			</h1>
			<p class="mt-4 text-lg text-gray-600 dark:text-gray-300">
				Tell us about your business to find the perfect partners
			</p>
		</div>

		<!-- Progress Bar -->
		<div class="mb-8" in:fade={{ duration: 600, delay: 200 }}>
			<div class="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
				<span>Step {currentStep} of {totalSteps}</span>
				<span>{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
			</div>
			<div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
				<div
					class="h-full bg-purple-600 transition-all duration-500 ease-out"
					style="width: {(currentStep / totalSteps) * 100}%"
				></div>
			</div>
		</div>

		<!-- Form -->
		<form onsubmit={handleSubmit} class="space-y-6">
			<!-- Error Message -->
			{#if errorMessage}
				<div
					class="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-700 dark:bg-red-900 dark:text-red-200"
					in:fade={{ duration: 300 }}
				>
					<p class="text-sm font-medium">{errorMessage}</p>
				</div>
			{/if}

			<div
				class="rounded-2xl bg-white p-8 shadow-xl transition-all duration-300 dark:bg-gray-800 dark:shadow-2xl"
				in:fly={{ y: 20, duration: 500, delay: 300, easing: cubicOut }}
			>
				{#if currentStep === 1}
					<div in:fly={{ x: -20, duration: 400, easing: cubicOut }} out:fly={{ x: 20, duration: 400 }}>
						<h2 class="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Create Your Account</h2>

						<div class="space-y-6">
							<!-- Email -->
							<div>
								<label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
									Email Address <span class="text-red-500">*</span>
								</label>
								<input
									type="email"
									id="email"
									bind:value={email}
									required
									class="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm transition-all focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
									placeholder="you@company.com"
								/>
								{#if email && !isValidEmail(email)}
									<p class="mt-1 text-xs text-red-500">Please enter a valid email address</p>
								{/if}
							</div>

							<!-- Password -->
							<div>
								<label for="password" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
									Password <span class="text-red-500">*</span>
								</label>
								<p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
									Must be at least 8 characters long
								</p>
								<input
									type="password"
									id="password"
									bind:value={password}
									required
									minlength="8"
									class="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm transition-all focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
									placeholder="••••••••"
								/>
							</div>

							<!-- Confirm Password -->
							<div>
								<label for="confirmPassword" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
									Confirm Password <span class="text-red-500">*</span>
								</label>
								<input
									type="password"
									id="confirmPassword"
									bind:value={confirmPassword}
									required
									minlength="8"
									class="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm transition-all focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
									placeholder="••••••••"
								/>
								{#if confirmPassword && password !== confirmPassword}
									<p class="mt-1 text-xs text-red-500">Passwords do not match</p>
								{/if}
							</div>
						</div>
					</div>
				{:else if currentStep === 2}
					<div in:fly={{ x: -20, duration: 400, easing: cubicOut }} out:fly={{ x: 20, duration: 400 }}>
						<h2 class="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Company Information</h2>

						<div class="space-y-6">
							<!-- Company Name -->
							<div>
								<label for="companyName" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
									Company Name <span class="text-red-500">*</span>
								</label>
								<input
									type="text"
									id="companyName"
									bind:value={companyName}
									required
									class="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm transition-all focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
									placeholder="Acme Inc."
								/>
							</div>

							<!-- Geography -->
							<div>
								<label for="geography" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
									Geography <span class="text-red-500">*</span>
								</label>
								<p class="mt-1 text-xs text-gray-500 dark:text-gray-400">Where does your company operate?</p>
								<input
									type="text"
									id="geography"
									bind:value={geography}
									required
									class="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm transition-all focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
									placeholder="e.g., United States, Europe, Global"
								/>
							</div>
						</div>
					</div>
				{:else if currentStep === 3}
					<div in:fly={{ x: -20, duration: 400, easing: cubicOut }} out:fly={{ x: 20, duration: 400 }}>
						<h2 class="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Your Product</h2>

						<div class="space-y-6">
							<!-- Product Description -->
							<div>
								<label for="productDescription" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
									Product Description <span class="text-red-500">*</span>
								</label>
								<p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
									Describe your product or service in plain English
								</p>
								<textarea
									id="productDescription"
									bind:value={productDescription}
									required
									rows="6"
									class="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm transition-all focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
									placeholder="We provide cloud-based project management software for small to medium-sized businesses..."
								></textarea>
							</div>
						</div>
					</div>
				{:else if currentStep === 4}
					<div in:fly={{ x: -20, duration: 400, easing: cubicOut }} out:fly={{ x: 20, duration: 400 }}>
						<h2 class="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Your Audience</h2>

						<div class="space-y-6">
							<!-- Ideal Customer Profile -->
							<div>
								<label for="idealCustomerProfile" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
									Ideal Customer Profile (ICP) <span class="text-red-500">*</span>
								</label>
								<p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
									Describe your ideal customer in detail
								</p>
								<textarea
									id="idealCustomerProfile"
									bind:value={idealCustomerProfile}
									required
									rows="6"
									class="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm transition-all focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
									placeholder="Marketing managers at B2B SaaS companies with 50-500 employees..."
								></textarea>
							</div>

							<!-- Audience Size -->
							<div>
								<label for="audienceSize" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
									Audience Size <span class="text-red-500">*</span>
								</label>
								<p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
									Approximate number of customers or users
								</p>
								<select
									id="audienceSize"
									bind:value={audienceSize}
									required
									class="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm transition-all focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
								>
									<option value="">Select audience size</option>
									<option value="0-1000">0 - 1,000</option>
									<option value="1000-10000">1,000 - 10,000</option>
									<option value="10000-50000">10,000 - 50,000</option>
									<option value="50000-100000">50,000 - 100,000</option>
									<option value="100000+">100,000+</option>
								</select>
							</div>
						</div>
					</div>
				{/if}
			</div>

			<!-- Navigation Buttons -->
			<div
				class="flex justify-between"
				in:fade={{ duration: 400, delay: 400 }}
			>
				{#if currentStep > 1}
					<button
						type="button"
						onclick={previousStep}
						class="rounded-lg border-2 border-gray-300 px-8 py-3 text-base font-semibold text-gray-700 transition-all hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
					>
						Previous
					</button>
				{:else}
					<div></div>
				{/if}

				{#if currentStep < totalSteps}
					<button
						type="button"
						onclick={nextStep}
						disabled={!isStepValid(currentStep)}
						class="rounded-lg bg-purple-600 px-8 py-3 text-base font-semibold text-white shadow-lg transition-all hover:bg-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-purple-600 disabled:hover:shadow-lg dark:bg-purple-700 dark:hover:bg-purple-600"
					>
						Next Step
					</button>
				{:else}
					<button
						type="submit"
						disabled={!isStepValid(currentStep) || isSubmitting}
						class="rounded-lg bg-purple-600 px-8 py-3 text-base font-semibold text-white shadow-lg transition-all hover:bg-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-purple-600 disabled:hover:shadow-lg dark:bg-purple-700 dark:hover:bg-purple-600"
					>
						{isSubmitting ? 'Creating Account...' : 'Complete Signup'}
					</button>
				{/if}
			</div>
		</form>

		<!-- Additional Info -->
		<div class="mt-8 text-center text-sm text-gray-600 dark:text-gray-400" in:fade={{ duration: 600, delay: 500 }}>
			<p>
				Already have an account?
				<a href="/login" class="font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300">Sign in</a>
			</p>
		</div>
	</main>
</div>
