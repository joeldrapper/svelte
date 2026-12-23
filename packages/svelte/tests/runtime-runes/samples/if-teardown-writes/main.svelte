<script>
	import A from './A.svelte';
	import B from './B.svelte';

	let show_a = $state(true);
</script>

<button onclick={() => (show_a = !show_a)}>switch</button>

{#if show_a}
	<A />
{:else}
	<B />
{/if}
