<script>
	import { fork } from 'svelte';
	import Page from './Page.svelte';

	let items = $state([1]);
	let f;
</script>

<button onclick={() => (f = fork(() => (items = [])))}>fork</button>
<button onclick={() => f.discard()}>discard</button>

{#each items as item}<p>{item}</p>{:else}<Page />{/each}
