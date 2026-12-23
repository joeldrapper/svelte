<script>
	import { fork } from 'svelte';
	import Page from './Page.svelte';

	let show = $state(false);
	let f;
</script>

<button onclick={() => (f = fork(() => (show = true)))}>fork</button>
<button onclick={() => f.commit()}>commit</button>
{#if show}
	<Page />
{/if}
