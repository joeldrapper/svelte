import { tick } from 'svelte';
import { test } from '../../test';

// events that are dispatched while new content is created or inserted reach the handlers in it
export default test({
	async test({ assert, target, logs }) {
		target.querySelector('button')?.click();
		await tick();
		assert.deepEqual(logs, ['registered', 'registered', 'registered', 'ready']);
	}
});
