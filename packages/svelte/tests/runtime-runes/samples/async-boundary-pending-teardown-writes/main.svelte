<script>
	let item = $state({ ok: true });
	let finish;
	const ready = new Promise((r) => (finish = r));

	function clear() {
		return () => {
			item = null;
		};
	}
</script>

<button onclick={() => finish('done')}>finish</button>

<svelte:boundary>
	{#snippet pending()}<i {@attach clear}>waiting</i>{/snippet}
	{#if item}<b {@attach () => console.log(item.ok)}>ok</b>{/if}
	{await ready}
</svelte:boundary>
