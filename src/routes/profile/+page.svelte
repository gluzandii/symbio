<script lang="ts">
	import { submitLogout } from '$lib/auth/logout';
	import { goto } from '$app/navigation';
	import type { PageData } from './$types';

	let { data } = $props<{ data: PageData }>();

	async function handleLogout() {
		try {
			await submitLogout();
		} catch (error) {
			console.error('Logout failed:', error);
		}
	}

	function formatDate(date: Date | string): string {
		const d = new Date(date);
		return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
	}
</script>

<div class="relative min-h-screen overflow-hidden bg-black">
	<!-- Grainy background texture -->
	<div class="bg-grain pointer-events-none absolute inset-0 opacity-5"></div>

	<!-- Gold gradient accents -->
	<div
		class="from-gold-600 animate-float absolute top-0 left-1/4 h-96 w-96 rounded-full bg-linear-to-br to-transparent opacity-20 blur-3xl"
	></div>
	<div
		class="from-gold-500 animate-float absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-linear-to-br to-transparent opacity-20 blur-3xl"
		style="animation-delay: 1s;"
	></div>

	<!-- Sticky Navbar -->
	<nav class="border-gold-800/30 sticky top-0 z-50 border-b bg-black/50 backdrop-blur-md">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="flex h-16 items-center justify-between">
				<div class="shrink-0">
					<a href="/" class="text-2xl font-bold">
						<span class="gold-shine">Symbio</span>
					</a>
				</div>

				<!-- Center: Navigation Links -->
				<div class="hidden md:flex md:flex-1 md:justify-center md:space-x-8">
					<a
						href="/matches"
						class="hover:text-gold-400 text-gray-300 transition-all duration-300 hover:drop-shadow-lg"
					>
						Matches
					</a>
					<a
						href="/profile"
						class="hover:text-gold-400 text-gold-400 font-semibold transition-all duration-300 hover:drop-shadow-lg"
					>
						Profile
					</a>
				</div>

				<!-- Right: Auth Buttons -->
				<div class="flex items-center space-x-4">
					<!-- Mobile: Show nav links when signed in -->
					<div class="flex space-x-4 md:hidden">
						<a
							href="/matches"
							class="hover:text-gold-400 text-gray-300 transition-all duration-300"
						>
							Matches
						</a>
						<a
							href="/profile"
							class="hover:text-gold-400 text-gold-400 font-semibold transition-all duration-300"
						>
							Profile
						</a>
					</div>

					<!-- Logout button -->
					<button onclick={handleLogout} class="btn btn-outline btn-hover-glow"> Sign Out </button>
				</div>
			</div>
		</div>
	</nav>

	<!-- Main Content -->
	<main class="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
		{#if data.profile}
			<div class="space-y-8">
				<!-- Profile Header -->
				<div
					class="animate-scale-in border-gold-800/30 rounded-lg border bg-black/40 p-8 backdrop-blur-md"
				>
					<div class="mb-6">
						<h1 class="gold-shine inline-block text-4xl font-bold sm:text-5xl">
							{data.profile.companyName}
						</h1>
						{#if data.isOwnProfile}
							<span
								class="bg-gold-500/20 text-gold-300 ml-4 inline-block rounded-full px-4 py-1 text-sm"
							>
								Your Profile
							</span>
						{/if}
					</div>

					<p class="mb-6 text-lg text-gray-300">
						{data.profile.productDescription}
					</p>

					<!-- Quick Stats Grid -->
					<div class="grid grid-cols-2 gap-4 md:grid-cols-4">
						<div class="bg-gold-500/5 border-gold-800/20 rounded-lg border p-4">
							<div class="text-xs tracking-wider text-gray-400 uppercase">Audience Size</div>
							<div class="text-gold-300 mt-2 text-xl font-bold">
								{data.profile.audienceSizeMin.toLocaleString()} - {data.profile.audienceSizeMax.toLocaleString()}
							</div>
						</div>

						<div class="bg-gold-500/5 border-gold-800/20 rounded-lg border p-4">
							<div class="text-xs tracking-wider text-gray-400 uppercase">Lifecycle Stage</div>
							<div class="text-gold-300 mt-2 text-lg font-bold capitalize">
								{data.profile.lifecycleStage}
							</div>
						</div>

						<div class="bg-gold-500/5 border-gold-800/20 rounded-lg border p-4">
							<div class="text-xs tracking-wider text-gray-400 uppercase">Company Size</div>
							<div class="text-gold-300 mt-2 text-lg font-bold uppercase">
								{data.profile.companySizeBand}
							</div>
						</div>

						<div class="bg-gold-500/5 border-gold-800/20 rounded-lg border p-4">
							<div class="text-xs tracking-wider text-gray-400 uppercase">Geography</div>
							<div class="text-gold-300 mt-2 text-lg font-bold capitalize">
								{data.profile.geography}
							</div>
						</div>
					</div>
				</div>

				<!-- Context Profile Section -->
				<div class="border-gold-800/30 rounded-lg border bg-black/40 p-8 backdrop-blur-md">
					<h2 class="mb-6 text-2xl font-bold text-white">Context Profile</h2>

					<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
						<!-- WHO -->
						<div class="bg-gold-500/5 border-gold-800/20 rounded-lg border p-6">
							<div class="mb-3 flex items-center">
								<div class="bg-gold-400 mr-3 h-2 w-2 rounded-full"></div>
								<h3 class="text-lg font-semibold tracking-wider text-white uppercase">WHO</h3>
							</div>
							<div class="text-gray-300">
								<div class="mb-4">
									<div class="text-xs text-gray-400 uppercase">Audience Segment</div>
									<div class="text-gold-300 text-base font-semibold capitalize">
										{data.profile.audienceSegment}
									</div>
								</div>
							</div>
						</div>

						<!-- WHAT -->
						<div class="bg-gold-500/5 border-gold-800/20 rounded-lg border p-6">
							<div class="mb-3 flex items-center">
								<div class="bg-gold-400 mr-3 h-2 w-2 rounded-full"></div>
								<h3 class="text-lg font-semibold tracking-wider text-white uppercase">WHAT</h3>
							</div>
							<div class="space-y-3 text-gray-300">
								<div>
									<div class="text-xs text-gray-400 uppercase">Product Function</div>
									<div class="text-gold-300 text-base font-semibold capitalize">
										{data.profile.productFunction}
									</div>
								</div>
								<div>
									<div class="text-xs text-gray-400 uppercase">Product Category</div>
									<div class="text-gold-300 text-base font-semibold capitalize">
										{data.profile.productCategory}
									</div>
								</div>
							</div>
						</div>

						<!-- WHEN -->
						<div class="bg-gold-500/5 border-gold-800/20 rounded-lg border p-6">
							<div class="mb-3 flex items-center">
								<div class="bg-gold-400 mr-3 h-2 w-2 rounded-full"></div>
								<h3 class="text-lg font-semibold tracking-wider text-white uppercase">WHEN</h3>
							</div>
							<div class="text-gray-300">
								<div>
									<div class="text-xs text-gray-400 uppercase">Lifecycle Stage</div>
									<div class="text-gold-300 text-base font-semibold capitalize">
										{data.profile.lifecycleStage}
									</div>
								</div>
							</div>
						</div>

						<!-- WHERE/HOW -->
						<div class="bg-gold-500/5 border-gold-800/20 rounded-lg border p-6">
							<div class="mb-3 flex items-center">
								<div class="bg-gold-400 mr-3 h-2 w-2 rounded-full"></div>
								<h3 class="text-lg font-semibold tracking-wider text-white uppercase">WHERE/HOW</h3>
							</div>
							<div class="text-gray-300">
								<div>
									<div class="text-xs text-gray-400 uppercase">Usage Context</div>
									<div class="text-gold-300 text-base font-semibold capitalize">
										{data.profile.usageContext}
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				<!-- WHY - Optimization Intents -->
				<div class="border-gold-800/30 rounded-lg border bg-black/40 p-8 backdrop-blur-md">
					<h2 class="mb-6 text-2xl font-bold text-white">Optimization Objectives (WHY)</h2>
					<div class="flex flex-wrap gap-3">
						{#each data.profile.cacIntent as intent}
							<div
								class="bg-gold-500/20 border-gold-500/50 inline-flex items-center rounded-full border px-4 py-2"
							>
								<div class="bg-gold-400 mr-2 h-2 w-2 rounded-full"></div>
								<span class="text-gold-300 font-semibold capitalize"
									>{intent.replace(/_/g, ' ')}</span
								>
							</div>
						{/each}
					</div>
				</div>

				<!-- Exclusions -->
				{#if data.profile.exclusions && data.profile.exclusions.length > 0}
					<div class="border-gold-800/30 rounded-lg border bg-black/40 p-8 backdrop-blur-md">
						<h2 class="mb-6 text-2xl font-bold text-white">Exclusions & Constraints</h2>
						<div class="flex flex-wrap gap-3">
							{#each data.profile.exclusions as exclusion}
								<div
									class="inline-flex items-center rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2"
								>
									<div class="mr-2 h-2 w-2 rounded-full bg-red-400"></div>
									<span class="font-semibold text-red-300 capitalize"
										>{exclusion.replace(/_/g, ' ')}</span
									>
								</div>
							{/each}
						</div>
					</div>
				{/if}

				<!-- Meta Information -->
				<div class="border-gold-800/30 rounded-lg border bg-black/40 p-8 backdrop-blur-md">
					<h2 class="mb-6 text-2xl font-bold text-white">Profile Created</h2>
					<div class="text-gray-300">
						<p class="text-lg">{formatDate(data.profile.createdAt)}</p>
					</div>
				</div>

				<!-- Navigation Links -->
				<div class="mt-8 flex gap-4">
					<a href="/matches" class="btn btn-primary btn-hover-glow"> View Your Matches </a>
					<a href="/" class="btn btn-outline btn-hover-glow"> Back to Home </a>
				</div>
			</div>
		{:else}
			<div
				class="border-gold-800/30 rounded-lg border bg-black/40 p-12 text-center backdrop-blur-md"
			>
				<h2 class="mb-4 text-2xl font-bold text-white">Profile Not Found</h2>
				<p class="mb-6 text-gray-300">The profile you're looking for doesn't exist.</p>
				<div class="flex justify-center gap-4">
					<a href="/profile" class="btn btn-primary btn-hover-glow"> View Your Profile </a>
					<a href="/" class="btn btn-outline btn-hover-glow"> Back to Home </a>
				</div>
			</div>
		{/if}
	</main>
</div>
