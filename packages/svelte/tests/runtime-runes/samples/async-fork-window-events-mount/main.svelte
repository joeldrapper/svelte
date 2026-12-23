<script>
	import { fork } from 'svelte';
	import Page from './Page.svelte';

	let a = $state(false);
	let b = $state(true);
</script>

<button onclick={() => fork(() => (a = true))}>fork</button>
<button onclick={() => (b = false)}>hide</button>
{#if a || b}<Page />{/if}
