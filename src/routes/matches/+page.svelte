<script lang="ts">
	import { goto } from '$app/navigation';
	import { submitLogout } from '$lib/auth/logout';
	import type { PageData } from './$types';
	import { onMount } from 'svelte';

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
	let animatedCounts = $state({ qualified: 0, strong: 0, noCompetition: 0 });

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

	// Animate counters when matches load
	$effect(() => {
		if (!loading && matches.length > 0) {
			const qualified = matches.length;
			const strong = matches.filter((m) => m.final_score >= 0.75).length;
			const noCompetition = matches.filter((m) => m.r2_competition > 0).length;

			animateCounter('qualified', qualified);
			animateCounter('strong', strong);
			animateCounter('noCompetition', noCompetition);
		}
	});

	function animateCounter(key: 'qualified' | 'strong' | 'noCompetition', target: number) {
		const duration = 1500;
		const steps = 60;
		const increment = target / steps;
		let current = 0;
		let step = 0;

		const timer = setInterval(() => {
			step++;
			current = Math.min(Math.round(increment * step), target);
			animatedCounts[key] = current;

			if (step >= steps || current >= target) {
				animatedCounts[key] = target;
				clearInterval(timer);
			}
		}, duration / steps);
	}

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

	function getScoreLabel(score: number): string {
		if (score >= 0.75) return 'Strong fit';
		if (score >= 0.6) return 'Good fit';
		if (score >= 0.45) return 'Possible fit';
		return 'Weak fit';
	}

	function getCompetitionLabel(score: number): string {
		return score > 0 ? 'Clear' : 'High Risk';
	}

	function toggleExpand(companyId: string) {
		expandedMatch = expandedMatch === companyId ? null : companyId;
	}
</script>

