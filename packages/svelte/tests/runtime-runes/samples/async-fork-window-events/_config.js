import { tick } from 'svelte';
import { test } from '../../test';

const wait = async () => {
	await new Promise((r) => setTimeout(r, 5));
	await tick();
};

// content that only exists in a fork doesn't react to events on the window and document
export default test({
	skip_no_async: true,

	async test({ assert, target, window, logs }) {
		const [fork, commit] = target.querySelectorAll('button');
		const press = () => {
			window.document.body.dispatchEvent(new window.Event('keydown'));
			window.dispatchEvent(new window.Event('keydown'));
			window.document.dispatchEvent(new window.Event('keyup'));
		};

		fork.click();
		await wait();
		press();
		assert.deepEqual(logs, []);

		commit.click();
		await wait();
		press();
		assert.deepEqual(logs, ['window', 'document']);
	}
});
