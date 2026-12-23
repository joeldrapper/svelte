import { tick } from 'svelte';
import { test } from '../../test';

const wait = async () => {
	await new Promise((r) => setTimeout(r, 5));
	await tick();
};

export default test({
	async test({ assert, target }) {
		await wait();
		const [change] = target.querySelectorAll('button');
		assert.equal(target.querySelector('b')?.title, 'mine a');
		change.click();
		await wait();
		assert.equal(target.querySelector('b'), null);
		assert.equal(target.querySelector('p')?.textContent, 'other');
	}
});
