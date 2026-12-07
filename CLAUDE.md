# GTA: Pattaya (Pattz): dev guide

Browser game built with three.js r160. **Edit `src/`, never `index.html` directly.** `index.html` is generated and committed, because GitHub Pages serves it.

## Workflow
1. Find the code: `grep -n "functionName" src/js/*.js`. Lines are long and minified, so use `grep -o ".\{0,80\}term.\{0,80\}"` or Read with offset/limit. Don't dump whole files.
2. Edit with the Edit tool on the `src/` file.
3. Run `python3 tools/check.py`. It builds `index.html` and syntax-checks the JS with macOS JavaScriptCore, reporting the file and line. No browser needed.
4. Use the browser only when behaviour has to be seen running:
   - start the servers with the launch configs "game" (port 8765) and "upload" (port 8766);
   - paste `tools/smoke.js`, which makes one call and returns errors and state;
   - screenshots via `tools/cap.js` only for visual changes, at most 1–2 per task.
5. Commit locally. **Don't push** until the user asks.

## Token rules
- No plans or decks. Build directly and keep replies short.
- Don't re-read files you just edited. Don't take screenshots to "confirm" non-visual changes.
- Prefer one targeted grep over broad exploration. Batch independent edits.
- Write new features as a new numbered file in `src/js/`, e.g. `33-feature.js`, placed before the loop file (now `36-loop.js`); rename the loop file to the next number if needed. Hooks into existing code should be small Edit calls.

## Layout
- `src/index.tpl.html`: page markup (title screen, HUD, menus, map panel). `/*@CSS*/` and `//@JS` are build placeholders.
- `src/style.css`: all CSS. Brand variables live in `:root` (`--ink --navy --mag --cyan --amber --ivory --hd`).
- `src/js/NN-*.js`: one ES module, concatenated in filename order, so all top-level names are shared. **Names must be unique across files**: grep before adding a top-level `const`/`let`/`function`. Some short names are already taken, e.g. `Q`, `SPOTS`, `WHEEL`, `M`, `P`, `K`.

| File | Contents |
|---|---|
| 00 | imports, constants, `hash`/`rnd`/`clamp` helpers |
| 01–02 | world map tiles (`map`, `MW`/`MH`, `T`=32), roads (`rasters`, `edges`), terrain height `hAt` |
| 03 | renderer, scene, post-processing, env map, graphics levels |
| 04 | ground mesh and terrain shader (`kindField`, `patchGround`, `gMat`) |
| 05–09 | water, buildings, props, trees, palms, grass (`grassTick`), signs |
| 10 | vehicle models (`VM` materials, `paint`, `vehGeo`, `buildVeh`), people, Rocketbox (`RB`, `makeReal`, `realAnim`, `realPose`, `RBX` lazy outfits) |
| 11 | game state `P` (player), `VT` (vehicle types), `save()` and loading from save |
| 12–14 | input (keydown handler), audio `tone`, `toast`, `msg`, `addMoney` |
| 15–22 | vehicle physics, peds, `attack`, missions/markers (`M`, `updateMission`), spawning, `step()` |
| 23–25 | 3D sync (`sync`), sky/camera (`updateCam`), HUD (`hud`), minimap and big map (`MM`, `WP`, `BM`, `MAPX`, `drawBig`) |
| 26–30 | nightlife interiors, radio (`RTRK`), 7-Twelve, casino/clubs, police, massage, muay thai, weapons (`WPN`), shops |
| 31 | XP/levels (`gainXP`), quests (`SQ`, `GSPOT`, `makeQuest`), gangs, minigames, clothes (`OUTFITS`, `ACCS`), black market, first-person driving (`fpvCam`) |
| 32 | procedural cars (`cgBuild`, styles `CG_ST`, wheels `cgWheelGeo`, interiors `cgInt`) + hero GLB `cars/ferrari.glb` (`CG_GLB`); used by `buildVeh` for car/police/pickup/super |
| 34 | camera zoom `CAMZ` + arrow-key turn `camKeys`, saved extras `V23`, Rocketbox texture painting (`rbVariant`, outfits `FO`, tones `TONE`, `bald`/`flat`/`sl` spec flags), `personReal`/`pedReal`, `rPose`, street girls (`GLINE`, `freeMenu2`, ladyboys), sex appeal (`APPEAL`), fitting room (`fitMenu`), properties (`PROPS`) |
| 35 | GentsClubs venues (`gcPlace`, `buildGC`, `gcEnter`, BlackJack Jerky pouch + wall logos `bjjPanel`), building-front detail (`bx2`), shop sign atlas, SDBR HQ tower + office (Bert/Glenn/Alan, `GLENN_L`, `addCigar`, `addTie`, `chubby`), tuk-tuks (`tukBuild`), sidecar vendors (`VEND`) |
| 36 | main loop, `frameRender`, `window.__pattz` debug exports |

## Assets and rules
- `chars/`: Rocketbox GLBs (MIT) and animation JSONs.
- `tex/`: Poly Haven and ambientCG textures (CC0), plus the logo.
- `music/`: Kevin MacLeod tracks (CC BY) listed in `tracks.json`.
- `brand/`: the brand book.
- Names stay fictional, except the real bars (The Stables, Caesar's Bar, BB Bar) and Niels Colov (radio). Keep content non-explicit. No Rockstar assets.
