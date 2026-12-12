# Benchmark

Behind the `benchmark` flag (`page/app/flags.js`): out of the nav until the status answer lists it.

**Shows:** the setup over the `platformer` background (`jsx(Background, { id: 'platformer' })`, `page/backgrounds/`),
with its own padding and no footer (`pad: 'flush'`). Under the title, centred, one glass box at most 780px wide with
what a benchmark is set up with (`setup/setup.js`): the prompt (`setup/prompt-box.js`: the saved prompts' menu, then the text) and
a row with the models' pill (`setup/models-box.js`), the effort's pill (`setup/effort-menu.js`) and Run. The models' pill shows the
lineup's provider marks and how many models it holds (Add models when none), and opens the lineup in a dialog: the
saved lineups' menu and Done, the chips in the order picked, and `setup/model-panel.js`, the panel that adds models. Both
saved menus are `setup/saved-menu.js`: a button named for the chosen one (Unsaved prompt, Unsaved lineup) that opens the
saved ones to choose from, then Save changes (with one chosen), Save as new (which asks for a name in the menu) and
Delete; a change asked by a click goes through `use-store-change.js`, and a save or a delete the store refused is
said in the menu that asked, under its actions (only the saved ones scroll), which stays open (a name being typed stays too) and forgets the refusal when it closes; an answer that comes after the menu was closed moves no focus and says nothing. The
effort's menu lists the Build page's efforts. A menu (`setup/pop.js`) closes on Escape, a press outside it or focus leaving
it, the arrow keys move through it, and a choice or Escape puts focus back on its button; it is never wider than the
page, and a long name wraps in it. A draft that could not be saved and a Run that was refused are each a line under
the box.
`benchmark-page.js` reads the `benchmark`
RPC (`backend/benchmark/README.md`) and shows the setup, or the reason the saved prompts could not be read. The saved
prompts and lineups have one home, that read's answer in the query cache: a save or a delete puts its new list there.
Run (`setup/run-box.js`) starts a batch from what the box holds (off without text and a model, while one runs, or before
the batches were read) and the page opens it. Run carries a request id kept by the page until a start succeeds,
so the same start asked again makes no second batch, also after a visit to a batch's results; a changed setup
(other words, models or effort; not the name the words are saved under) is a new start with a new id.

The batches run before stand on the level's floor (`batches/batch-shelf.js`, marked `data-at-flat` so the level keeps its
ground flat under them), newest first: each a stack of its runs' cartridges (five at most) over its title and its
state (`batches/batch-state.js`: Running, Stopped, else how many of its runs finished), which opens its results. As many
stand there as the page is wide (`stacksThatFit`, six at most; the shelf is only as wide as they are, so the level is flat only under them), and after them a tile with how many batches there are
opens All batches (`batches/all-batches.js`): every batch as a row (`batches/batch-row.js`: title, date, cartridges, state) that
opens its results. Select there gives each row a tick box, with Delete and Compare (two to eight, never one that
runs) and Done; a batch opened from that list goes back to it. A cartridge (`batches/strip-cart.js`) shows
its run's cover (`benchmark_cover`, under the key the batch's cartridges use, so they read it from there), kept once read,
for a run that started and has ended, while its stack or row is on screen; a run without one is a ghost. A batch's own cartridge shows a
cover only for a run that made a game.

**The views**, chosen in `benchmark-page.js` and held in page state: the setup, All batches, one batch (`batches/batch-view.js`), one
run (`run/run-view.js`), a run's game in the player (`play-view.js`) and batches side by side (`batches/compare-view.js`). A batch (`batches/batch-view.js`) has its title, date and state over its prompt
(clamped to three lines) and its totals: how many runs finished, the effort, and the time and cost over the runs that started (a dash while one of them has not reported its number).
Under them the board (`batches/board.js`): a row per run with its cartridge (`run-cart.js`: the game's cover from
`benchmark_cover`, for a run that made a game, kept once read), its name, state and provider, each number over a bar (the
best of a column in the accent), the owner's stars and Play; the whole row opens the run, and a run that made no game
shows what Hermes said, when it said something, in place of the stars and Play. While the batch runs the rows keep the lineup's order and show each
run's numbers so far (`soFar`: its time counted from its start, the rest from `live`), and Stop stays until the batch
has ended. Once ended it adds the verdicts as tiles over the board and ranks the runs that finished with a game
(`boardOrder`: those first and the only ones ranked, then those that made a game, then the rest, a number Hermes did not
report last), by Time at first, by the column clicked, turned round by a second click (the order and the kinds opened are kept for the open batch through a visit to its run or game); and under it the tool calls
(`batches/tool-table.js`): a column per run, a row per kind of work (`batches/tool-kinds.js`, "Other" for a tool no kind names), each
opening to its tools. `numbers.js` decides the verdicts, the best and the order: only runs that finished with a game
and reported a number count, a reported zero included; what Hermes did not report is a dash. Every run of a batch
has a name no other shares (`runLabels`: the short name, and for runs whose names meet the whole model id, then the
provider's name, its own id and last the run's place, until no two are alike).

