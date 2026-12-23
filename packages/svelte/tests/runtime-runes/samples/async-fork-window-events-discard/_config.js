import { tick } from 'svelte';
import { test } from '../../test';

const wait = async () => {
	await new Promise((r) => setTimeout(r, 5));
	await tick();
};

// content that a discarded fork leaves offscreen doesn't react to events either
export default test({
	skip_no_async: true,

	async test({ assert, target, window, logs }) {
		for (const button of target.querySelectorAll('button')) {
			button.click();
			await wait();
			window.dispatchEvent(new window.Event('keydown'));
			window.document.dispatchEvent(new window.Event('keyup'));
		}

		assert.deepEqual(logs, []);
	}
});
