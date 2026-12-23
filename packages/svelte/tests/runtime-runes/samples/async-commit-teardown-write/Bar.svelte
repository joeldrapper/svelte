<script>
	import Label from './Label.svelte';
	import { bar } from './store.svelte.js';

	let { page } = $props();

	const back = $derived(bar.back ?? bar.fallback);
</script>

{#if back}
	<Label label={`${back.label} ${page}`} />
{/if}
