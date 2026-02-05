<script lang="ts">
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

				<!-- Center: Navigation Links (show only when signed in) -->
				<div class="hidden md:flex md:flex-1 md:justify-center md:space-x-8">
					{#if isSignedIn}
						<a
							href="/matches"
							class="hover:text-gold-400 text-gray-300 transition-all duration-300 hover:drop-shadow-lg"
						>
							Matches
						</a>
					{/if}
				</div>

				<!-- Right: Auth Buttons -->
				<div class="flex items-center space-x-4">
					{#if isSignedIn}
						<!-- Mobile: Show nav links when signed in -->
						<div class="flex space-x-4 md:hidden">
							<a
								href="/matches"
								class="hover:text-gold-400 text-gray-300 transition-all duration-300"
							>
								Matches
							</a>
						</div>

						<!-- Logout button -->
						<button onclick={handleLogout} class="btn btn-outline btn-hover-glow">
							Sign Out
						</button>
					{:else}
						<a href="/login" class="btn btn-outline btn-hover-glow"> Login </a>
						<a href="/signup" class="btn btn-primary btn-hover-glow"> Sign Up </a>
					{/if}
				</div>
			</div>
		</div>
	</nav>

	<!-- Hero Section -->
	<main class="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
		<div class="animate-scale-in space-y-8 text-center">
			<h1 class="text-6xl leading-tight font-bold sm:text-7xl lg:text-8xl">
				<span class="animate-fade-in-down mb-4 block text-white">Your complementary</span>
				<span class="gold-shine animate-fade-in-up text-5xl sm:text-6xl lg:text-7xl"
					>audience awaits</span
				>
			</h1>
			<p
				class="animate-fade-in-up font-orbitron mx-auto max-w-2xl text-lg leading-relaxed tracking-[0.06em] text-gray-300 sm:text-xl"
				style="animation-delay: 0.2s;"
			>
				Find SaaS partners who already serve your customers. Real partnerships. Zero competition.
				Proven revenue growth.
			</p>

			{#if isSignedIn}
				<div class="animate-fade-in-up pt-8" style="animation-delay: 0.3s;">
					<a href="/matches" class="btn btn-primary btn-hover-glow btn-lg"> View Your Matches </a>
				</div>
			{:else}
				<div
					class="animate-fade-in-up flex flex-col justify-center gap-4 pt-8 sm:flex-row"
					style="animation-delay: 0.3s;"
				>
					<a href="/signup" class="btn btn-primary btn-hover-glow btn-lg">
						Start Finding Partners
					</a>
					<a href="/login" class="btn btn-outline btn-hover-glow btn-lg"> Sign In </a>
				</div>
			{/if}
		</div>

		<!-- Marquee Divider -->
		<div class="border-gold-800/30 marquee-shell relative my-32 overflow-hidden border-y py-6">
			<div class="animate-marquee flex whitespace-nowrap">
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">PARTNERSHIPS</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">•</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">AUDIENCE</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">•</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">GROWTH</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">•</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">PARTNERSHIPS</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">•</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">AUDIENCE</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">•</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">GROWTH</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">•</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">PARTNERSHIPS</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">•</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">AUDIENCE</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">•</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">GROWTH</span>
				<span class="text-gold-600 mx-8 text-xl font-bold tracking-widest">•</span>
			</div>
		</div>

		<!-- Features Section -->
		<section class="mt-32 space-y-24">
			<!-- Feature 1 -->
			<div class="grid items-center gap-12 lg:grid-cols-2">
				<div class="animate-fade-in-left space-y-6">
					<h2 class="text-4xl font-bold text-white">You know your audience</h2>
					<p class="text-lg leading-relaxed text-gray-400">
						Your customers aren't buying from you alone. They're using 3-5 other complementary
						services. We find those companies and connect you with partners already serving your
						exact market.
					</p>
					<p class="text-gold-400 text-sm">
						These aren't cold leads—they're warm opportunities ready for partnership.
					</p>
				</div>
				<div
					class="border-gold-800/40 from-gold-900/20 group image-reveal card-hover animate-fade-in-right relative h-64 overflow-hidden rounded-xl border bg-linear-to-br to-black sm:h-80"
				>
					<div class="bg-grain absolute inset-0 opacity-10"></div>
					<div class="from-gold-600/10 absolute inset-0 bg-linear-to-br to-transparent"></div>
					<div class="absolute inset-0 flex items-center justify-center">
						<div class="text-center">
							<div class="gold-shine mb-2 text-5xl font-bold">∴</div>
							<p class="text-gold-400 font-semibold">Partnership Symmetry</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Feature 2 -->
			<div class="lg:grid-cols-2-reverse grid items-center gap-12 lg:grid-cols-2">
				<div
					class="border-gold-800/40 from-gold-900/20 group image-reveal card-hover animate-fade-in-left relative h-64 overflow-hidden rounded-xl border bg-linear-to-br to-black sm:h-80 lg:order-2"
					style="animation-delay: 0.1s;"
				>
					<div class="bg-grain absolute inset-0 opacity-10"></div>
					<div class="from-gold-600/10 absolute inset-0 bg-linear-to-br to-transparent"></div>
					<div class="absolute inset-0 flex items-center justify-center">
						<div class="text-center">
							<div class="gold-shine mb-2 text-5xl font-bold">✓</div>
							<p class="text-gold-400 font-semibold">No Competition</p>
						</div>
					</div>
				</div>
				<div class="animate-fade-in-right space-y-6 lg:order-1" style="animation-delay: 0.1s;">
					<h2 class="text-4xl font-bold text-white">Smart filtering</h2>
					<p class="text-lg leading-relaxed text-gray-400">
						We eliminate direct competitors automatically. Every match is verified to complement
						your offering, not compete with it. No wasted introductions.
					</p>
					<p class="text-gold-400 text-sm">
						Built on patterns from thousands of SaaS partnerships.
					</p>
				</div>
			</div>

			<!-- Feature 3 -->
			<div class="grid items-center gap-12 lg:grid-cols-2">
				<div class="animate-fade-in-left space-y-6" style="animation-delay: 0.2s;">
					<h2 class="text-4xl font-bold text-white">Growth at scale</h2>
					<p class="text-lg leading-relaxed text-gray-400">
						Revenue shares, co-marketing, referral programs, reselling opportunities. The best
						partnerships start with the right match. We show you companies built for it.
					</p>
					<p class="text-gold-400 text-sm">
						Most partnerships fail because the initial fit was wrong. Ours won't.
					</p>
				</div>
				<div
					class="border-gold-800/40 from-gold-900/20 group image-reveal card-hover animate-fade-in-right relative h-64 overflow-hidden rounded-xl border bg-linear-to-br to-black sm:h-80"
					style="animation-delay: 0.2s;"
				>
					<div class="bg-grain absolute inset-0 opacity-10"></div>
					<div class="from-gold-600/10 absolute inset-0 bg-linear-to-br to-transparent"></div>
					<div class="absolute inset-0 flex items-center justify-center">
						<div class="text-center">
							<div class="gold-shine mb-2 text-5xl font-bold">↗</div>
							<p class="text-gold-400 font-semibold">Revenue Growth</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	</main>
</div>

<style>
	/*
	Local button styling so the CTA doesn't depend on Tailwind `gold-*` utilities.
	This fixes the "Start Finding Partners" button rendering as a dark/empty block.
*/
	.marquee-shell {
		position: relative;
		overflow: hidden;
		mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
		-webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
	}

	.animate-marquee {
		display: flex;
		gap: 2rem;
		animation: marquee-scroll 18s linear infinite;
	}

	@keyframes marquee-scroll {
		from {
			transform: translate3d(0, 0, 0);
		}
		to {
			transform: translate3d(-50%, 0, 0);
		}
	}

	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		border-radius: 0.5rem;
		padding: 0.5rem 1.25rem;
		font-weight: 700;
		line-height: 1;
		text-decoration: none;
		position: relative;
		isolation: isolate;
		transition:
			transform 180ms ease,
			box-shadow 180ms ease,
			filter 180ms ease,
			background 180ms ease,
			border-color 180ms ease,
			color 180ms ease;
	}

	.btn-lg {
		padding: 1rem 2.5rem;
		font-size: 1.125rem;
		font-weight: 800;
	}

	.btn-primary {
		color: #0b0b0b;
		overflow: hidden;
		background-image:
			linear-gradient(120deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0)),
			linear-gradient(90deg, #b8860b 0%, #d4af37 45%, #f2d675 100%),
			url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" /></filter><rect width="60" height="60" filter="url(%23n)" opacity="0.38"/></svg>');
		background-size:
			240% 240%,
			200% 200%,
			140px 140px;
		background-blend-mode: screen, normal, soft-light;
		animation: gold-pan 10s ease-in-out infinite alternate;
		box-shadow:
			0 10px 30px rgba(212, 175, 55, 0.12),
			0 0 0 1px rgba(212, 175, 55, 0.25) inset;
	}

	.btn-primary::before {
		content: '';
		position: absolute;
		inset: -6px;
		background-image:
			radial-gradient(circle, rgba(255, 255, 255, 0.4) 0 20%, transparent 55%),
			radial-gradient(circle, rgba(255, 210, 120, 0.32) 0 26%, transparent 60%),
			radial-gradient(circle, rgba(255, 255, 255, 0.18) 0 22%, transparent 58%);
		background-size:
			26% 26%,
			18% 18%,
			12% 12%;
		background-position:
			10% 20%,
			65% 40%,
			40% 80%;
		mix-blend-mode: screen;
		filter: blur(0.4px);
		opacity: 0.55;
		animation: gold-sparkle 3.4s ease-in-out infinite;
		pointer-events: none;
	}

	.btn-primary::after {
		content: '';
		position: absolute;
		inset: -60% -40%;
		background: linear-gradient(
			115deg,
			transparent 30%,
			rgba(255, 255, 255, 0.28) 50%,
			transparent 70%
		);
		filter: blur(6px);
		transform: translateX(-35%) rotate(8deg);
		animation: gold-sheen 2.6s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
		mix-blend-mode: screen;
		pointer-events: none;
	}

	.btn-primary:hover {
		filter: brightness(1.06);
		transform: translateY(-1px);
		box-shadow:
			0 14px 44px rgba(212, 175, 55, 0.18),
			0 0 0 1px rgba(242, 214, 117, 0.5) inset;
	}

	.btn-outline {
		color: rgba(255, 255, 255, 0.86);
		background: rgba(0, 0, 0, 0.25);
		border: 2px solid rgba(212, 175, 55, 0.35);
		box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6) inset;
	}

	.btn-outline:hover {
		color: rgba(255, 255, 255, 0.94);
		border-color: rgba(212, 175, 55, 0.6);
		background: rgba(212, 175, 55, 0.08);
		transform: translateY(-1px);
	}

	/* Subtle "gold glow" aura on hover */
	.btn-hover-glow::before {
		content: '';
		position: absolute;
		inset: -18px;
		border-radius: inherit;
		background: radial-gradient(
			circle at 50% 50%,
			rgba(242, 214, 117, 0.18) 0%,
			rgba(212, 175, 55, 0.08) 35%,
			rgba(0, 0, 0, 0) 70%
		);
		opacity: 0;
		transition: opacity 180ms ease;
		z-index: -1;
	}

	.btn-hover-glow:hover::before {
		opacity: 1;
	}

	.btn:active {
		transform: translateY(0);
	}

	@keyframes gold-pan {
		0% {
			background-position:
				0% 40%,
				0% 50%,
				0 0;
		}
		50% {
			background-position:
				50% 60%,
				80% 60%,
				40px -40px;
		}
		100% {
			background-position:
				100% 50%,
				120% 55%,
				-60px 30px;
		}
	}

	@keyframes gold-sheen {
		0% {
			opacity: 0;
			transform: translateX(-45%) rotate(8deg);
		}
		35% {
			opacity: 0.9;
		}
		60% {
			opacity: 0;
		}
		100% {
			opacity: 0;
			transform: translateX(55%) rotate(8deg);
		}
	}

	@keyframes gold-sparkle {
		0% {
			background-position:
				10% 20%,
				65% 40%,
				40% 80%;
			opacity: 0.35;
		}
		40% {
			background-position:
				25% 30%,
				55% 30%,
				60% 65%;
			opacity: 0.8;
		}
		70% {
			background-position:
				70% 15%,
				35% 55%,
				30% 40%;
			opacity: 0.55;
		}
		100% {
			background-position:
				10% 20%,
				65% 40%,
				40% 80%;
			opacity: 0.35;
		}
	}

	/* Respect reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.btn {
			transition: none;
		}
		.btn-primary {
			animation: none;
			background-position:
				50% 50%,
				50% 50%,
				0 0;
		}
		.btn-primary::before {
			animation: none;
		}
		.btn-primary::after {
			animation: none;
			display: none;
		}
		.animate-marquee {
			animation: none;
		}
		.btn-hover-glow::before {
			transition: none;
		}
	}
</style>
