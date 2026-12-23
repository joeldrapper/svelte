import { tick } from 'svelte';
import { test } from '../../test';

const wait = async () => {
	await new Promise((r) => setTimeout(r, 5));
	await tick();
};

// what was mounted elsewhere stays visible when the branch that mounted it is kept offscreen for a fork
export default test({
	skip_no_async: true,
	// (the mounted component would still be there for the second run)
	mode: ['client'],

	async test({ assert, target, window, logs }) {
		for (const button of target.querySelectorAll('button')) {
			button.click();
			await wait();
		}

		assert.equal(target.querySelector('p'), null);
		window.dispatchEvent(new window.Event('keydown'));
		assert.deepEqual(logs, ['toast']);
	}
});
