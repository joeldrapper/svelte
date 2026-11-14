<script>
	let { asked, slow } = $props();

	const value = $derived(await slow(asked));
</script>

<span>{value}</span>