**One run** (`run/run-view.js`, styled by `run/run.css.js`): a row across the top with its cartridge, its name, provider and
state, and its numbers large (Time, Cost, Model calls, Tool calls, Mistakes, Builds; Mistakes red when not zero; and
Made with, the game's kind as the Games page names it, once a result names one; they wrap when the row has no room), what
Hermes said when it failed under that row, and under it its chat in a box that fills the height left of the pane (never
under 160 px), with a narrow column beside it (under it in a pane narrower than 640 px): its tokens, its tools and its mistakes by tool (`errors` of `benchmark_timeline`). While it runs the
numbers are the ones so far (`live` of `benchmark_run`, read again with the batch every two seconds; its row in
the batch shows its numbers so far). The chat (`run/live-chat.js`) is Hermes's stored transcript of the run
(`session.transcript` on `watch`, which never attaches), read every two seconds from where the last read ended,
scrolling inside its box and following the newest step while the reader is at the bottom. It is read two ways, with
Simple / Technical in its header (Simple opens; one Tab stop, arrows switch). Simple (`run/simple-chat.js`) is the prompt as the user's message and the
turn as the Build chat draws it (`historyItems`, `deriveTurns`, `turnParts`, `Worked` and `AgentText` from its front
door): its words, its steps and the notes between them, without the steps Build hides or the model's thoughts.
Technical (`run/technical-chat.js`) is the same trace open with every step, also those Build hides, each followed by what
it exchanged (`run/exchange.js`): the tool's name, how long it took, how many characters came back, what was sent (the
arguments, or a terminal command as the command) and what came back, each clamped to its first lines until Show all.
Each step is the Build chat's own (`historyItems`, asked to keep each step's exchange: it matches a result to its call
where the rows say which call it answers, a call id used twice and a wrapped call's members of different names
included; a result it cannot place is a step of its own), with what it sent (`sent`: its model call's `tool_calls`, or its own tool row's
`args` where Hermes's display rows keep no model call for it) and what came back (`returned`), drawn in Build's trace
rows (`TraceRow`, `Said`); how long it took and what came back show only where the rows hold them. A terminal call
whose only argument is its command shows as the command. Between the steps are the model's thoughts and words.
Once the run has ended, Technical is drawn from its stored turn where there is one with messages (`run/stored-chat.js`,
`benchmark_transcript`, every answer read in turn from `from` 0 until `next` is null, once per run): the turn's raw
messages, so every step has what it sent and what came back, and how long it took is its call's own `seconds` (else
the time between its messages); each model call is a line, "Model call N", with how long the model thought before it
where the messages say (the time since the message just before it, none when that message has no time). A call is
named as the backend names it (`call`: `<n>:<id>`, from `historyItems`), so an id used twice keeps each call's own
time, parts cut and Show all. A part the backend cut shows its whole length, and its Show all asks for that call whole; arguments the backend
cut offer Show all however little of them is drawn (for a wrapped call, the members `cut` names by their place, a step's `member`).
Words or thoughts over 20,000 characters show their first 20,000 and `…`. A stored turn Hermes compacted says Partial
in the chat's header. Technical is drawn afresh when its source changes (the chat's rows, then the stored turn), so
nothing opened in one stays open over the other's cut parts. A run without a stored turn, or whose read fails, keeps
the chat's rows in Technical; Simple always reads the chat's rows (Build's own reading of them, with the prompt's time
its turn starts from), so a run whose chat was deleted shows its prompt alone in Simple and its stored turn in
Technical. Nothing there can write to the chat. Once the run has ended the chat is read once more and stays. A run
with no chat to read, or whose chat Hermes refuses for good (deleted) with nothing read and no stored turn, shows What
happened (below) in its place.

**What the owner does with an ended batch.** A rating (`stars.js`): five stars on the row of each run that ended in the
batch, but for a run that made no game and has what Hermes said, which shows that there in place of the stars and Play,
and in the run; a star pressed is `benchmark_rate`, the chosen one pressed again takes the rating away.
Export (`benchmark_export`) writes the batch's `export.json` and shows it in the file manager, or copies its path
when the page runs on another computer than Hermes. Run again starts a new batch from the batch's own prompt,
models, effort and turn limit, with a request id of the page's (off while a batch runs), and opens it. In a run:
Keep (`benchmark_keep`) copies the game into the user's games, after which the button reads In your games and the
shelf is read again; Open the chat opens the run's Hermes session (the Build page's `openInFullChat`), offered once
the run is settled. These sit under the run's name, with the stars beside its state and a refused change said by the
buttons. What happened (`run/timeline.js`, `benchmark_timeline`, asked once per run, and shown only for a run with no
chat) lists the run's tool calls as steps in the Build page's words (`stepWords`), with how often each was called and
its mistakes. Compare (`batches/compare-view.js`, `benchmark_compare`) lists the ticked batches (two to eight), each with
the kind it made its games in (GBDK or GB Studio, as the Games page names them), and is a row per provider, model and kind across them: how many of
its runs finished, the mean of each number over those that finished with a game, the lowest among that kind's rows
marked, and the mean of the ratings given. Delete (`batches/delete-batches.js`,
`benchmark_batch_delete`), in a batch and for the ticked batches, asks once in a dialog; the batches deleted leave
the list, and a refusal is said under the button's row. A deletion accepted in any window (`{ batches, deleted }`)
closes whatever of those batches is open there: the batch, its run or game, a comparison with one of them.

