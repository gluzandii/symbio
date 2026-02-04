<script lang="ts">
	import FeatureCard from '$lib/components/FeatureCard.svelte';
	import { submitLogout } from '$lib/auth/logout';
	import type { PageData } from './$types';

	let { data } = $props<{ data: PageData }>();

	// Reactive check for authenticated user
	let isSignedIn = $derived(data.user !== null);

	async function handleLogout() {
		try {
			await submitLogout();
		} catch (error) {
			console.error('Logout failed:', error);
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

				<!-- Center: Navigation Links (show only when signed in) -->
				<div class="hidden md:flex md:flex-1 md:justify-center md:space-x-8">
					{#if isSignedIn}
						<a href="/matches" class="text-gray-700 transition-colors hover:text-purple-600 dark:text-gray-300 dark:hover:text-purple-400">
							Matches
						</a>
					{/if}
				</div>

				<!-- Right: Auth Buttons -->
				<div class="flex items-center space-x-4">
					{#if isSignedIn}
						<!-- Mobile: Show nav links when signed in -->
						<div class="flex space-x-4 md:hidden">
							<a href="/matches" class="text-gray-700 transition-colors hover:text-purple-600 dark:text-gray-300 dark:hover:text-purple-400">
								Matches
							</a>
						</div>

						<!-- Logout button -->
						<button
							onclick={handleLogout}
							class="rounded-md bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
						>
							Sign Out
						</button>
					{:else}
						<a
							href="/login"
							class="rounded-md border border-purple-600 px-4 py-2 text-sm font-medium text-purple-600 transition-colors hover:bg-purple-50 dark:border-purple-400 dark:text-purple-400 dark:hover:bg-gray-700"
						>
							Login
						</a>
						<a
							href="/signup"
							class="rounded-md bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-600"
						>
							Sign Up
						</a>
					{/if}
				</div>
			</div>
		</div>
	</nav>

	<!-- Hero Section -->
	<main class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
		<div class="text-center">
			<h1 class="text-5xl font-extrabold text-gray-900 dark:text-white sm:text-6xl md:text-7xl">
				Welcome to <span class="text-purple-600">Symbio</span>
			</h1>
			<p class="mx-auto mt-6 max-w-3xl text-xl text-gray-600 dark:text-gray-300">
				Connect your business with complementary partners who share your audience. Grow together
				through strategic collaboration without competing.
			</p>
			{#if isSignedIn}
				<div class="mt-10 flex justify-center">
					<a
						href="/matches"
						class="rounded-lg bg-purple-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-colors hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-600"
					>
						View Matches
					</a>
				</div>
			{:else}
				<div class="mt-10 flex justify-center gap-4">
					<a
						href="/signup"
						class="rounded-lg bg-purple-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-colors hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-600"
					>
						Get Started
					</a>
					<a
						href="/login"
						class="rounded-lg border-2 border-purple-600 px-8 py-4 text-lg font-semibold text-purple-600 transition-colors hover:bg-purple-50 dark:border-purple-400 dark:text-purple-400 dark:hover:bg-gray-700"
					>
						Sign In
					</a>
				</div>
			{/if}
		</div>

		<!-- Features Section -->
		<div class="mt-32 grid gap-8 md:grid-cols-3">
			<FeatureCard
				title="Shared Audience"
				description="Find businesses that serve the same customer base as you, creating opportunities for mutual growth and cross-promotion."
				iconPath="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
			/>
			<FeatureCard
				title="Non-Competing Partners"
				description="Our smart matching ensures you only connect with businesses that complement—not compete with—your offerings."
				iconPath="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
			/>
			<FeatureCard
				title="Strategic Growth"
				description="Expand your reach and revenue through strategic partnerships, referrals, and collaborative marketing initiatives."
				iconPath="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
			/>
		</div>
	</main>
</div>
