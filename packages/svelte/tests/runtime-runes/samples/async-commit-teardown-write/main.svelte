<script>
	import Bar from './Bar.svelte';
	import Page from './Page.svelte';

	let page = $state('a');
</script>

<button onclick={() => (page = 'b')}>switch</button>
<Bar {page} />
{#if page === 'a'}
	<Page />
{:else}
	<p>{await 'other'}</p>
{/if}
