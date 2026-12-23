<script>
	let show = $state(true);
	let item = $state({ ok: true });

	function clear() {
		return () => {
			item = null;
		};
	}

	$effect(() => {
		if (!show) item = { ok: true };
	});
</script>

<button onclick={() => (show = false)}>remove</button>

<svelte:boundary>
	{#if item.ok}<b {@attach () => console.log(show, item.ok)}>ok</b>{/if}
	{#snippet failed()}failed{/snippet}
</svelte:boundary>

{#if show}<i {@attach clear}></i>{/if}
