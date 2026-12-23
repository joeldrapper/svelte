import { flushSync, tick } from 'svelte';
import { test } from '../../test';

// As `A` is removed, its teardown writes state that `B`, which replaces it, has already read.
// `B` must be updated before the effects inside its `{#if}` run, whose condition no longer holds
export default test({
	mode: ['client', 'hydrate'],

	async test({ assert, target, logs }) {
		const [button] = target.querySelectorAll('button');

		for (const flush of [tick, flushSync]) {
			assert.htmlEqual(target.innerHTML, '<button>switch</button><p>a</p>');

			button.click();
			await flush();

			assert.htmlEqual(target.innerHTML, '<button>switch</button><p>b</p>');
			assert.deepEqual(logs, []);

			button.click();
			await tick();
		}
	}
});
