import { tick } from 'svelte';
import { test } from '../../test';

// a fork that can't be created doesn't stay around: the caller has no way to discard it
export default test({
	skip_no_async: true,

	async test({ assert, target, logs }) {
		const [fork, increment] = target.querySelectorAll('button');

		fork.click();
		await tick();
		assert.deepEqual(logs, ['bad 0', 'nope']);

		increment.click();
		await tick();
		await tick();
		assert.deepEqual(logs, ['bad 0', 'nope']);
		assert.equal(target.querySelector('p')?.textContent, '1');
	}
});
