---
'svelte': patch
---

fix: don't call `<svelte:window>`, `<svelte:document>` and `<svelte:body>` handlers of content that only exists in a fork
