# Benchmark

Behind the `benchmark` flag (`page/app/flags.js`): out of the nav until the status answer lists it.

**Shows:** what a benchmark is set up with (`setup.js`): the prompt (`prompt-box.js`: the text, the saved prompts
to start from) and the models (`models-box.js`: the lineup's chips in the order picked, the effort every model is
asked for, the saved lineups to start from, and `model-panel.js`, the panel that adds models). Both boxes end in the
same bar (`saved-bar.js`: choose a saved one, save what the box holds by name, delete the chosen one; a change asked
by a click goes through `use-store-change.js`). `benchmark-page.js` reads the `benchmark` RPC
(`backend/benchmark/README.md`) and shows the setup, or the reason the saved prompts could not be read. The saved
prompts and lineups have one home, that read's answer in the query cache: a save or a delete puts its new list there.
Under the boxes (`run-box.js`): Run starts a batch from what the boxes hold (off without text and a model, while one
runs, or before the batches were read) and the page opens it. Run carries a request id kept by the page until a start succeeds,
so the same start asked again makes no second batch, also after a visit to a batch's results; a changed setup
(other words, models or effort; not the name the words are saved under) is a new start with a new id. Under that (`history.js`) the batches run before, newest first: each
opens its results, and two to eight ticked ones (never one that runs) are read side by side with Compare.

**The views**, chosen in `benchmark-page.js` and held in page state: the setup, one batch (`batch-view.js`), one
run (`run-view.js`), a run's game in the player (`play-view.js`) and batches side by side (`compare-view.js`). A batch shows a cartridge per model (`run-cart.js`: the game's cover from
`benchmark_cover`, asked once for a run that made a game) with its state and its time and cost, counted from its
start while it runs, and Stop until the batch has ended. Once ended it adds the verdicts, a row per number with the
best marked, and the tools every model used (`numbers.js` decides all three: only runs that finished with a game
and reported a number count, a reported zero included; what Hermes did not report is a dash). Every run of a batch
has a name no other shares (`runLabels`: the short name, and for runs whose names meet the whole model id, then the
provider's name, its own id and last the run's place, until no two are alike).

**One run** (`run-view.js`, styled by `run.css.js`): a row across the top with its cartridge, its name, provider and
state, and its numbers large (Time, Cost, Model calls, Tool calls, Mistakes, Builds; Mistakes red when not zero), what
Hermes said when it failed under that row, and under it its chat in a box that fills the height left, with a narrow
column beside it: its tokens, its tools and its mistakes by tool (`errors` of `benchmark_timeline`). While it runs the
numbers are the ones so far (`live` of `benchmark_run`, read again with the batch every two seconds; its cartridge in
the batch shows its cost so far beside its time). The chat (`live-chat.js`) is Hermes's stored transcript of the run
(`session.transcript` on `watch`, which never attaches), read every two seconds from where the last read ended,
scrolling inside its box and following the newest step while the reader is at the bottom. It is read two ways, with
Simple / Technical in its header (Simple opens). Simple (`simple-chat.js`) is the prompt as the user's message and the
turn as the Build chat draws it (`historyItems`, `deriveTurns`, `turnParts`, `Worked` and `AgentText` from its front
door): its words, its steps and the notes between them, without the steps Build hides or the model's thoughts.
Technical (`technical-chat.js`) is the same trace open with every step, also those Build hides, each followed by what
it exchanged (`exchange.js`): the tool's name, how long it took, how many characters came back, what was sent (the
arguments, or a terminal command as the command) and what came back, each clamped to its first lines until Show all.
A step is read from its model call's `tool_calls`, or from its own tool row (`args`) where Hermes's display rows keep
no model call for it; how long it took and what came back show only where the rows hold them. Between the steps are
the model's thoughts and words, and a line per model call the rows keep, with how long the model took before it, from
the rows' timestamps. Nothing there can write to the chat. Once the run has ended the chat is read once more
and stays. A run with no chat to read shows What happened (below) in its place.

