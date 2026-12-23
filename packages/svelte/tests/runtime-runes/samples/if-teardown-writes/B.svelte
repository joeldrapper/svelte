<script>
	import { registry } from './registry.svelte.js';
	import Child from './Child.svelte';
</script>

{#if registry.current}
	<Child />
{:else}
	<p>b</p>
{/if}
