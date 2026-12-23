import { tick } from 'svelte';
import { test } from '../../test';

const wait = async () => {
	await new Promise((r) => setTimeout(r, 5));
	await tick();
};

// the teardown of the pending snippet can make an `{#if}` in the revealed content falsy
export default test({
	skip_no_async: true,
	mode: ['client'],

	async test({ assert, target, logs }) {
		await wait();
		target.querySelector('button')?.click();
		await wait();
		assert.htmlEqual(target.innerHTML, '<button>finish</button> done');
		assert.deepEqual(logs, []);
	}
});
