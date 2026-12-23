<script>
	import { flushSync } from 'svelte';

	let show = $state(true);
	let before = $state({ ok: true });
	let after = $state({ ok: true });

	function clear() {
		return () => {
			before = null;
			flushSync();
			after = null;
		};
	}
</script>

<button onclick={() => (show = false)}>remove</button>

{#if before}<p {@attach () => console.log(show, before.ok)}>before</p>{/if}
{#if after}<p {@attach () => console.log(show, after.ok)}>after</p>{/if}
{#if show}<i {@attach clear}></i>{/if}
