import { tick } from 'svelte';
import { test } from '../../test';

let release = () => {};
/** @type {Array<string | undefined>} */
const asked = [];

// `leave()` takes the {#if} branch away and waits for what replaces it.
// `refresh()` shares a change with it. The later update runs as if the
// held-back one had already happened, but it still re-runs `Asking`,
// which the held-back update is about to take away, with
// `project === undefined`.
export default test({
	mode: ['client'],
	props: {
		/** @param {number} n */
		slow: (n) => (n ? new Promise((done) => (release = () => done(n))) : 0),
		/** @param {string | undefined} name @param {number} shared */
		ask: async (name, shared) => {
			asked.push(name);
			return `${name} ${shared}`;
		}
	},
	async test({ assert, target, instance }) {
		await tick();
		assert.htmlEqual(target.innerHTML, '<span>Garden 0</span>');

		instance.leave();
		await tick();
		instance.refresh();
		await tick();

		assert.deepEqual(asked, ['Garden']);
		assert.htmlEqual(target.innerHTML, '<span>Garden 0</span>');

		release();
		await tick();
		await tick();
		assert.htmlEqual(target.innerHTML, '<span>1</span><p>Inbox 2</p>');
		assert.deepEqual(asked, ['Garden']);
	}
});
