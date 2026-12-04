# Benchmark

Behind the `benchmark` flag (`page/app/flags.js`): out of the nav until the status answer lists it.

**Shows:** the prompt to benchmark (`prompt-box.js`): the text, the saved prompts to start from, and saving the text
as one of them or deleting the chosen one. `benchmark-page.js` reads the `benchmark` RPC
(`backend/benchmark/README.md`) and shows the box, or the reason the saved prompts could not be read. The saved
prompts have one home, that read's answer in the query cache: a save or a delete puts its new list there.

**Which backend** (`target.js`): the hermretro profile only (the RPCs answer `NOT_STUDIO` elsewhere). The read is
keyed by its connection, and every request that follows it goes to that same one or is not sent, so a draft never
travels to another Hermes when the app changes connection or profile.

**The draft** (`draft.js`), one per store as one connection answers it: the chosen prompt and the text in the box. It is kept in the module, so
the box is as it was left after a visit to another page, and saved with `benchmark_setup_save` 600 ms after the last
change and when the page is left, one request at a time, each with the newest draft. Nothing is saved before the
first read. A save that got no answer leaves what the store holds unknown, so the newest draft is sent again when its
store next answers a read; one the backend could not
make says why under the box. A save answered `STORE_CHANGED` or `FLAG_OFF` is the last one sent until that store
is read again: the page reads again, and another store has its own draft and box.

**Tabs:** none. **Events:** none. **Slots:** none.

**Tests:** `tests/page/page-benchmark.test.mjs`.
