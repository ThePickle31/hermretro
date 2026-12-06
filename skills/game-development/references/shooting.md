# Shooting

A shoot-'em-up's player shots and enemies that fire back.

Enemies go in collision group 2, so touching one runs the scene's `playerHit2Script` like a
[hazard](event-cookbook.md#hazard). The player's shots are projectiles in group 1 that hit only actors in group 2
(`collisionMask`); the scene's start script fires one each time A is pressed (fire the way the level scrolls):

```json
[
  {"command": "EVENT_SET_INPUT_SCRIPT", "args": {"input": ["a"], "override": true}, "children": {"true": [
    {"command": "EVENT_LAUNCH_PROJECTILE", "args": {"spriteSheetId": "<shot sprite id>", "spriteStateId": "", "actorId": "player", "x": 0, "y": 0, "directionType": "direction", "direction": "right", "speed": 3, "animSpeed": 15, "lifeTime": 0.8, "initialOffset": 0, "loopAnim": true, "destroyOnHit": true, "collisionGroup": "1", "collisionMask": ["2"]}}
  ]}}
]
```

A shot in group 1 runs the enemy's `hit1Script` (group 2 runs `hit2Script`, group 3 `hit3Script`), not its
`script`. This enemy `hit1Script` removes the enemy, counts it in variable 0 and redraws the
[HUD](event-cookbook.md#hud-text-on-the-overlay) the scene's start script has shown (script target
`{"sceneId": "<scene id>", "actorId": "<enemy id>", "scriptKey": "hit1Script"}`):

```json
[
  {"command": "EVENT_ACTOR_DEACTIVATE", "args": {"actorId": "$self$"}},
  {"command": "EVENT_INC_VALUE", "args": {"variable": "0"}},
  {"command": "EVENT_TEXT_DRAW", "args": {"text": "COINS %D2$00$ LIVES %D1$01$", "x": 1, "y": 0, "location": "overlay"}}
]
```

`EVENT_ACTOR_DEACTIVATE` stops the enemy's `updateScript` and keeps it gone until the scene is entered again; the
hit script itself runs on to its end. Hiding it with collisions off would leave its `updateScript` firing.

An enemy fires back from its `updateScript`. Its shots hit only the player, and a shot in group 3 runs the scene's
`playerHit3Script`. This one stands still in a level scrolling at 1 px a frame, so it is in view for about 2.7
seconds: its script starts about a tile before it shows, so it waits 0.3 seconds, fires as it comes in and again
1.5 seconds later, then waits until it is behind the screen and removes itself. Each shot lives 1.2 seconds, 144 px at speed 2:

```json
[
  {"command": "EVENT_WAIT", "args": {"time": {"type": "number", "value": 0.3}, "units": "time"}},
  {"command": "EVENT_LAUNCH_PROJECTILE", "args": {"spriteSheetId": "<shot sprite id>", "spriteStateId": "", "actorId": "$self$", "x": 0, "y": 0, "directionType": "target", "targetActorId": "player", "speed": 2, "animSpeed": 15, "lifeTime": 1.2, "initialOffset": 0, "loopAnim": true, "destroyOnHit": true, "collisionGroup": "3", "collisionMask": ["player"]}},
  {"command": "EVENT_WAIT", "args": {"time": {"type": "number", "value": 1.5}, "units": "time"}},
  {"command": "EVENT_LAUNCH_PROJECTILE", "args": {"spriteSheetId": "<shot sprite id>", "spriteStateId": "", "actorId": "$self$", "x": 0, "y": 0, "directionType": "target", "targetActorId": "player", "speed": 2, "animSpeed": 15, "lifeTime": 1.2, "initialOffset": 0, "loopAnim": true, "destroyOnHit": true, "collisionGroup": "3", "collisionMask": ["player"]}},
  {"command": "EVENT_WAIT", "args": {"time": {"type": "number", "value": 1.7}, "units": "time"}},
  {"command": "EVENT_ACTOR_DEACTIVATE", "args": {"actorId": "$self$"}}
]
```

The `updateScript` runs again from its top for as long as the enemy is awake, which includes the 48 px after it has
left the screen: without an end of its own an enemy keeps firing from where the player cannot see it. Give every
enemy that fires a set number of shots, the first after it has come into view and each timed to leave while the
enemy is on screen (the scroll's speed and the enemy's own movement say how long that is). After the last one, an
enemy that scrolls out waits until it has left the screen and ends with `EVENT_ACTOR_DEACTIVATE`, as above, which removes it wherever it is. One that
stays in view (at the level's end, where the scroll stops) ends with `{"command": "EVENT_STOP", "args": {}}`
instead: the script does not run again, and the enemy can still be hit.

Projectile `speed` is in pixels per frame and `lifeTime` in seconds (at most 4, in steps of 0.1). A shot travels
speed × 60 × `lifeTime` pixels of the scene (144 px above) while the screen scrolls after it: fired the way a level
scrolls at 1 px per frame, that shot gains 2 px a frame on the screen, 96 px in all. An enemy can be hit as soon as
it wakes, a little before it scrolls into view, so a shot that outlives the screen clears the level of enemies
nobody saw. Choose the `lifeTime` from the farthest forward the player can fire and the room from there to the
screen's edge: room ÷ ((speed − the scroll's px per frame) × 60) seconds, which needs a shot faster than the
scroll and an answer of 4 or less. A player that moves freely along the scroll fires from anywhere, so no one value
fits: a shot that reaches the edge from the back of the screen hits enemies before they appear when fired from the
front, and one sized for the front falls short from the back. Decide which the game wants and write it in the
brief; either way a shot travels no farther than the screen is long. Check it on a build, at the end of the level
too: there the scroll has stopped and the same shot reaches farther. A shot that hits the
player runs the hit script even during the 20 frames after a touch: where the player stays in place after a hit, use
[hit and keep playing](event-cookbook.md#hit-and-keep-playing). Which actor a shot hits, and when a second shot is
ignored: [projectile hits](gb-studio-behaviours.md#movement-and-collisions).
