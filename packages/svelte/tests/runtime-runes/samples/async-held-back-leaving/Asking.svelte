<script>
	let { project, shared, ask } = $props();

	const shown = $derived(await ask(project?.name, shared));
</script>

<span>{shown}</span>
