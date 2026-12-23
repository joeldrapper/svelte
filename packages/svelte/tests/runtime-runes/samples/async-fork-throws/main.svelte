<script>
	import { fork } from 'svelte';

	let bad = $state(false);
	let count = $state(0);

	const value = $derived.by(() => {
		if (bad) {
			console.log(`bad ${count}`);
			throw new Error('nope');
		}

		return count;
	});

	function preload() {
		try {
			fork(() => (bad = true));
		} catch (e) {
			console.log(e.message.split('\n')[0]);
		}
	}
</script>

<button onclick={preload}>fork</button>
<button onclick={() => count++}>{count}</button>

{#if value >= 0}
	<p>{value}</p>
{/if}
