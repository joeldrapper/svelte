<script>
	import { registry } from './registry.svelte.js';

	const name = $derived(registry.current.name);

	$effect(() => {
		console.log(registry.current.name);
	});
</script>

{#if name}
	<p>child of {name}</p>
{/if}
