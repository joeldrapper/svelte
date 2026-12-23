<script>
	import { untrack } from 'svelte';
	import { bar } from './store.svelte.js';

	$effect(() => {
		const mine = { label: 'mine' };
		untrack(() => (bar.back = mine));
		return () => {
			bar.back = null;
		};
	});
</script>

<p>page</p>
