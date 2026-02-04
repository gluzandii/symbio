<script lang="ts">
	import { goto } from '$app/navigation';
	import { submitLogout } from '$lib/auth/logout';
	import type { PageData } from './$types';

	let { data } = $props<{ data: PageData }>();

	// Redirect to login if not authenticated
	$effect(() => {
		if (!data.user) {
			goto('/login');
		}
	});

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

				<!-- Center: Navigation Links -->
				<div class="hidden md:flex md:flex-1 md:justify-center md:space-x-8">
					<a href="/matches" class="font-medium text-purple-600 transition-colors hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300">
						Matches
					</a>
				</div>

			<!-- Right: Auth Buttons -->
			<div class="flex items-center space-x-4">
				<!-- Mobile: Show nav links -->
				<div class="flex space-x-4 md:hidden">
					<a href="/matches" class="font-medium text-purple-600 transition-colors hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300">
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
			</div>
			</div>
		</div>
	</nav>

	<!-- Main Content -->
	<main class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
		<!-- Header -->
		<div class="mb-8">
			<h1 class="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
				Your <span class="text-purple-600">Matches</span>
			</h1>
			<p class="mt-4 text-lg text-gray-600 dark:text-gray-300">
				Discover complementary businesses that share your audience
			</p>
		</div>

		<!-- Matches Section -->
		<div class="rounded-2xl bg-white p-8 shadow-xl dark:bg-gray-800 dark:shadow-2xl">
			<div class="text-center">
				<div class="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
					<svg class="h-12 w-12 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
					</svg>
				</div>
				<h2 class="text-2xl font-bold text-gray-900 dark:text-white">Finding Your Perfect Matches</h2>
				<p class="mt-2 text-gray-600 dark:text-gray-300">
					We're analyzing your company profile to find the best partnership opportunities.
				</p>
				<p class="mt-4 text-sm text-gray-500 dark:text-gray-400">
					This feature is coming soon! Check back later to see your matches.
				</p>
			</div>
		</div>

		<!-- Quick Stats -->
		<div class="mt-8 grid gap-6 md:grid-cols-3">
			<div class="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800 dark:shadow-lg">
				<div class="text-3xl font-bold text-purple-600">0</div>
				<div class="mt-2 text-sm text-gray-600 dark:text-gray-400">Potential Matches</div>
			</div>
			<div class="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800 dark:shadow-lg">
				<div class="text-3xl font-bold text-purple-600">0</div>
				<div class="mt-2 text-sm text-gray-600 dark:text-gray-400">Active Connections</div>
			</div>
			<div class="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800 dark:shadow-lg">
				<div class="text-3xl font-bold text-purple-600">0</div>
				<div class="mt-2 text-sm text-gray-600 dark:text-gray-400">Partnership Requests</div>
			</div>
		</div>
	</main>
</div>