**Play** (`play-view.js`), on a run's row in the batch and in a run, only for a run whose game is `playable`. It takes the one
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

**The models to pick from** (`setup/catalog.js`): Hermes's `model.options`, read through the same bound backend and kept
under its key (not the Build page's reading, which follows the studio's route at each read), with the Build page's `catalogRead` (asked
again, twice when the second answer leaves out models, a provider's models kept until then, on the first read those saved for its gateway; a row it marks `partial` rules no model out, like one that
reports more models than it lists, even none). The panel is the Build page's own rail, search,
starred models and list (from its front door), each row a tick box (rows not picked go off at 24 models); the
unnamed endpoint (`custom`) is not offered, and Connect another provider only where the app is on the studio
profile itself (elsewhere the app's settings are another profile's).
A chosen model the catalog no longer lists is marked on its chip and on the pill, and stays until removed; while the catalog is
loading or failed nothing is marked.

A typed name always saves a new prompt or lineup, and Save changes the chosen one; the
chosen lineup is the one the models equal, worked out from the lineups as they now are, until the owner chooses,
saves, deletes or edits the models here: then it is that lineup (or none) until another window's models come in, when the
page reads the store again for the lineups that window saved; until that read answers no lineup is chosen and the
saved menu is off.

**The draft** (`setup/draft.js`), one per store as one connection answers it: the chosen prompt, the text, the models and
the effort. It is kept in the module, so the page is as it was left after a visit to another page, and saved with
`benchmark_setup_save` 600 ms after the last change and when the page is left, one request at a time. A save names
only the groups edited (the prompt with its text; the models; the effort), and a group counts as saved only when
the answered setup holds it. A read, or a save's
answer, refreshes the groups with no edit waiting (another window's save shows up), unless the read was asked for
before the draft's own last save ended. Nothing is saved before the first read. A save that got no answer leaves
what the store holds unknown, so its groups are sent again when the store next answers a read; one the backend could
not make says why under the box. A save answered `STORE_CHANGED` or `FLAG_OFF` is the last one sent until that
store is read again: the page reads again, and another store has its own draft and setup.

**Uses from other pages:** `#pages/build/index.js` (the model panel's parts, model names and provider marks, the efforts, a menu's arrow keys, the chat's turn and steps),
`#pages/games/index.js` (the cartridge).

**Tabs:** none. **Events:** the gateway's `plugin.hermretro.benchmark`. **Slots:** none.

**Tests:** `tests/page/page-benchmark.test.mjs` (the prompt and the draft), `tests/page/page-benchmark-models.test.mjs` (the models' pill and dialog, the effort and the lineups), `tests/page/page-benchmark-catalog.test.mjs` (the catalog asked again, the models kept until then, a provider that lists only some or none of its models), `tests/page/page-benchmark-catalog-saved.test.mjs` (the first read keeps the models saved for its gateway), `tests/page/benchmark-target.test.mjs` (the gateway a target names), `tests/page/page-benchmark-run.test.mjs` (Run, Stop and a batch while it runs), `tests/page/page-benchmark-results.test.mjs` (an ended batch: its totals, verdicts, board and tool calls; and one run), `tests/page/benchmark-tool-kinds.test.mjs` (the kinds of work every tool falls under), `tests/page/benchmark-numbers.test.mjs` (a batch's totals), `tests/page/page-benchmark-history.test.mjs` (the batches run before: the stacks on the floor, their covers, how many fit, All batches and Select), `tests/page/benchmark-shelf.test.mjs` (how many stacks fit a width, and the shelf's, the rows' and the menus' widths), `tests/page/benchmark-run-facts.test.mjs` (a run's numbers wrap when the row has no room), `tests/page/page-benchmark-live.test.mjs` (a running run: its numbers so far and its chat read live, Simple and Technical), `tests/page/page-benchmark-technical.test.mjs` (Technical's steps matched to their results, the reading's keys), `tests/page/page-benchmark-stored.test.mjs` (an ended run's Technical from its stored turn, read in answers: model calls, seconds, an id used twice, Show all asking for a call whole, a partial turn, the chat's rows when it cannot be read, a deleted chat), `tests/page/page-benchmark-stored-switch.test.mjs` (a run that ends while a result is open: the stored turn offers Show all again), `tests/page/page-benchmark-gone.test.mjs` (a run that ends while a read of its deleted chat is still out), `tests/page/page-benchmark-entry.test.mjs` (a running batch opened on entry, a start's request id kept), `tests/page/page-benchmark-owner.test.mjs` (a rating, Run again, Export, Keep, a run's chat and steps, Compare and Delete from All batches), `tests/page/page-benchmark-compare.test.mjs` (Compare with batches of both kinds).