<div class="relative min-h-screen overflow-hidden bg-black">
	<!-- Grainy background -->
	<div class="bg-grain pointer-events-none absolute inset-0 opacity-5"></div>

	<!-- Gold gradient accents -->
	<div
		class="from-gold-600 animate-float absolute top-0 right-1/4 h-96 w-96 rounded-full bg-linear-to-br to-transparent opacity-20 blur-3xl"
	></div>
	<div
		class="from-gold-600 animate-float absolute bottom-1/4 left-1/4 h-96 w-96 rounded-full bg-linear-to-br to-transparent opacity-20 blur-3xl"
		style="animation-delay: 1.5s;"
	></div>

	<!-- Sticky Navbar -->
	<nav class="border-gold-800/30 relative top-0 z-20 border-b bg-black/50 backdrop-blur-md">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="flex h-16 items-center justify-between">
				<div class="shrink-0">
					<a href="/" class="text-2xl font-bold">
						<span class="gold-shine">Symbio</span>
					</a>
				</div>

				<div class="hidden md:flex md:flex-1 md:justify-center md:space-x-8">
					<a
						href="/matches"
						class="text-gold-300 hover:text-gold-200 font-semibold transition-all duration-300"
					>
						Matches
					</a>
					<a href="/profile" class="hover:text-gold-200 text-gray-300 transition-all duration-300">
						Profile
					</a>
				</div>

				<div class="flex items-center space-x-4">
					<div class="flex space-x-4 md:hidden">
						<a
							href="/matches"
							class="text-gold-300 hover:text-gold-200 font-semibold transition-all duration-300"
						>
							Matches
						</a>
						<a
							href="/profile"
							class="hover:text-gold-200 text-gray-300 transition-all duration-300"
						>
							Profile
						</a>
					</div>

					<button
						onclick={handleLogout}
						class="btn-hover-glow border-gold-700/40 text-gold-300 hover:border-gold-500 hover:text-gold-200 rounded-lg border px-5 py-2 font-semibold transition-all duration-300"
					>
						Sign Out
					</button>
				</div>
			</div>
		</div>
	</nav>

	<!-- Main Content -->
	<main class="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
		<!-- Header -->
		<div class="animate-fade-in-up mb-10">
			<h1 class="text-5xl font-bold text-white sm:text-6xl">
				Your potential <span class="gold-shine">partners</span>
			</h1>
			<p class="mt-4 text-lg text-gray-400">
				Companies already serving your customers. Ready to grow together.
			</p>
		</div>

		<!-- Loading State -->
		{#if loading}
			<div
				class="card-hover border-gold-800/30 rounded-2xl border bg-linear-to-br from-black to-black/80 p-12 text-center"
			>
				<div
					class="border-gold-600/30 bg-gold-600/10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border"
				>
					<svg
						class="text-gold-400 h-8 w-8 animate-spin"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M12 4v16m8-8H4"
						/>
					</svg>
				</div>
				<h2 class="text-2xl font-bold text-white">Analyzing your profile</h2>
				<p class="mt-3 text-gray-400">Finding the best partnership fits...</p>
			</div>
		{:else if error}
			<div
				class="card-hover rounded-2xl border border-red-800/40 bg-linear-to-br from-red-900/20 to-black p-12 text-center"
			>
				<div
					class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-red-600/30 bg-red-600/10"
				>
					<svg class="h-8 w-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
						/>
					</svg>
				</div>
				<h2 class="text-2xl font-bold text-red-300">Couldn't load your matches</h2>
				<p class="mt-3 text-red-400">{error}</p>
				<button
					onclick={() => fetchMatches()}
					class="btn-hover-glow from-gold-600 to-gold-700 hover:from-gold-500 hover:to-gold-600 mt-6 rounded-lg bg-linear-to-r px-6 py-3 font-bold text-black transition-all duration-300"
				>
					Try Again
				</button>
			</div>
		{:else if matches.length === 0}
			<div
				class="card-hover border-gold-800/30 rounded-2xl border bg-linear-to-br from-black to-black/80 p-12 text-center"
			>
				<div
					class="border-gold-600/30 bg-gold-600/10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border"
				>
					<svg class="text-gold-400 h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
						/>
					</svg>
				</div>
				<h2 class="text-2xl font-bold text-white">No matches yet</h2>
				<p class="mt-3 text-gray-400">
					We're still analyzing your company profile. Check back soon for partnership opportunities.
				</p>
			</div>
		{:else}
			<div class="space-y-8">
				<!-- Summary Stats -->
				<div class="stagger-children grid gap-4 md:grid-cols-3">
					<div
						class="card-hover border-gold-800/30 animate-scale-in rounded-xl border bg-linear-to-br from-black to-black/80 p-6"
					>
						<div class="gold-shine text-4xl font-bold">{animatedCounts.qualified}</div>
						<p class="mt-2 text-sm text-gray-400">Qualified matches</p>
						<p class="text-gold-400 text-xs">Companies with audience overlap</p>
					</div>
					<div
						class="card-hover border-gold-800/30 animate-scale-in rounded-xl border bg-linear-to-br from-black to-black/80 p-6"
						style="animation-delay: 0.1s;"
					>
						<div class="gold-shine text-4xl font-bold">{animatedCounts.strong}</div>
						<p class="mt-2 text-sm text-gray-400">Strong fits</p>
						<p class="text-gold-400 text-xs">Best partnership potential</p>
					</div>
					<div
						class="card-hover border-gold-800/30 animate-scale-in rounded-xl border bg-linear-to-br from-black to-black/80 p-6"
						style="animation-delay: 0.2s;"
					>
						<div class="gold-shine text-4xl font-bold">{animatedCounts.noCompetition}</div>
						<p class="mt-2 text-sm text-gray-400">No competition</p>
						<p class="text-gold-400 text-xs">Non-competing partners</p>
					</div>
				</div>

				<!-- Matches List -->
				<div class="space-y-4">
					{#each matches as match (match.company_id)}
						<div
							class="card-hover border-gold-800/30 overflow-hidden rounded-xl border bg-linear-to-br from-black to-black/80"
						>
							<!-- Match Header -->
							<button
								onclick={() => toggleExpand(match.company_id)}
								class="hover:bg-gold-600/10 w-full p-6 text-left transition-colors"
							>
								<div class="flex items-center justify-between gap-4">
									<div class="flex-1">
										<h3 class="text-xl font-bold text-white">
											{match.company_name}
										</h3>
										<p class="mt-2 text-sm text-gray-400">
											{match.matched_intent}
										</p>
									</div>

									<div class="flex shrink-0 flex-col items-end gap-3">
										<div
											class="bg-gold-600/20 border-gold-600/40 text-gold-300 rounded-lg border px-3 py-1.5 text-sm font-bold"
										>
											{getScoreLabel(match.final_score)}
										</div>
										<svg
											class={`text-gold-400 h-5 w-5 transition-transform ${expandedMatch === match.company_id ? 'rotate-180' : ''}`}
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="2"
												d="M19 14l-7 7m0 0l-7-7m7 7V3"
											/>
										</svg>
									</div>
								</div>
							</button>

							<!-- Expanded Details -->
							{#if expandedMatch === match.company_id}
								<div class="border-gold-800/30 space-y-6 border-t bg-black/50 p-6">
									<!-- Why This Match -->
									<div>
										<h4 class="mb-4 text-lg font-bold text-white">Why this match?</h4>
										<div class="grid gap-3 sm:grid-cols-2">
											<div class="border-gold-800/30 rounded-lg border bg-black/50 p-4">
												<p class="text-gold-400 mb-2 text-xs font-semibold">AUDIENCE FIT</p>
												<p class="text-sm text-gray-300">Audience segment compatibility</p>
												<div class="mt-3 text-lg font-bold text-white">
													{getScoreLabel(match.r1_audience)}
												</div>
											</div>

											<div class="border-gold-800/30 rounded-lg border bg-black/50 p-4">
												<p class="text-gold-400 mb-2 text-xs font-semibold">COMPETITION</p>
												<p class="text-sm text-gray-300">Direct product conflicts</p>
												<div
													class="mt-3 text-lg font-bold"
													class:text-gold-300={match.r2_competition > 0}
													class:text-red-400={match.r2_competition <= 0}
												>
													{getCompetitionLabel(match.r2_competition)}
												</div>
											</div>

											<div class="border-gold-800/30 rounded-lg border bg-black/50 p-4">
												<p class="text-gold-400 mb-2 text-xs font-semibold">LIFECYCLE</p>
												<p class="text-sm text-gray-300">Business stage compatibility</p>
												<div class="mt-3 text-lg font-bold text-white">
													{getScoreLabel(Math.max(match.r3_lifecycle, 0))}
												</div>
											</div>

											<div class="border-gold-800/30 rounded-lg border bg-black/50 p-4">
												<p class="text-gold-400 mb-2 text-xs font-semibold">USAGE CONTEXT</p>
												<p class="text-sm text-gray-300">How customers use both products</p>
												<div class="mt-3 text-lg font-bold text-white">
													{getScoreLabel(match.r4_usage)}
												</div>
											</div>
										</div>
									</div>

									<!-- Audience Overlap Visual -->
									<div>
										<h4 class="mb-3 font-bold text-white">How much customer overlap?</h4>
										<div class="flex items-center gap-4">
											<div class="flex-1">
												<div
													class="border-gold-800/30 h-2 overflow-hidden rounded-full border bg-gray-800"
												>
													<div
														class="from-gold-600 to-gold-500 h-full bg-linear-to-r"
														style="width: {Math.min(match.overlap_ratio * 100, 100)}%"
													></div>
												</div>
											</div>
											<div class="shrink-0 text-right">
												<p class="text-gold-300 text-2xl font-bold">
													~{(match.overlap_ratio * 100).toFixed(0)}%
												</p>
												<p class="text-xs text-gray-500">estimated</p>
											</div>
										</div>
									</div>

									<!-- Action Buttons -->
									<div class="border-gold-800/30 flex gap-3 border-t pt-4">
										<a
											href="/profile?id={match.company_id}"
											class="btn-hover-glow from-gold-600 to-gold-700 hover:from-gold-500 hover:to-gold-600 flex-1 rounded-lg bg-linear-to-r px-4 py-3 text-center text-sm font-bold text-black transition-all duration-300"
										>
											View Profile
										</a>
										<button
											class="btn-hover-glow border-gold-700/40 text-gold-300 hover:border-gold-500 hover:text-gold-200 flex-1 rounded-lg border px-4 py-3 text-sm font-bold transition-all duration-300"
										>
											Reach Out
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

<style>
	.btn-hover-glow.from-gold-600 {
		color: #0b0b0b;
		background: linear-gradient(90deg, #b8860b 0%, #d4af37 45%, #f2d675 100%);
		box-shadow:
			0 12px 30px rgba(212, 175, 55, 0.16),
			0 0 0 1px rgba(212, 175, 55, 0.35) inset;
		transition: all 180ms ease;
	}

	.btn-hover-glow.from-gold-600:hover {
		filter: brightness(1.06);
		transform: translateY(-1px);
		box-shadow:
			0 16px 38px rgba(212, 175, 55, 0.2),
			0 0 0 1px rgba(242, 214, 117, 0.5) inset;
	}

	.btn-hover-glow.from-gold-600:active {
		transform: translateY(0);
	}
</style>
