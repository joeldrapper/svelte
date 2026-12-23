import { tick } from 'svelte';
import { test } from '../../test';

// a condition that only fails until an effect of the same batch has run doesn't fail the block
export default test({
	async test({ assert, target, logs }) {
		logs.length = 0;
		target.querySelector('button')?.click();
		await tick();
		assert.htmlEqual(target.innerHTML, '<button>remove</button><b>ok</b>');
		assert.deepEqual(logs, [false, true]);
	}
});
