import { tick } from 'svelte';
import { test } from '../../test';

export default test({
	async test({ assert, target }) {
		const settle = async () => {
			await new Promise((f) => setTimeout(f));
			await tick();
		};

		await settle();
		const [ask, resolve, change] = target.querySelectorAll('button');
		ask.click();
		await settle();

		// changed once it has resolved, but before anything on the page has read it
		resolve.click();
		for (let i = 0; i < 2; i += 1) await Promise.resolve();
		change.click();
		await settle();

		const texts = [...target.querySelectorAll('p')].map((p) => p.textContent);
		assert.deepEqual(texts, ['after', 'after']);
	}
});
