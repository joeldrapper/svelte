import { tick } from 'svelte';
import { test } from '../../test';

// a teardown that flushes doesn't make the outer flush forget which blocks it affected
export default test({
	async test({ assert, target, logs }) {
		logs.length = 0;
		target.querySelector('button')?.click();
		await tick();
		assert.htmlEqual(target.innerHTML, '<button>remove</button>');
		assert.deepEqual(logs, []);
	}
});
