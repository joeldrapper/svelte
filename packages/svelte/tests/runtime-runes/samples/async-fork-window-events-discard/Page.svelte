<script>
	const none = null;
</script>

<svelte:window onkeydown={() => console.log('window')} />
<svelte:body onkeydown={none} />
<svelte:document onkeyup={() => console.log('document')} />

<p>page</p>
