<script>
	import Dispatcher from './Dispatcher.svelte';
	import Listener from './Listener.svelte';
	import Page from './Page.svelte';

	let show = $state(false);

	if (!customElements.get('x-ready')) {
		customElements.define(
			'x-ready',
			class extends HTMLElement {
				connectedCallback() {
					window.dispatchEvent(new Event('ready'));
				}
			}
		);
	}
</script>

<button onclick={() => (show = true)}>show</button>
{#if show}<Page />{/if}
{#if show}<Listener />{/if}
{#if show}<Dispatcher />{/if}
{#each show ? [0, 1] : [] as i}{#if i === 0}<Listener />{:else}<Dispatcher />{/if}{/each}
