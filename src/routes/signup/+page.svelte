<script lang="ts">
	import { fly, fade } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { submitSignup } from '$lib/auth/signup';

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
	let cacIntents = $state<string[]>([]);

	let currentStep = $state(1);
	const totalSteps = 5;

	const cacIntentOptions = [
		'Comarking/Audience Sharing',
		'Sales effort reduction',
		'Trust Piggybacking',
		'Shared onboarding',
		'Workflow completion',
		'Optimizing Manufacturing Process',
		'Shared suppliers',
		'Shared infra',
		'Shared logistics'
	];

	function toggleCacIntent(intent: string) {
		if (cacIntents.includes(intent)) {
			cacIntents = cacIntents.filter((i) => i !== intent);
		} else {
			cacIntents = [...cacIntents, intent];
		}
	}

	function isValidEmail(email: string): boolean {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return emailRegex.test(email.trim());
	}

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
			case 5:
				return true; // CAC intents are optional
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
				audienceSize,
				cacIntent: cacIntents
			});
		} catch (error) {
			console.error('Signup error:', error);
			errorMessage = error instanceof Error ? error.message : 'An error occurred during signup';
			isSubmitting = false;
		}
	}
</script>

<div class="relative min-h-screen overflow-hidden bg-black">
	<!-- Grainy background -->
	<div class="bg-grain pointer-events-none absolute inset-0 opacity-5"></div>

	<!-- Gold gradient accents -->
	<div
		class="from-gold-600 animate-float absolute top-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-linear-to-br to-transparent opacity-20 blur-3xl"
	></div>
	<div
		class="from-gold-600 animate-float absolute right-0 bottom-1/4 h-96 w-96 rounded-full bg-linear-to-br to-transparent opacity-20 blur-3xl"
		style="animation-delay: 2s;"
	></div>

	<!-- Navbar -->
	<nav
		class="border-gold-800/30 animate-fade-in-down sticky top-0 z-20 border-b bg-black/50 backdrop-blur-md"
	>
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="flex h-16 items-center justify-between">
				<div class="shrink-0">
					<a href="/" class="text-2xl font-bold">
						<span class="gold-shine">Symbio</span>
					</a>
				</div>
				<div class="flex items-center space-x-4">
					<a
						href="/"
						class="btn-hover-glow border-gold-700/40 text-gold-300 hover:border-gold-500 hover:text-gold-200 rounded-lg border px-5 py-2 font-semibold transition-all duration-300"
					>
						Back Home
					</a>
				</div>
			</div>
		</div>
	</nav>

	<!-- Main Content -->
	<main class="relative z-10 mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
		<!-- Header -->
		<div class="animate-scale-in mb-10 text-center" in:fade={{ duration: 600, delay: 100 }}>
			<h1 class="text-5xl font-bold text-white">
				Build your <span class="gold-shine">partnership profile</span>
			</h1>
			<p class="mt-4 text-lg text-gray-400">3 minutes to find your ideal partners</p>
		</div>

		<!-- Progress Indicator -->
		<div
			class="animate-fade-in-up mb-10"
			in:fade={{ duration: 600, delay: 200 }}
			style="animation-delay: 0.2s;"
		>
			<div class="flex items-center justify-between gap-2">
				{#each Array(totalSteps) as _, i}
					<div
						class:bg-gold-600={i < currentStep}
						class:bg-gold-700={i === currentStep}
						class:bg-gray-800={i > currentStep}
						class="h-1 flex-1 rounded-full opacity-60 transition-all duration-300"
					></div>
				{/each}
			</div>
			<p class="mt-3 text-center text-sm text-gray-400">Step {currentStep} of {totalSteps}</p>
		</div>

		<!-- Form -->
		<form onsubmit={handleSubmit} class="space-y-8">
			<!-- Error Message -->
			{#if errorMessage}
				<div
					class="animate-fade-in-up rounded-lg border border-red-700/50 bg-red-600/20 p-4 text-red-300"
					in:fade={{ duration: 300 }}
				>
					<p class="text-sm font-semibold">{errorMessage}</p>
				</div>
			{/if}

			<div
				class="card-hover border-gold-800/30 animate-fade-in-up rounded-2xl border bg-linear-to-br from-black to-black/80 p-8"
				in:fly={{ y: 20, duration: 500, delay: 300, easing: cubicOut }}
			>
				{#if currentStep === 1}
					<div
						in:fly={{ x: -20, duration: 400, easing: cubicOut }}
						out:fly={{ x: 20, duration: 400 }}
					>
						<h2 class="mb-2 text-3xl font-bold text-white">Create Your Account</h2>
						<p class="mb-8 text-gray-400">This is how we'll contact you</p>

						<div class="space-y-6">
							<!-- Email -->
							<div>
								<label for="email" class="text-gold-300 mb-2 block text-sm font-semibold">
									Email Address
								</label>
								<input
									type="email"
									id="email"
									bind:value={email}
									required
									class="border-gold-800/40 focus:border-gold-500 focus:ring-gold-600/50 hover:border-gold-700/60 w-full rounded-lg border bg-black/50 px-4 py-3 text-white placeholder-gray-600 transition-all focus:ring-2 focus:outline-none"
									placeholder="you@company.com"
								/>
								{#if email && !isValidEmail(email)}
									<p class="mt-2 text-xs text-red-400">Please enter a valid email address</p>
								{/if}
							</div>

							<!-- Password -->
							<div>
								<label for="password" class="text-gold-300 mb-2 block text-sm font-semibold">
									Password
								</label>
								<p class="mb-2 text-xs text-gray-500">At least 8 characters</p>
								<input
									type="password"
									id="password"
									bind:value={password}
									required
									minlength="8"
									class="border-gold-800/40 focus:border-gold-500 focus:ring-gold-600/50 hover:border-gold-700/60 w-full rounded-lg border bg-black/50 px-4 py-3 text-white placeholder-gray-600 transition-all focus:ring-2 focus:outline-none"
									placeholder="••••••••"
								/>
							</div>

							<!-- Confirm Password -->
							<div>
								<label for="confirmPassword" class="text-gold-300 mb-2 block text-sm font-semibold">
									Confirm Password
								</label>
								<input
									type="password"
									id="confirmPassword"
									bind:value={confirmPassword}
									required
									minlength="8"
									class="border-gold-800/40 focus:border-gold-500 focus:ring-gold-600/50 hover:border-gold-700/60 w-full rounded-lg border bg-black/50 px-4 py-3 text-white placeholder-gray-600 transition-all focus:ring-2 focus:outline-none"
									placeholder="••••••••"
								/>
								{#if confirmPassword && password !== confirmPassword}
									<p class="mt-2 text-xs text-red-400">Passwords do not match</p>
								{/if}
							</div>
						</div>
					</div>
				{:else if currentStep === 2}
					<div
						in:fly={{ x: -20, duration: 400, easing: cubicOut }}
						out:fly={{ x: 20, duration: 400 }}
					>
						<h2 class="mb-2 text-3xl font-bold text-white">Company Information</h2>
						<p class="mb-8 text-gray-400">We use this to understand your market</p>

						<div class="space-y-6">
							<!-- Company Name -->
							<div>
								<label for="companyName" class="text-gold-300 mb-2 block text-sm font-semibold">
									Company Name
								</label>
								<input
									type="text"
									id="companyName"
									bind:value={companyName}
									required
									class="border-gold-800/40 focus:border-gold-500 focus:ring-gold-600/50 hover:border-gold-700/60 w-full rounded-lg border bg-black/50 px-4 py-3 text-white placeholder-gray-600 transition-all focus:ring-2 focus:outline-none"
									placeholder="Acme Inc."
								/>
							</div>

							<!-- Geography -->
							<div>
								<label for="geography" class="text-gold-300 mb-2 block text-sm font-semibold">
									Where do you operate?
								</label>
								<input
									type="text"
									id="geography"
									bind:value={geography}
									required
									class="border-gold-800/40 focus:border-gold-500 focus:ring-gold-600/50 hover:border-gold-700/60 w-full rounded-lg border bg-black/50 px-4 py-3 text-white placeholder-gray-600 transition-all focus:ring-2 focus:outline-none"
									placeholder="e.g., United States, Europe, Global"
								/>
							</div>
						</div>
					</div>
				{:else if currentStep === 3}
					<div
						in:fly={{ x: -20, duration: 400, easing: cubicOut }}
						out:fly={{ x: 20, duration: 400 }}
					>
						<h2 class="mb-2 text-3xl font-bold text-white">What Do You Sell?</h2>
						<p class="mb-8 text-gray-400">
							Be specific. We'll use this to find overlapping customers
						</p>

						<div class="space-y-6">
							<!-- Product Description -->
							<div>
								<label
									for="productDescription"
									class="text-gold-300 mb-2 block text-sm font-semibold"
								>
									Product Description
								</label>
								<textarea
									id="productDescription"
									bind:value={productDescription}
									required
									rows="6"
									class="border-gold-800/40 focus:border-gold-500 focus:ring-gold-600/50 hover:border-gold-700/60 w-full resize-none rounded-lg border bg-black/50 px-4 py-3 text-white placeholder-gray-600 transition-all focus:ring-2 focus:outline-none"
									placeholder="We provide cloud-based project management software for small to medium-sized businesses..."
								></textarea>
							</div>
						</div>
					</div>
				{:else if currentStep === 4}
					<div
						in:fly={{ x: -20, duration: 400, easing: cubicOut }}
						out:fly={{ x: 20, duration: 400 }}
					>
						<h2 class="mb-2 text-3xl font-bold text-white">Your Audience</h2>
						<p class="mb-8 text-gray-400">Describe your ideal customer in detail</p>

						<div class="space-y-6">
							<!-- Ideal Customer Profile -->
							<div>
								<label
									for="idealCustomerProfile"
									class="text-gold-300 mb-2 block text-sm font-semibold"
								>
									Ideal Customer Profile (ICP)
								</label>
								<textarea
									id="idealCustomerProfile"
									bind:value={idealCustomerProfile}
									required
									rows="6"
									class="border-gold-800/40 focus:border-gold-500 focus:ring-gold-600/50 hover:border-gold-700/60 w-full resize-none rounded-lg border bg-black/50 px-4 py-3 text-white placeholder-gray-600 transition-all focus:ring-2 focus:outline-none"
									placeholder="Marketing managers at B2B SaaS companies with 50-500 employees..."
								></textarea>
							</div>

							<!-- Audience Size -->
							<div>
								<label for="audienceSize" class="text-gold-300 mb-2 block text-sm font-semibold">
									Approximate Audience Size
								</label>
								<select
									id="audienceSize"
									bind:value={audienceSize}
									required
									class="border-gold-800/40 focus:border-gold-500 focus:ring-gold-600/50 hover:border-gold-700/60 w-full rounded-lg border bg-black/50 px-4 py-3 text-white transition-all focus:ring-2 focus:outline-none"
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
				{:else if currentStep === 5}
					<div
						in:fly={{ x: -20, duration: 400, easing: cubicOut }}
						out:fly={{ x: 20, duration: 400 }}
					>
						<h2 class="mb-2 text-3xl font-bold text-white">What's Your CAC Intent?</h2>
						<p class="mb-8 text-gray-400">Select all that apply (optional)</p>

						<div class="space-y-4">
							{#each cacIntentOptions as intent}
								<label class="group flex cursor-pointer items-center gap-3">
									<input
										type="checkbox"
										checked={cacIntents.includes(intent)}
										onchange={() => toggleCacIntent(intent)}
										class="border-gold-800/40 focus:border-gold-500 focus:ring-gold-600/50 hover:border-gold-700/60 accent-gold-600 h-5 w-5 rounded"
									/>
									<span class="group-hover:text-gold-300 text-gray-300 transition-colors">
										{intent}
									</span>
								</label>
							{/each}
						</div>
					</div>
				{/if}
			</div>

			<!-- Navigation Buttons -->
			<div
				class="animate-fade-in-up flex justify-between gap-4"
				in:fade={{ duration: 400, delay: 400 }}
			>
				{#if currentStep > 1}
					<button
						type="button"
						onclick={previousStep}
						class="btn-hover-glow border-gold-700/40 text-gold-300 hover:border-gold-500 hover:text-gold-200 rounded-lg border px-8 py-3 font-semibold transition-all duration-300"
					>
						Back
					</button>
				{:else}
					<div></div>
				{/if}

				{#if currentStep < totalSteps}
					<button
						type="button"
						onclick={nextStep}
						disabled={!isStepValid(currentStep)}
						class="btn-signup btn-hover-glow rounded-lg px-8 py-3 font-bold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50"
					>
						Next
					</button>
				{:else}
					<button
						type="submit"
						disabled={!isStepValid(currentStep) || isSubmitting}
						class="btn-signup btn-hover-glow rounded-lg px-8 py-3 font-bold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50"
					>
						{isSubmitting ? 'Creating Account...' : 'Create Account'}
					</button>
				{/if}
			</div>
		</form>

		<!-- Additional Info -->
		<div
			class="animate-fade-in-up mt-10 text-center text-sm text-gray-400"
			in:fade={{ duration: 600, delay: 500 }}
		>
			<p>
				Already have an account?
				<a href="/login" class="text-gold-400 hover:text-gold-300 font-semibold transition-colors"
					>Sign in</a
				>
			</p>
		</div>
	</main>
</div>

<style>
	.btn-signup {
		color: #0b0b0b;
		background: linear-gradient(90deg, #b8860b 0%, #d4af37 45%, #f2d675 100%);
		box-shadow:
			0 12px 30px rgba(212, 175, 55, 0.16),
			0 0 0 1px rgba(212, 175, 55, 0.35) inset;
	}

	.btn-signup:hover {
		filter: brightness(1.06);
		transform: translateY(-1px);
		box-shadow:
			0 16px 38px rgba(212, 175, 55, 0.2),
			0 0 0 1px rgba(242, 214, 117, 0.5) inset;
	}

	.btn-signup:active {
		transform: translateY(0);
	}
</style>
