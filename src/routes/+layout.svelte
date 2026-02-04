<script lang="ts">
	import './layout.css';
	import type { LayoutData } from './$types';

	let { children, data } = $props<{ children: any; data: LayoutData }>();
</script>

{@render children()}
