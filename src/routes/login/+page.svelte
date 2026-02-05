<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { submitLogin } from '$lib/auth/login';
	import { onMount } from 'svelte';

	let email = $state('');
	let password = $state('');
	let isSubmitting = $state(false);
	let errorMessage = $state('');
	let successMessage = $state('');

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
		} catch (error) {
			console.error('Login error:', error);
			errorMessage = error instanceof Error ? error.message : 'Failed to sign in';
			isSubmitting = false;
		}
	}
</script>

<div class="relative min-h-screen overflow-hidden bg-black">
	<!-- Grainy background -->
	<div class="bg-grain pointer-events-none absolute inset-0 opacity-5"></div>

	<!-- Gold gradient accents -->
	<div
		class="from-gold-600 animate-pulse-slow absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-br to-transparent opacity-20 blur-3xl"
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
	<main
		class="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center px-4 py-16 sm:px-6 lg:px-8"
	>
		<!-- Header -->
		<div class="animate-fade-in-down mb-10 text-center" in:fade={{ duration: 600, delay: 100 }}>
			<h1 class="text-5xl font-bold text-white">
				Welcome <span class="gold-shine">Back</span>
			</h1>
			<p class="mt-4 text-lg text-gray-400">Sign in to find your next partnership</p>
		</div>

		<!-- Login Form -->
		<form
			onsubmit={handleSubmit}
			class="card-hover border-gold-800/30 animate-slide-up space-y-6 rounded-2xl border bg-linear-to-br from-black to-black/80 p-8"
			in:fly={{ y: 20, duration: 500, delay: 300, easing: cubicOut }}
			style="animation-delay: 0.2s;"
		>
			<!-- Success Message -->
			{#if successMessage}
				<div
					class="bg-gold-600/20 text-gold-300 border-gold-700/50 rounded-lg border p-4 text-sm"
					in:fade
				>
					{successMessage}
				</div>
			{/if}

			<!-- Error Message -->
			{#if errorMessage}
				<div
					class="rounded-lg border border-red-700/50 bg-red-600/20 p-4 text-sm text-red-300"
					in:fade
				>
					{errorMessage}
				</div>
			{/if}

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
			</div>

			<!-- Password -->
			<div>
				<label for="password" class="text-gold-300 mb-2 block text-sm font-semibold">
					Password
				</label>
				<input
					type="password"
					id="password"
					bind:value={password}
					required
					class="border-gold-800/40 focus:border-gold-500 focus:ring-gold-600/50 hover:border-gold-700/60 w-full rounded-lg border bg-black/50 px-4 py-3 text-white placeholder-gray-600 transition-all focus:ring-2 focus:outline-none"
					placeholder="••••••••"
				/>
			</div>

			<button
				type="submit"
				disabled={isSubmitting}
				class="btn-login btn-hover-glow w-full rounded-lg px-8 py-3 text-base font-bold transition-all disabled:cursor-not-allowed disabled:opacity-50"
			>
				{isSubmitting ? 'Signing In...' : 'Sign In'}
			</button>
		</form>

		<!-- Sign Up Link -->
		<div
			class="animate-fade-in-up mt-8 text-center text-sm text-gray-400"
			in:fade={{ duration: 600, delay: 500 }}
		>
			<p>
				Don't have an account?
				<a href="/signup" class="text-gold-400 hover:text-gold-300 font-semibold transition-colors"
					>Sign up</a
				>
			</p>
		</div>
	</main>
</div>

<style>
	.btn-login {
		color: #0b0b0b;
		background: linear-gradient(90deg, #b8860b 0%, #d4af37 45%, #f2d675 100%);
		box-shadow:
			0 12px 30px rgba(212, 175, 55, 0.16),
			0 0 0 1px rgba(212, 175, 55, 0.35) inset;
	}

	.btn-login:hover {
		filter: brightness(1.06);
		transform: translateY(-1px);
		box-shadow:
			0 16px 38px rgba(212, 175, 55, 0.2),
			0 0 0 1px rgba(242, 214, 117, 0.5) inset;
	}

	.btn-login:active {
		transform: translateY(0);
	}
</style>
