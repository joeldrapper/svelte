<script>
	import { registry } from './registry.svelte.js';

	$effect(() => {
		registry.current = { name: 'a' };

		return () => {
			registry.current = null;
		};
	});
</script>

<p>a</p>
