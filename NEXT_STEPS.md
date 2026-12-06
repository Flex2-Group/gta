# Pattz / GTA: Pattaya: what's left to build

Done (commit 5d58998):
- seamless curved terrain borders;
- 3D grass blades;
- live draggable big map (M), with click-to-waypoint, pin, full screen and legend filters;
- minimap controls (zoom +/-, N-up, clear waypoint, MAP);
- an XP bar placeholder under the minimap (`#xp`, `#lvl`; not wired up yet).

Still to do, in order:
1. **Branding:** apply `brand/GTA_Pattaya_Logo_Primary.png` and `brand/GTA_Pattaya_Brand_Book.pdf` (text is in `brand/brand_book_text.txt`).
   - Palette: Midnight Ink #070812, Night Navy #0B1D35, plus neon pink, cyan and sunset amber (see the PDF).
   - Tagline: "THE CITY NEVER CLOCKS OUT."
   - Restyle the title screen, menus, HUD and map with it.
   - Show the fan-project notice on the title screen.
2. **XP and levelling:** award XP for jobs, fights, races and quests. Levels unlock clothes, weapons, cars, properties and bonuses.
3. **Side quests:** many NPC quest givers, gangs/mobs, races, chases, minigames and prizes. Push givers into the `MAPX` array ({x,y,c,ic,label,cat:'jobs',go}) so they show on both maps.
4. **Shops:** clothing shops with outfit sets the player can buy and wear (Rocketbox avatars plus tints), and illicit gun shops.
5. **Controls:** a punch animation for the real-character player (bone rotations, as in `realPose`), and a first-person driving camera toggle (e.g. the V key).
6. **Vehicles:** realistic vehicle skins (PBR paint, glass, chrome, tyres).
7. **Music:** the last tracks (Paradise Found, Lotus, Tea Roots) need transcoding to m4a into `music/`, then regenerating `tracks.json`.

To run locally: `python3 -m http.server 8765` in this folder, then open http://127.0.0.1:8765/