**What the owner does with an ended batch.** A rating (`stars.js`): five stars under each run that ended, in the
batch and in the run; a star pressed is `benchmark_rate`, the chosen one pressed again takes the rating away.
Export (`benchmark_export`) writes the batch's `export.json` and shows it in the file manager, or copies its path
when the page runs on another computer than Hermes. Run again starts a new batch from the batch's own prompt,
models, effort and turn limit, with a request id of the page's (off while a batch runs), and opens it. In a run:
Keep (`benchmark_keep`) copies the game into the user's games, after which the button reads In your games and the
shelf is read again; Open the chat opens the run's Hermes session (the Build page's `openInFullChat`), offered once
the run is settled. These sit under the run's name, with the stars beside its state and a refused change said by the
buttons. What happened (`timeline.js`, `benchmark_timeline`, asked once per run, and shown only for a run with no
chat) lists the run's tool calls as steps in the Build page's words (`stepWords`), with how often each was called and
its mistakes. Compare (`compare-view.js`, `benchmark_compare`) is a row per provider and model
across the ticked batches (two to eight): how many of its runs finished, the mean of each number over those that
finished with a game, the lowest marked, and the mean of the ratings given. Delete (`delete-batches.js`,
`benchmark_batch_delete`), in a batch and for the ticked batches, asks once in a dialog; the batches deleted leave
the history, and a refusal is said under the button's row. A deletion accepted in any window (`{ batches, deleted }`)
closes whatever of those batches is open there: the batch, its run or game, a comparison with one of them.

**Play** (`play-view.js`), under a cartridge and in a run, only for a run whose game is `playable`. It takes the one
live player for the Benchmark page (`#shared/player/live.js`), asks `benchmark_play` and mounts the shared
`PlayerStage` on the URL answered, over the view it was opened from. The URL is asked for by Play alone, not by a
query: every answer is a new URL, so a refresh of the page's queries (Check studio connection, an update) never
restarts the game, and the shell's recovery of library players does not see it. Its game has no chat
(`source: false`). The
view closes when another surface takes the live player, and gives it back when it closes. A frame that has not
reported its game running within twenty seconds, or that loaded a page which does not say within three seconds that it is the player (a URL the gateway
no longer serves, also when the player's own Restart loads it again), is replaced by "The game did not start" with
Play, which asks for a new URL; an RPC that fails shows the stage's own notice.

**What is watched** (`watch.js`, mounted with the page, above the views, so opening a batch never unmounts it):
`benchmark_runs` (every batch's own record, no run file) on load and on each `plugin.hermretro.benchmark` event,
and `benchmark_run` for the open batch. While a batch runs the history is read every two seconds whatever is open
(that read is the one that ends a batch its driver left), and so is the open batch while it is the one running. A batch that runs when the page is
opened is opened by itself, found by its state, not by the order of the names, and decided on an answer of this
visit, never on the list kept from an earlier one. The start still unanswered is kept there too, with what it asked for. An event
with `reset` (a factory reset emptied the store) makes `benchmark-page.js` read the `benchmark` RPC again: the
store's id differs, so the page starts over from it.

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

**Uses from other pages:** `#pages/build/index.js` (the model panel's parts, model names and provider marks, the chat's turn and steps),
`#pages/games/index.js` (the cartridge).

**Tabs:** none. **Events:** the gateway's `plugin.hermretro.benchmark`. **Slots:** none.

**Tests:** `tests/page/page-benchmark.test.mjs` (the prompt and the draft), `tests/page/page-benchmark-models.test.mjs` (the models, the effort and the lineups), `tests/page/page-benchmark-update.test.mjs` (a gateway from before the models, then the new one), `tests/page/page-benchmark-run.test.mjs` (Run, Stop and a batch while it runs), `tests/page/page-benchmark-results.test.mjs` (an ended batch and one run), `tests/page/page-benchmark-live.test.mjs` (a running run: its numbers so far and its chat read live, Simple and Technical), `tests/page/page-benchmark-entry.test.mjs` (a running batch opened on entry, a start's request id kept), `tests/page/page-benchmark-owner.test.mjs` (a rating, Run again, Export, Keep, a run's chat and steps, Compare).
