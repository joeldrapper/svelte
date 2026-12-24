<script>
	class Answer {
		text = $state('before');
	}

	let query = $state('');
	let pending = new Answer();
	let resolve = () => {};

	function ask(query) {
		return query === '' ? new Answer() : new Promise((fulfil) => (resolve = fulfil));
	}

	const answer = $derived(await ask(query));
	const letters = $derived([...answer.text]);
</script>

<button onclick={() => (query = 'a')}>ask</button>
<button onclick={() => resolve(pending)}>resolve</button>
<button onclick={() => (pending.text = 'after')}>change</button>

<p>{answer.text}</p>
<p>{#each letters as letter, i (i)}{letter}{/each}</p>
