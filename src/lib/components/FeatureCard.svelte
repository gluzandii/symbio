<script lang="ts">
	interface Props {
		title: string;
		description: string;
		iconPath: string;
	}

	let { title, description, iconPath }: Props = $props();
</script>

<div class="rounded-lg bg-white p-8 shadow-lg dark:bg-gray-800 dark:shadow-xl">
	<div class="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
		<svg
			class="h-6 w-6 text-purple-600 dark:text-purple-400"
			fill="none"
			stroke="currentColor"
			viewBox="0 0 24 24"
		>
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={iconPath} />
		</svg>
	</div>
	<h3 class="text-xl font-bold text-gray-900 dark:text-white">{title}</h3>
	<p class="mt-2 text-gray-600 dark:text-gray-400">
		{description}
	</p>
</div>
