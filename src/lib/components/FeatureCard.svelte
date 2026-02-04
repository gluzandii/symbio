<script lang="ts">
	interface Props {
		title: string;
		description: string;
		iconPath: string;
	}

	let { title, description, iconPath }: Props = $props();
</script>

<div class="rounded-lg bg-white p-8 shadow-lg">
	<div class="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
		<svg
			class="h-6 w-6 text-purple-600"
			fill="none"
			stroke="currentColor"
			viewBox="0 0 24 24"
		>
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={iconPath} />
		</svg>
	</div>
	<h3 class="text-xl font-bold text-gray-900">{title}</h3>
	<p class="mt-2 text-gray-600">
		{description}
	</p>
</div>
