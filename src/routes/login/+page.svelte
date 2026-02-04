<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { submitLogin } from '$lib/auth/login';
	import { onMount } from 'svelte';

	// ...existing code...
	let email = $state('');
	let password = $state('');
	let isSubmitting = $state(false);
	let errorMessage = $state('');
	let successMessage = $state('');

	// Check for signup success message
	onMount(() => {
		const params = new URLSearchParams(window.location.search);
		if (params.get('signup') === 'success') {
			successMessage = 'Account created successfully! Please sign in.';
		}
	});

	async function handleSubmit(e: Event) {
		e.preventDefault();

		if (!email.trim() || !password.trim()) {
			errorMessage = 'Please enter both email and password';
			return;
		}

		isSubmitting = true;
		errorMessage = '';

		try {
			await submitLogin({
				email: email.trim(),
				password
			});
			// Redirect happens in submitLogin function
		} catch (error) {
			console.error('Login error:', error);
			errorMessage = error instanceof Error ? error.message : 'Failed to sign in';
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
	<main class="mx-auto max-w-md px-4 py-12 sm:px-6 lg:px-8">
		<!-- Header -->
		<div class="mb-8 text-center" in:fade={{ duration: 600, delay: 100 }}>
			<h1 class="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
				Welcome Back
			</h1>
			<p class="mt-4 text-lg text-gray-600 dark:text-gray-300">
				Sign in to your <span class="text-purple-600 font-semibold">Symbio</span> account
			</p>
		</div>

		<!-- Login Form -->
		<form
			onsubmit={handleSubmit}
			class="rounded-2xl bg-white p-8 shadow-xl dark:bg-gray-800 dark:shadow-2xl"
			in:fly={{ y: 20, duration: 500, delay: 300, easing: cubicOut }}
		>
			<div class="space-y-6">
				<!-- Success Message -->
				{#if successMessage}
					<div class="rounded-lg bg-green-50 p-4 text-sm text-green-800 border border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700" in:fade>
						{successMessage}
					</div>
				{/if}

				<!-- Error Message -->
				{#if errorMessage}
					<div class="rounded-lg bg-red-50 p-4 text-sm text-red-800 border border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-700" in:fade>
						{errorMessage}
					</div>
				{/if}

				<!-- Email -->
				<div>
					<label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
						Email Address
					</label>
					<input
						type="email"
						id="email"
						bind:value={email}
						required
						class="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm transition-all focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
						placeholder="you@company.com"
					/>
				</div>

				<!-- Password -->
				<div>
					<label for="password" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
						Password
					</label>
					<input
						type="password"
						id="password"
						bind:value={password}
						required
						class="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm transition-all focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
						placeholder="••••••••"
					/>
				</div>

				<button
					type="submit"
					disabled={isSubmitting}
					class="w-full rounded-lg bg-purple-600 px-8 py-3 text-base font-semibold text-white shadow-lg transition-all hover:bg-purple-700 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed dark:bg-purple-700 dark:hover:bg-purple-600"
				>
					{isSubmitting ? 'Signing In...' : 'Sign In'}
				</button>
			</div>
		</form>

		<!-- Sign Up Link -->
		<div class="mt-8 text-center text-sm text-gray-600 dark:text-gray-400" in:fade={{ duration: 600, delay: 500 }}>
			<p>
				Don't have an account?
				<a href="/signup" class="font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300">Sign up</a>
			</p>
		</div>
	</main>
</div>
