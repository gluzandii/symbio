<script lang="ts">
	import { goto } from '$app/navigation';
	import { submitLogout } from '$lib/auth/logout';
	import type { PageData } from './$types';

	interface MatchResult {
		company_id: string;
		company_name: string;
		final_score: number;
		r1_audience: number;
		r2_competition: number;
		r3_lifecycle: number;
		r4_usage: number;
		overlap_ratio: number;
		matched_intent: string;
	}

	let { data } = $props<{ data: PageData }>();

	let matches: MatchResult[] = $state([]);
	let loading = $state(true);
	let error = $state<string | null>(null);
	let expandedMatch: string | null = $state(null);

	// Redirect to login if not authenticated
	$effect(() => {
		if (!data.user) {
			goto('/login');
		}
	});

	// Fetch matches on component mount
	$effect(() => {
		if (data.user) {
			fetchMatches();
		}
	});

	async function fetchMatches() {
		loading = true;
		error = null;
		try {
			const response = await fetch('/api/match-companies');
			const result = await response.json();

			if (!response.ok) {
				error = result.error || 'Failed to fetch matches';
				matches = [];
			} else {
				matches = result.matches || [];
			}
		} catch (err) {
			error = err instanceof Error ? err.message : 'An unexpected error occurred';
			matches = [];
		} finally {
			loading = false;
		}
	}

	async function handleLogout() {
		try {
			await submitLogout();
		} catch (error) {
			console.error('Logout failed:', error);
		}
	}

	function formatScore(score: number): string {
		return (score * 100).toFixed(1);
	}

	function getScoreColor(score: number): string {
		if (score >= 0.7) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
		if (score >= 0.5) return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
		if (score >= 0.3) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
		return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
	}

	function toggleExpand(companyId: string) {
		expandedMatch = expandedMatch === companyId ? null : companyId;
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

		<!-- Loading State -->
		{#if loading}
			<div class="rounded-2xl bg-white p-8 shadow-xl dark:bg-gray-800 dark:shadow-2xl">
				<div class="text-center">
					<div class="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
						<svg class="h-12 w-12 animate-spin text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
						</svg>
					</div>
					<h2 class="text-2xl font-bold text-gray-900 dark:text-white">Finding Your Perfect Matches</h2>
					<p class="mt-2 text-gray-600 dark:text-gray-300">
						We're analyzing your company profile to find the best partnership opportunities...
					</p>
				</div>
			</div>
		{:else if error}
			<!-- Error State -->
			<div class="rounded-2xl border-2 border-red-200 bg-red-50 p-8 dark:border-red-900 dark:bg-red-900/20">
				<div class="text-center">
					<div class="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-red-100 dark:bg-red-900">
						<svg class="h-12 w-12 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					</div>
					<h2 class="text-2xl font-bold text-red-900 dark:text-red-200">Error Loading Matches</h2>
					<p class="mt-2 text-red-800 dark:text-red-300">{error}</p>
					<button
						onclick={() => fetchMatches()}
						class="mt-6 rounded-lg bg-red-600 px-6 py-2 text-white transition-colors hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600"
					>
						Try Again
					</button>
				</div>
			</div>
		{:else if matches.length === 0}
			<!-- Empty State -->
			<div class="rounded-2xl bg-white p-8 shadow-xl dark:bg-gray-800 dark:shadow-2xl">
				<div class="text-center">
					<div class="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
						<svg class="h-12 w-12 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
						</svg>
					</div>
					<h2 class="text-2xl font-bold text-gray-900 dark:text-white">No Matches Found</h2>
					<p class="mt-2 text-gray-600 dark:text-gray-300">
						We couldn't find any complementary companies that match your criteria. Try adjusting your company profile or try again later.
					</p>
				</div>
			</div>
		{:else}
			<!-- Matches List -->
			<div class="space-y-6">
				<!-- Summary Stats -->
				<div class="grid gap-4 md:grid-cols-3">
					<div class="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800 dark:shadow-lg">
						<div class="text-3xl font-bold text-purple-600">{matches.length}</div>
						<div class="mt-2 text-sm text-gray-600 dark:text-gray-400">Potential Matches</div>
					</div>
					<div class="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800 dark:shadow-lg">
						<div class="text-3xl font-bold text-blue-600">
							{(matches.reduce((sum, m) => sum + m.final_score, 0) / matches.length * 100).toFixed(1)}%
						</div>
						<div class="mt-2 text-sm text-gray-600 dark:text-gray-400">Average Match Score</div>
					</div>
					<div class="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800 dark:shadow-lg">
						<div class="text-3xl font-bold text-green-600">
							{matches.filter((m) => m.final_score >= 0.6).length}
						</div>
						<div class="mt-2 text-sm text-gray-600 dark:text-gray-400">High Quality Matches</div>
					</div>
				</div>

				<!-- Matches Grid -->
				<div class="space-y-4">
					{#each matches as match (match.company_id)}
						<div class="rounded-lg border border-gray-200 bg-white shadow-md transition-shadow hover:shadow-lg dark:border-gray-700 dark:bg-gray-800 dark:shadow-lg">
							<!-- Match Header (Always Visible) -->
							<button
								onclick={() => toggleExpand(match.company_id)}
								class="w-full p-6 text-left transition-colors hover:bg-gray-50 dark:hover:bg-gray-700"
							>
								<div class="flex items-center justify-between">
									<div class="flex-1">
										<h3 class="text-lg font-semibold text-gray-900 dark:text-white">
											{match.company_name}
										</h3>
										<p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
											Intent: <span class="font-medium text-gray-700 dark:text-gray-300">{match.matched_intent}</span>
										</p>
									</div>

									<!-- Final Score Badge -->
									<div class="ml-4 flex flex-col items-end gap-2">
										<div class={`rounded-full px-4 py-2 text-lg font-bold ${getScoreColor(match.final_score)}`}>
											{formatScore(match.final_score)}%
										</div>
										<svg
											class={`h-5 w-5 transition-transform ${expandedMatch === match.company_id ? 'rotate-180' : ''}`}
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
										</svg>
									</div>
								</div>
							</button>

							<!-- Expanded Details -->
							{#if expandedMatch === match.company_id}
								<div class="border-t border-gray-200 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-900">
									<!-- Scoring Breakdown -->
									<div class="mb-6">
										<h4 class="mb-4 font-semibold text-gray-900 dark:text-white">Scoring Breakdown</h4>
										<div class="grid gap-4 md:grid-cols-2">
											<!-- R1: Audience Segment -->
											<div class="rounded-lg border border-gray-300 bg-white p-4 dark:border-gray-600 dark:bg-gray-800">
												<div class="flex items-center justify-between">
													<div>
														<p class="text-sm font-medium text-gray-700 dark:text-gray-300">R1: Audience Segment</p>
														<p class="text-xs text-gray-500 dark:text-gray-400">Compatibility of target audience</p>
													</div>
													<div class={`rounded-full px-3 py-1 text-sm font-bold ${getScoreColor(match.r1_audience)}`}>
														{formatScore(match.r1_audience)}%
													</div>
												</div>
											</div>

											<!-- R2: Competition Gate -->
											<div class="rounded-lg border border-gray-300 bg-white p-4 dark:border-gray-600 dark:bg-gray-800">
												<div class="flex items-center justify-between">
													<div>
														<p class="text-sm font-medium text-gray-700 dark:text-gray-300">R2: Competition</p>
														<p class="text-xs text-gray-500 dark:text-gray-400">Product category conflicts</p>
													</div>
													<div class={`rounded-full px-3 py-1 text-sm font-bold ${match.r2_competition > 0 ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`}>
														{match.r2_competition > 0 ? 'Clear' : 'Conflict'}
													</div>
												</div>
											</div>

											<!-- R3: Lifecycle Direction -->
											<div class="rounded-lg border border-gray-300 bg-white p-4 dark:border-gray-600 dark:bg-gray-800">
												<div class="flex items-center justify-between">
													<div>
														<p class="text-sm font-medium text-gray-700 dark:text-gray-300">R3: Lifecycle Direction</p>
														<p class="text-xs text-gray-500 dark:text-gray-400">Business stage compatibility</p>
													</div>
													<div class={`rounded-full px-3 py-1 text-sm font-bold ${getScoreColor(match.r3_lifecycle + 0.3)}`}>
														{formatScore(Math.max(match.r3_lifecycle, 0))}%
													</div>
												</div>
											</div>

											<!-- R4: Usage Context -->
											<div class="rounded-lg border border-gray-300 bg-white p-4 dark:border-gray-600 dark:bg-gray-800">
												<div class="flex items-center justify-between">
													<div>
														<p class="text-sm font-medium text-gray-700 dark:text-gray-300">R4: Usage Context</p>
														<p class="text-xs text-gray-500 dark:text-gray-400">Product usage similarity</p>
													</div>
													<div class={`rounded-full px-3 py-1 text-sm font-bold ${getScoreColor(match.r4_usage)}`}>
														{formatScore(match.r4_usage)}%
													</div>
												</div>
											</div>
										</div>
									</div>

									<!-- Audience Overlap -->
									<div class="mb-6">
										<h4 class="mb-3 font-semibold text-gray-900 dark:text-white">Audience Overlap</h4>
										<div class="flex items-center gap-4">
											<div class="flex-1">
												<div class="h-2 overflow-hidden rounded-full bg-gray-300 dark:bg-gray-600">
													<div
														class="h-full bg-gradient-to-r from-purple-500 to-blue-500"
														style="width: {Math.min(match.overlap_ratio * 100, 100)}%"
													></div>
												</div>
											</div>
											<div class="text-right">
												<p class="text-lg font-bold text-gray-900 dark:text-white">
													{formatScore(match.overlap_ratio)}%
												</p>
												<p class="text-xs text-gray-500 dark:text-gray-400">overlap ratio</p>
											</div>
										</div>
									</div>

									<!-- Action Buttons -->
									<div class="flex gap-3">
										<button class="flex-1 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-600">
											View Profile
										</button>
										<button class="flex-1 rounded-lg border border-purple-600 px-4 py-2 text-sm font-medium text-purple-600 transition-colors hover:bg-purple-50 dark:border-purple-400 dark:text-purple-400 dark:hover:bg-gray-700">
											Send Message
										</button>
									</div>
								</div>
							{/if}
						</div>
					{/each}
				</div>
			</div>
		{/if}
	</main>
</div>
