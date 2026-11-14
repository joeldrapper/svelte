<script>
	import Asking from './Asking.svelte';
	import Slow from './Slow.svelte';

	let { slow, ask } = $props();

	let project = $state({ name: 'Garden' });
	let shared = $state(0);
	let asked = $state(0);

	export function leave() {
		project = undefined;
		shared++;
		asked++;
	}

	export function refresh() {
		shared++;
	}
</script>

{#if project}
	<Asking {project} {shared} {ask} />
{:else}
	<Slow {asked} {slow} />
	<p>Inbox {shared}</p>
{/if}
