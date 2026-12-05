# Benchmark

Behind the `benchmark` flag (`page/app/flags.js`): out of the nav until the status answer lists it.

**Shows:** what a benchmark is set up with (`setup.js`): the prompt (`prompt-box.js`: the text, the saved prompts
to start from) and the models (`models-box.js`: the lineup's chips in the order picked, the effort every model is
asked for, the saved lineups to start from, and `model-panel.js`, the panel that adds models). Both boxes end in the
same bar (`saved-bar.js`: choose a saved one, save what the box holds by name, delete the chosen one; a change asked
by a click goes through `use-store-change.js`). `benchmark-page.js` reads the `benchmark` RPC
(`backend/benchmark/README.md`) and shows the setup, or the reason the saved prompts could not be read. The saved
prompts and lineups have one home, that read's answer in the query cache: a save or a delete puts its new list there.
Under the boxes (`run-box.js`): Run starts a batch from what the boxes hold (off without text and a model, or while
one runs), Stop ends the running one, and the newest batch's models are listed with where each one is. The list is
`benchmark_runs`, read again every two seconds while a batch runs and on each `plugin.hermretro.benchmark` event (a
batch another window started). Stop stays available until the run has ended. Run carries a request id kept until a start
succeeds, so a start asked again makes no second batch.

**Which backend** (`target.js`): the hermretro profile only (the RPCs answer `NOT_STUDIO` elsewhere). The read is
keyed by its connection, and every request that follows it goes to that same one or is not sent, so a draft never
travels to another Hermes when the app changes connection or profile.

**The models to pick from** (`catalog.js`): Hermes's `model.options`, read through the same bound backend and kept
under its key (not the Build page's reading, which is per profile). The panel is the Build page's own rail, search,
starred models and list (from its front door), each row a tick box (rows not picked go off at 24 models); the
unnamed endpoint (`custom`) is not offered, and Connect another provider only where the app is on the studio
profile itself (elsewhere the app's settings are another profile's).
A chosen model the catalog no longer lists is marked on its chip and stays until removed; while the catalog is
loading or failed nothing is marked.

A gateway from before the models (still running through an update) answers a setup without them: the page then
shows the prompt alone. A typed name always saves a new prompt or lineup, and Save changes the chosen one; the
chosen lineup is the one the models equal, worked out from the lineups as they now are, until the owner chooses,
saves, deletes or edits the models here: then it is that lineup (or none) until another window's models come in, when the
page reads the store again for the lineups that window saved; until that read answers no lineup is chosen and the
saved bar is off.

**The draft** (`draft.js`), one per store as one connection answers it: the chosen prompt, the text, the models and
the effort. It is kept in the module, so the page is as it was left after a visit to another page, and saved with
`benchmark_setup_save` 600 ms after the last change and when the page is left, one request at a time. A save names
only the groups edited (the prompt with its text; the models; the effort), and a group counts as saved only when
the answered setup holds it, so a gateway from before the models never seems to have kept them. A read, or a save's
answer, refreshes the groups with no edit waiting (another window's save shows up), unless the read was asked for
before the draft's own last save ended. Nothing is saved before the first read. A save that got no answer leaves
what the store holds unknown, so its groups are sent again when the store next answers a read; one the backend could
not make says why under the box. A save answered `STORE_CHANGED` or `FLAG_OFF` is the last one sent until that
store is read again: the page reads again, and another store has its own draft and setup.

**Uses from other pages:** `#pages/build/index.js` (the model panel's parts and model names).

**Tabs:** none. **Events:** the gateway's `plugin.hermretro.benchmark`. **Slots:** none.

**Tests:** `tests/page/page-benchmark.test.mjs` (the prompt and the draft), `tests/page/page-benchmark-models.test.mjs` (the models, the effort and the lineups), `tests/page/page-benchmark-update.test.mjs` (a gateway from before the models, then the new one), `tests/page/page-benchmark-run.test.mjs` (Run, Stop and the list).
