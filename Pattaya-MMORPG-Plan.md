# Project PATTZ — Design & Technical Plan
### A cloud-hosted, open-world online RPG set in a geographically faithful Pattaya, Thailand

*Working title: "Pattz". Draft 1 — 2026-12-05.*

---

## 0. Read this first: three positions this plan takes

1. **"In the style of GTA 6" means the genre, not the IP.** Third-person open world, cinematic missions, driving, a satirical tone. Nothing from Rockstar's games is reused: no names, characters, UI, logos, radio stations, map look or mission scripts. Every system here is original.
2. **Real geography: yes, fully. Real businesses: only with a licence.** Street layout, coastline, terrain, islands, neighbourhoods and public place names are facts, and you can reproduce them freely (with attribution where the data licence requires it). A *named* private business (its name, logo, signage, interior) is a different matter. Using it without permission exposes you to trademark, passing-off and false-endorsement claims everywhere. In Thailand it also exposes you to **criminal defamation**, because a crime game will inevitably put venues next to drugs, violence or vice. So the brief's requirement that "every shop, bar and restaurant is a real establishment" can't be met at launch without thousands of signed agreements. Section 3.5 replaces it with a **three-tier venue model**: licensed real venues, public landmarks, and clearly marked substitutes. The world stays accurate down to the plot, and the business on each plot is either real and licensed or visibly fictional.
3. **"MMORPG" here means a persistent shared world on sharded servers, not one seamless 10,000-player server.** That's how every successful game in this genre works (GTA Online, Red Dead Online, FiveM roleplay servers). A seamless single-world MMO with GTA-grade physics is a research project, not a product.

---

## 1. Assumptions (adjust these and the plan scales with them)

| Assumption | Baseline value | If it changes… |
|---|---|---|
| Total budget to launch | **US$45–60M** over ~4.5 years (excl. marketing) | Below $15M: cut to a single-district game (Section 8.3, "Lean variant"). Above $100M: more interiors, console-first, more licensed venues. |
| Team | 30 (vertical slice), rising to 140–160 at peak, plus outsourcing (art, QA, localisation) | Outsourcing art to Thai/Vietnamese studios reduces cost and helps local accuracy. |
| Studio location | Core team in Bangkok, a smaller hub in Europe or Australia for senior hires | Bangkok location is a real advantage for ground-truth capture and Thai-language work. |
| Platforms at launch | **PC (Steam + Epic)** first; PS5/Xbox Series X\|S ~9–12 months later; mobile via cloud streaming only | Console-simultaneous launch adds about 20% to engineering and certification cost. |
| Primary market | Thailand + SEA (TH, VN, PH, ID, MY, SG), then global | Pricing, servers and localisation follow this. |
| Rating target | Mature (PEGI 18 / ESRB M) | Sets limits on how nightlife is depicted (Section 6). |
| Concurrency at launch | Plan for 50k peak CCU, architect for 250k | Fleet scaling is elastic; the database tier is the part to size carefully. |

---

## 2. Game concept and core loop

### 2.1 Player fantasy
**"Arrive with a backpack and a phone. Build a life, a crew and an empire in the most chaotic beach city in Asia."**

The player arrives in Pattaya as a newcomer: a returning Thai from Isan, a broke expat, or a Bangkok kid sent to "sort out" a relative's failing business. Pattaya's real character drives the fantasy: hustle, reinvention, nightlife, beaches, the gap between tourist façade and local reality, and a city that runs on motorbikes, baht buses and cash.

Tone: **affectionate satire**, like the best of the genre. The comedy targets *types* (scammers, influencers, condo developers, tourist-trap operators). It never targets real, named people or businesses.

### 2.2 Primary activities

| Pillar | Activities | How the real setting shapes it |
|---|---|---|
| **Hustle (jobs)** | Motorbike-taxi rider, baht-bus (songthaew) driver, food-cart vendor, jet-ski and boat operator, delivery rider, tour guide, DJ, Muay Thai fighter | Routes follow real roads. The baht-bus loop runs Beach Road ↔ Second Road just as it does in reality; a job is literally "learn the real route". |
| **Business (ownership)** | Buy and run a bar, food stall, beach-chair concession, condo flip, dive shop, ferry route to Koh Larn | Property values are modelled per real district (Naklua, Wong Amat, Central, South, Pratumnak, Jomtien, East/Sukhumvit side). |
| **Crime (fictional factions)** | Heists, smuggling by sea, street racing, turf control, scams-versus-counter-scams | Smuggling uses the real bay, islands and coast; racing uses Sukhumvit, Thepprasit and the hill roads. All factions, crime bosses and criminal venues are fictional (Section 6). |
| **Social / nightlife** | Live music, clubs, rooftop bars, beach parties, fashion, car meets, festivals | Walking Street and Beach Road as social hubs; real festivals run as live events (Songkran / Wan Lai, Loy Krathong). |
| **Exploration / leisure** | Diving and snorkelling off Koh Larn and the outer islands, fishing, hiking Pratumnak and Khao Chi Chan, dirt-biking the eastern hills, Mabprachan reservoir | Geographic fidelity becomes gameplay: knowing the real place is a skill. |

### 2.3 Core loops
- **Minute-to-minute:** move through a dense, left-hand-traffic, motorbike-swarmed city; drive, ride, swim, fight, talk.
- **Session (30–90 min):** pick up jobs and missions on the phone → earn baht and reputation → spend on vehicles, property, clothing and business upgrades → show off in social hubs.
- **Long-term:** grow reputation across **five reputation tracks** (Street, Business, Nightlife, Sea, Underworld). Each unlocks districts, contacts, property tiers and heists. Owned businesses earn passive income and generate player-run economies (a player's bar hires other players as DJ or security).

### 2.4 Progression
- **Character:** skills improve with use (riding, driving, boating, diving, fighting, Thai language). Language is unique to this setting: the higher your skill, the better your prices and the more dialogue options you get.
- **Economy:** soft currency (baht, earned in play), never sold directly (Section 5); a ledger-backed property and business system; seasonal content tracks.
- **Story:** a single-player-style narrative campaign (~15–20 h at launch) delivered in instanced co-op missions, plus seasonal story arcs.

---

## 3. World and map design

### 3.1 Map extent

| Zone | Real area | Treatment |
|---|---|---|
| **Core city (1:1)** | Naklua / Wong Amat (north) → Pattaya Bay → Pratumnak Hill → Jomtien Beach (south); Beach Road to Sukhumvit (Highway 3) and slightly beyond east | **True 1:1 scale.** ~13 km N–S × 4–6 km E–W. Full street grid including sois. |
| **Eastern hinterland (1:1, lower density)** | Sukhumvit to Motorway 7 area, Mabprachan reservoir, Khao Chi Chan, Siam Country Club hills | 1:1 terrain, roads simplified to arterials plus key sois, procedural filler for housing estates. |
| **Southern edge** | Na Jomtien → Bang Saray | Lower-density 1:1. Natural boundary at the Sattahip naval area (excluded; Section 6). |
| **Bay and islands** | Pattaya Bay, Koh Larn (~7–8 km offshore), Koh Sak, Koh Krok; outer Koh Phai group as a later expansion | 1:1 islands, full-detail Koh Larn (villages, beaches, the hilltop viewpoint). |
| **Ocean boundary** | Gulf of Thailand | Open water to ~20 km offshore, then weather walls and fuel limits. |

**Why 1:1 rather than GTA's usual compressed scale:** fidelity is the selling point, and recognition depends on real distances. "It takes four minutes on a motorbike from Central Festival to Walking Street" must feel true. Most open-world cities are compressed because a 1:1 American city is mostly empty roads. Pattaya is the opposite: dense, low-rise, packed sois. At 1:1 it's comparable to the largest current open-world maps (roughly 80–120 km² of land plus sea), and the dense core is only about 25 km². The budget goes into density, not sprawl.

What gets compressed or culled: hundreds of near-identical residential sois in the east are kept as geometry but merged into fewer driveable lanes, and interiors are selective (Section 3.6).

### 3.2 Geographic data sources

| Layer | Primary source | Licence / notes |
|---|---|---|
| Roads, sois, footpaths, land use, building outlines | **OpenStreetMap** via Geofabrik Thailand extract | **ODbL**: attribution required in credits and in-game map. The game is a "Produced Work", which is fine. If you ever publish the *derived database* (e.g. a public map-data API), it must be share-alike. Keep the cleaned DB internal. |
| Supplementary building footprints | **Overture Maps** buildings; **Google Open Buildings** (covers SE Asia) | Check per-release licences (ODbL / CDLA / CC BY 4.0) and store provenance per feature. |
| Business / POI seed list | **Overture Maps Places**, OSM POIs, own field survey | A seed for the venue registry only. Being in a dataset ≠ permission to depict the business (Section 3.5). |
| Terrain elevation | **Copernicus DEM GLO-30**; ALOS AW3D30 and NASADEM for cross-checks | 30 m is too coarse for street level, so it's fused with your own survey data below. |
| High-res terrain and façades | **Own drone photogrammetry + LiDAR** of the core and hills; own street-level photo survey | Thai drones need CAAT registration and NBTC registration; respect no-fly zones (U-Tapao airport, naval areas). Blur faces and number plates at ingest (PDPA). |
| Coastline | OSM coastline, refined with **Sentinel-2** imagery (10 m) and drone survey | Pattaya Beach was widened by sand nourishment around 2019; use current imagery, not old outlines. |
| Bathymetry | **GEBCO** grid (coarse) + own sonar survey of the bay and Koh Larn reefs + licensed Thai Hydrographic Department charts if obtainable | The bay is shallow; detail matters near piers, reefs and dive sites. |
| Land cover / vegetation | **ESA WorldCover** (10 m), Sentinel-2 | Drives procedural vegetation (coconut palms on the coast, scrub on the hills). |
| Explicitly **not** used | Google Maps / Street View / Photorealistic 3D Tiles, Apple Maps, Bing imagery | Their terms prohibit extraction for derivative products. Reference viewing by artists is a grey area; ban it in pipeline policy to keep the provenance chain clean. |

### 3.3 From real data to a playable road network
- **Projection:** UTM zone 47N (EPSG:32647). UE5 large-world coordinates (double precision) remove the precision problem at this scale; one engine unit = 1 cm, world origin around Pattaya Klang / Beach Road.
- **Road semantics:** OSM `highway`, `lanes`, `oneway`, `width`, `surface` tags → lane-level splines. **Thailand drives on the left**, which must be correct in traffic AI, junction logic and vehicle handling defaults. Beach Road and Second Road run as one-way pairs (verify direction and changes at capture time).
- **Signature corridors**, hand-authored on top of the data:
  - **Beach Road (Pattaya Sai 1):** the promenade, beach, palms, baht-bus stream.
  - **Second Road (Pattaya Sai 2):** the commercial spine.
  - **Third Road (Pattaya Sai 3)** and **Soi Buakhao / Tree Town area:** the local, gritty middle.
  - **Pattaya Nua / Klang / Tai** (North / Central / South Pattaya Roads): the east–west connectors.
  - **Walking Street:** pedestrian-only at night (time-of-day road state), vehicles by day. The street name is public; the venues on it go through Section 3.5.
  - **Sukhumvit Road (Highway 3):** the high-speed north–south artery, with flyovers and U-turn bridges modelled as they really work.
  - **Thepprasit Road, Thappraya Road, Jomtien Second Road, Naklua Road**, and the **Pratumnak Hill** loop.
- **Traffic model:** motorbikes make up most of the traffic, with lane-splitting, footpath riding and baht buses stopping anywhere when hailed. This is a real AI investment and a differentiator.

### 3.4 Landmarks: public geography and anchor points

| Landmark | Category | Status |
|---|---|---|
| Pattaya Beach, Jomtien Beach, Wong Amat Beach, Koh Larn beaches (e.g. Tawaen, Samae) | Public geography | **Include, named.** |
| Pattaya Bay, Gulf of Thailand, Koh Larn, Koh Sak, Koh Krok | Public geography | **Include, named.** |
| Beach Road, Second Road, Walking Street, Sukhumvit, Thepprasit, etc. | Public street names | **Include, named.** |
| Pratumnak Hill viewpoint and the hillside "PATTAYA CITY" letters | Public / civic | Include; confirm with Pattaya City whether the sign needs permission. |
| Bali Hai Pier (ferries to Koh Larn) | Public infrastructure | Include, named; a key travel and mission hub. |
| Dolphin Roundabout (North Pattaya) | Public civic sculpture | Include; sculpture copyright check (likely civic-owned). |
| **Wat Phra Yai (Big Buddha), Pratumnak Hill**, and other temples | Religious sites | Include **respectfully**: no combat, no vehicles on temple grounds, no vandalism, enforced as a safe zone. Ask the temple for consent if feasible. |
| Khao Chi Chan (Buddha image on the cliff) | Religious / public | Same as above. |
| Sanctuary of Truth (Naklua) | **Privately owned attraction** | Licence needed. Substitute: a fictional carved-wood "sanctuary" in the same footprint, marked as fictional on the map, until a licence is agreed. |
| Terminal 21 Pattaya, Central Pattaya (formerly Central Festival), Royal Garden Plaza, major hotels | **Private trademarks / distinctive architecture** | Licence needed (a strong partnership pitch; see 5.3). Substitute: an equivalent mall or hotel in the same footprint and similar massing, **fictional name and branding**, flagged in the map UI. |
| Nong Nooch Tropical Garden, cabaret shows, theme parks, floating market | Private attractions / trademarks | Licence needed, or a fictional substitute. |
| U-Tapao airport, Laem Chabang port, Sattahip naval base | Infrastructure / military | Port and airport as distant, non-detailed silhouettes or excluded. **Military areas excluded** (Section 6). |

### 3.5 The venue model (the core of "real places")

Every commercial plot in the city is a record in a **Venue Registry**, the single source of truth that drives both the game build and live operations.

**Three tiers:**

| Tier | What appears in game | Requirement | Map label |
|---|---|---|---|
| **A — Licensed Real Venue** | Real name, logo, signage, menu or products, optionally a full interior and a real owner-approved NPC character | Signed **Venue Licence Agreement**: trademark licence, depiction constraints, approval rights over the interior, termination and removal clause, revenue terms | Real name + a small "Official Partner" badge |
| **B — Public / Landmark** | Real name where it's a public place, civic building, street, beach or (with consent) religious site | Public-domain facts; consent where required | Real name |
| **C — Clearly Marked Substitute** | A fictional business of the **same category, footprint and rough massing** at the real location, with an original name and brand | None (original IP); legal review that the name doesn't parody an identifiable real business too closely | Fictional name + a visible **"Fictionalised"** marker in the map and phone UI |

**Hard rules, regardless of tier:**
1. **No real, named venue is ever a crime location**, crime front, drug, vice or violence setting, or depicted as dishonest, unless its licence explicitly allows it (assume none will). Crime content goes **only** into Tier C venues and fictional factions.
2. **No real, named people.** Owners, staff, celebrities and local figures are excluded unless they've signed a likeness release.
3. **Adult-entertainment venues (go-go bars, etc.) on Walking Street and Soi 6 are never named, in any tier.** They appear only as Tier C, toned-down, generic nightlife (Section 6). This is the area where the brief's request most clearly can't be met.
4. The registry stores **provenance** for every venue (data source, survey date, licence reference, depiction constraints, last verified date).

**Realistic launch target:** about 150–300 Tier A partners in the core (restaurants, cafés, rooftop bars, dive shops, hotels, gyms, Muay Thai camps, malls) and a few thousand Tier C plots. Tier C plots convert to Tier A as partners sign, which is also a live-ops and B2B revenue channel (5.3). Start partner outreach in the vertical-slice phase.

**Venue Registry schema (outline):**
```
venue_id, osm_id, overture_id, category, district
display_name_en, display_name_th, tier (A|B|C), status (open|closed|relocated)
footprint_geom (PostGIS), entrance_points, floor_count
interior_level (none|facade|lit_windows|full)
licence_ref, depiction_constraints[], approved_assets_version
signage_asset_id (CDN-streamable), menu_asset_id
last_verified_at, verified_by, source_provenance[]
```

### 3.6 Interiors and density
- **Full interiors:** ~300 at launch (all Tier A partners with interior rights, all mission spaces, player-ownable businesses and apartments).
- **Façade with fake depth:** "interior mapping" shaders and lit windows for most shops; street-level shop fronts with visible stock.
- **Shophouse kit:** Pattaya's commercial fabric is largely Thai shophouses and low-rise condos. A modular, procedurally varied **shophouse kit** (3–6 floors, roller shutters, awnings, signage slots, AC units, cable spaghetti) covers 70%+ of buildings. Heroes (landmarks, partner venues) are hand-modelled.
- **Signage as data:** each signage slot accepts a texture streamed from the CDN, so venues change names without a client patch.

### 3.7 Coastline and ocean
- **Water:** UE5 Water system (ocean, shoreline waves, rivers or khlongs as needed) with a custom FFT ocean for open sea; buoyancy for boats, jet skis and swimmers.
- **Shoreline:** beach width from survey; a light tide cycle (cosmetic, ±0.5–1 m). The beach-chair concession zones and the Beach Road promenade wall are accurate.
- **Seabed:** bathymetry-driven, with reefs and wrecks around Koh Larn and the islands as dive content. Wreck dive sites are a later expansion; fictionalise any real wrecks that are war graves or protected.
- **Islands:** Koh Larn at full fidelity (Na Ban village and pier, beaches, ring road, viewpoint), reached by ferry (a scheduled NPC service and player-run routes), speedboat or your own boat.
- **Weather:** monsoon systems (dry season November–February, hot March–May, rainy May–October) drive sea state and gameplay (storms close islands, floods hit Second and Third Road, both real Pattaya phenomena).

---

## 4. Multiplayer and cloud architecture

### 4.1 Topology overview
```
            ┌────────────── Global edge: CDN (assets, signage), DDoS shield ─────────────┐
 Client ──► │ Login / Identity ─► Matchmaker & Shard Director ─► Game Server (UE5 dedicated) │
            │        │                       │                       │                    │
            │   Platform auth          Party / Social / Chat      Session state (Redis)    │
            │        │                       │                       │                    │
            │   Entitlements / Store ◄── Economy Service (event-sourced ledger) ──► Postgres│
            │                         Venue Registry Service ──► PostGIS                   │
            │                         Telemetry ─► Kafka ─► warehouse / anti-cheat ML       │
            └───────────────────────────────────────────────────────────────────────────────┘
```

### 4.2 World and shard model
- **World Shard:** a dedicated UE5 server process running the *entire* map for **up to ~128 players** at launch (stretch target 200 with relevancy and replication-graph tuning). GTA Online-style lobbies run around 30 players; community FiveM servers show 1,000+ is possible with heavy custom work, but not with GTA-grade fidelity per player. 128 is an ambitious but credible target for UE5 with Iris replication.
- **Persistence lives outside the shard.** Characters, money, property, businesses and reputation are in backend services, so a player can switch shards freely; shards are disposable.
- **Hubs (dense social areas):** Walking Street at night, festival events and nightclub interiors run as **Hub Instances**, separate server processes for a bounded area (e.g. Walking Street + Bali Hai + the southern Beach Road strip) holding **250–500 players** with simplified physics (no vehicles on Walking Street at night matches reality, which makes it cheaper). Seamless entry: walking into the hub boundary triggers a short streaming transition masked by crowd and lighting.
- **Instanced missions:** heists, story missions and owned interiors (apartments, businesses) run as private instances, server-side or co-located on the shard process.
- **Layering:** if a hub is full, a new layer of the same hub opens and friends and crews are kept together (matchmaker affinity).
- **Long-term R&D track (not on the critical path):** multi-server seamless world (UE's experimental multi-server replication, or a custom spatial handoff layer) to merge shards later. Don't let launch depend on it.

### 4.3 Server simulation
- Tick rate: **30 Hz** world, **60 Hz** for vehicle physics in races or instanced activities.
- Authority: server-authoritative for combat, economy, inventory and damage. Vehicles use client prediction with server reconciliation and validation (speed, teleport, collision plausibility checks).
- Replication: UE5 **Iris** replication system + replication graph with spatial grid relevancy (dense urban occlusion helps).
- AI traffic and pedestrians: server-seeded deterministic density, simulated client-side with server-owned "important" NPCs. Players only see consistent positions for NPCs they interact with, which keeps server cost manageable.

### 4.4 Persistence
- **Postgres** (Aurora Postgres or Cloud SQL / AlloyDB) for accounts, characters, property and business ownership, partitioned by player ID.
- **Economy ledger:** event-sourced, append-only, double-entry. Every baht has a source and a sink. This is non-negotiable for an economy with player-to-player trade and real-money cosmetics, and it's the first line of anti-fraud defence.
- **Redis** (clustered) for session state, presence, shard occupancy and rate limits.
- **PostGIS** for the venue registry and spatial content.
- **Object storage + CDN** for streamed signage, menus, event dressing and player-generated content (moderated).
- **Kafka (or Kinesis / PubSub)** for telemetry, anti-cheat signals and the analytics warehouse.

### 4.5 Matchmaking and shard direction
- Shard Director picks a shard per player using: region → latency bucket → party/crew affinity → language preference (Thai / English / Vietnamese / Bahasa / Tagalog) → shard population (target 70–85% fill).
- Activity matchmaking (races, heists, PvP) is a separate queue service that pulls players from shards into instances and returns them afterwards.
- Hosting: **Agones on Kubernetes** (portable, cloud-agnostic) or **Amazon GameLift** (managed). Recommendation: **Agones on EKS/GKE** to stay portable across providers and add bare-metal capacity later.

### 4.6 Regions and latency for Southeast Asia

| Region | Provider options | Serves | Expected RTT (good broadband) |
|---|---|---|---|
| **Bangkok** (primary) | AWS Asia Pacific (Thailand), launched 2025; local bare-metal partners (verify GCP/Azure Thailand availability at contract time) | Thailand, Laos, Cambodia | **10–25 ms** domestic |
| **Singapore** | AWS / GCP / Azure | MY, SG, ID (Sumatra/Java), backup for TH | TH→SG ~30–45 ms |
| **Jakarta** | AWS / GCP | Indonesia | 10–30 ms in-country |
| **Manila** or Hong Kong edge | Bare-metal / edge providers | Philippines | 20–50 ms |
| **Ho Chi Minh / Hanoi** (phase 2) | Local partners | Vietnam | 15–35 ms |

**Latency targets:**
- p50 RTT ≤ **40 ms**, p95 ≤ **80 ms** for SEA players to their shard.
- Playable up to 150 ms with prediction (for overseas players), with degradation warnings beyond that.
- Thai mobile networks (5G/4G) add jitter: build in jitter buffers and server-side lag compensation for hit registration (with rewind caps).

### 4.7 Scaling strategy
- **Stateless services** (login, social, store, registry API) autoscale horizontally on Kubernetes.
- **Game servers** scale by fleet: buffer warm servers ahead of the daily peak (Thai evening, 19:00–01:00 ICT, plus weekend afternoons). Mix **bare-metal baseline** (cheaper for steady load) with **cloud burst** for peaks and launches.
- **Database:** shard by player ID from day one; economy ledger on its own cluster; read replicas for leaderboards and social.
- **Cost guardrail:** target **≤ US$0.04–0.07 per player-hour** in server cost at 128 players per shard. Measure from the vertical slice; it determines whether the business model works.
- **Cloud streaming** (to reach mobile-first SEA players): partner with existing cloud-gaming services rather than run your own GPU fleet. "Cloud-based" here means server-hosted online play; a streaming tier is a distribution add-on.

### 4.8 Anti-cheat, security, trust and safety
- Kernel-level anti-cheat (Easy Anti-Cheat / BattlEye) on PC, server-side validation, economy anomaly detection.
- Voice and text chat moderation in Thai and English at launch (ML filters + human moderators in Bangkok); reporting, muting, safe zones.
- **PDPA (Thailand Personal Data Protection Act)** compliance: data residency of Thai player data in-country where practical, consent flows, DPO appointment. Also GDPR if you sell in the EU.

---

## 5. Monetization and live operations

### 5.1 Recommended model: premium entry + cosmetics + seasons
| Stream | Detail | Why |
|---|---|---|
| **Buy-to-play base** | ~US$29.99 global, **regionally priced** for SEA (e.g. ฿599–799) | Filters cheaters and bots, funds launch, signals quality. |
| **Cosmetic store** | Clothing, vehicle wraps, apartment décor, emotes, phone skins, motorbike mods (visual) | Pattaya's fashion and car/bike culture suits cosmetics. |
| **Season pass** (~US$9.99 / ~฿249 per 3-month season) | Cosmetic track + story arc + new activity; free track for all | Predictable revenue tied to festival-based seasons. |
| **Business licences / housing** (soft currency only) | Premium properties bought with in-game baht | Keeps the economy meaningful. |

**Explicitly avoided:**
- **Selling the in-game currency directly** (GTA Online's "Shark Card" model). It breaks the economy, attracts real-money trading and draws regulatory and press criticism.
- **Loot boxes / paid random rewards.** Thailand's Gambling Act and several other jurisdictions make this risky; everything purchasable is shown and priced.
- **Pay-to-win** stats or vehicles.
- **Any real-money gambling.** In-game casinos (Thailand has no legal casinos; a policy debate on legalising them is ongoing) should either be excluded or use non-transferable, non-purchasable chips. Recommendation: **exclude casinos at launch**.

### 5.2 Live operations
- **Seasons tied to the real calendar:**
  - Songkran (mid-April) → Pattaya's **Wan Lai** water festival (later in April): city-wide water-fight event.
  - **Loy Krathong** (November full moon): krathong on the bay, lantern events (balance with real local fire and lantern rules).
  - Pattaya's fireworks and music festivals; Chinese New Year; rainy-season storm events.
  - Real-time-of-day and weather synced to Pattaya (optional per player).
- **Content cadence:** major season every 3 months, mid-season event every 4–6 weeks, weekly rotations (jobs, races, bounties).
- **Map expansions:** outer islands (Koh Phai group), Bang Saray / Sattahip outskirts (non-military), Si Racha, a Bangkok "day trip" instanced zone.

### 5.3 Keeping the world current: the Venue Sync pipeline
Real Pattaya changes constantly. Bars open and close, malls rebrand ("Central Festival" became "Central Pattaya"), roads are rebuilt, beaches widen.

1. **Monthly data diff:** automated job compares new OSM and Overture releases against the registry → flags new, closed and changed POIs per plot.
2. **Field verification:** a small Bangkok/Pattaya **ground-truth team** (2–4 people) verifies flagged plots by photo survey each month. Their photos are the authoritative source.
3. **Partner portal (B2B):** venues can apply for Tier A, upload approved logos and menus, report closures and relocations, and buy promotional placement (clearly disclosed as sponsored in game).
4. **Data-driven deployment:** signage, menu and interior-dressing changes ship via CDN content packs, **no client patch needed**. Geometry changes (new buildings, road works) ship in the regular patch cadence.
5. **Closure handling in-world:** when a Tier A venue closes, the in-game venue goes "closed" (shutters down, "for rent" sign, the real situation), then the plot becomes a Tier C substitute or a player-ownable vacancy. Players who owned something tied to it get compensation.
6. **Contract hygiene:** every Tier A licence has a **takedown SLA** (e.g. remove within 14 days of termination) and the registry enforces it automatically.

**B2B revenue upside:** licensed venues get exposure to a large, young SEA audience (and potential customers visiting Pattaya). Tiered partner packages (basic listing, branded interior, in-game event, quest giver) can fund a share of ground-truth and live-ops costs. Keep it clearly separate from gameplay balance and always disclose sponsorship.

---

## 6. Legal, cultural and regulatory constraints

These shape the design; they're not afterthoughts.

| Area | Risk | Mitigation |
|---|---|---|
| **Trademarks / passing off / false endorsement** | Using real business names and logos without permission | Three-tier venue model; Tier A only with signed licence; Tier C names cleared by counsel. |
| **Thai criminal defamation** (Criminal Code ss. 326–328) and the **Computer Crime Act** | Depicting an identifiable real venue or person as criminal or immoral, distributed online | Hard rule: no real venues or people in crime or vice content. Thai counsel sign-off on every mission touching a real location. |
| **Lèse-majesté** (Criminal Code s. 112) | Royal portraits, imagery and references appear throughout real Thai streetscapes; any depiction of them that can be damaged, mocked or used carelessly is a serious criminal risk | **Exclude all royal imagery, portraits, symbols and references** from the game. Replace with neutral civic décor. Non-negotiable. |
| **Religion** | Buddha images, temples and monks are sensitive; Thai authorities have acted against perceived misuse of Buddha imagery | Temples are protected safe zones; no violence, no vehicles, no desecration; monks as respectful ambient NPCs only, never involved in missions or crime; cultural advisory board review. |
| **Police and state** | Depicting the Royal Thai Police or officials as corrupt | Fictional law-enforcement agency with original insignia and vehicles. Satirise systems, never the real institution's identity. |
| **Military** | Sattahip naval base, U-Tapao; photographing or mapping military areas is restricted | Excluded from the map; drone and photo survey avoids them; the southern map edge is set by them. |
| **Sex work / adult nightlife** | Sex work is illegal in Thailand; Pattaya's reputation makes this the most sensitive content area; depicting real venues is defamation exposure; global rating and platform policies apply | No depiction of sex work, no "paid companionship" mechanic, no named adult venues. Walking Street nightlife is presented as clubs, live music, bars and street performers. This also avoids making the game a sex-tourism caricature, which would hurt it in its home market. |
| **Market access precedent** | In 2008 Thai retailers withdrew a major open-world crime game after a violent crime was linked to it in the press | Engage early with Thai stakeholders (Ministry of Culture, TAT, Pattaya City): position the game as showcasing the city; a sensitive, culturally advised approach; a Thai-led narrative team. |
| **Data licences** | OSM ODbL share-alike; unclear provenance of scraped data | Keep the derived DB internal; full attribution; provenance stored per feature; banned-source list. |
| **Privacy (PDPA)** | Street capture of faces and number plates; player data | Automated blurring at ingest; no identifiable bystanders in assets; PDPA-compliant data handling. |
| **Architecture copyright** | Thai copyright protects architectural works | Licence distinctive buildings (Tier A) or substitute with altered design (Tier C). Ordinary shophouses and condos are generic. |
| **Gambling** | Gambling Act 1935; loot box regulation globally | No loot boxes, no purchasable chips, no casinos at launch. |
| **IP of the genre leader** | "GTA-like" marketing and design similarity | No use of Rockstar names or assets; avoid the "GTA" mark in marketing ("open-world Pattaya crime-life RPG"); original UI and branding. |

**Do now:** retain a Thai law firm (IP + media + criminal defamation) and a cultural advisory board (Thai historians, a Buddhist affairs adviser, Pattaya local voices) during pre-production.

---

## 7. Platforms, engine and tooling

### 7.1 Engine: **Unreal Engine 5** (latest stable at project start, upgrade at planned milestones)
- **World Partition + Level Instances + One File Per Actor:** streaming a 1:1 city, parallel editing by large teams.
- **Nanite / Lumen / Virtual Shadow Maps:** dense shophouse façades, night lighting (neon is half of Pattaya's identity).
- **PCG framework:** procedural shophouses, sois, vegetation, street clutter (cables, food carts, motorbikes).
- **Chaos Vehicles + custom motorbike physics:** motorbikes are the main vehicle and need dedicated handling work (two-wheel lean, passengers, carrying goods).
- **Iris replication** for networking; **Mass Entity** for crowds and traffic.
- **Large World Coordinates** for georeferenced 1:1.
- **Cesium for Unreal** in *tooling only* for georeferenced previews against open terrain data (don't ship Google 3D Tiles).
- Licence: 5% royalty on gross above US$1M per product (verify current terms; Epic Games Store sales have different terms).
- Why not the alternatives: Unity lacks UE5's open-world stack out of the box; a custom engine is out of scope for this budget; O3DE is too immature for this content scale.

### 7.2 Map-data ingestion workflow
```
 OSM / Overture / Open Buildings / DEM / Sentinel-2 / own surveys
            │  (nightly + monthly pulls; provenance tagged)
            ▼
   PostGIS "World DB"  ◄── Venue Registry (tiers, licences, constraints)
            │  clean, conflate, snap, validate (QGIS + Python/GDAL/Osmium)
            ▼
   Houdini (procedural world build)
     • roads → lane splines, junctions, kerbs, markings (LHT rules)
     • building footprints → shophouse kit assembly / hero placeholders
     • terrain: DEM + LiDAR fusion → heightfield tiles
     • coast & bathymetry → shoreline, seabed meshes
            │  Houdini Engine / USD export per World Partition cell
            ▼
   Unreal Editor
     • PCG dressing, hand-authored hero locations, missions
     • signage slots bound to Venue Registry IDs
            │  automated build farm (Horde) + validation
            ▼
   Cooked builds + CDN content packs (signage, menus, events)
```
- **Non-destructive by design:** artists' hand edits are stored as *overrides* on procedural output, so a new OSM import doesn't wipe their work. This is the hardest tooling problem, so budget for it.
- **Validation bots:** check every build for road connectivity, unreachable plots, venue tier compliance (e.g. "Tier C venue displays a registered trademark" fails the build), and banned-content scans (royal imagery, real brand logos).

### 7.3 Asset pipeline
- **Photogrammetry:** RealityCapture (now Epic's RealityScan) for drone and ground capture → cleanup in Houdini/ZBrush → Nanite meshes.
- **Kits:** shophouse kit, condo-tower kit, beach-front kit, street furniture (Thai-specific: spirit houses, roadside shrines, power poles with cable bundles, 7-Eleven-style convenience stores (generic Tier C unless licensed), food carts, sois signage).
- **Vehicles:** licensed real vehicle brands are optional and expensive. Default to original vehicle designs (Thai-flavoured pickups, scooters, songthaews, tuk-tuks).
- **Audio:** recorded on location in Pattaya (beach, sois, traffic, temple bells); **radio stations licensed from Thai and SEA artists** (Thai pop, luk thung, mor lam, EDM). Music licensing for streaming and in-game use is a significant line item.
- **Localisation:** Thai and English at launch (full VO), then Vietnamese, Bahasa Indonesia, Tagalog, Simplified Chinese, Korean, Russian (Pattaya has large Russian and Chinese visitor communities, which makes for authentic multilingual NPC chatter).
- **Source control and CI:** Perforce Helix Core, Unreal Horde, Jira; separate Git monorepo for backend services.

### 7.4 Backend stack
Go or C# services, gRPC internally, Kubernetes (EKS/GKE), Agones, Postgres/PostGIS, Redis, Kafka, ClickHouse or BigQuery for analytics, Terraform for infrastructure, Grafana/Prometheus + OpenTelemetry for observability.

---

## 8. Phasing, scope and the minimum viable slice

### 8.1 Phases

| Phase | Duration | Team | Goal | Exit criteria |
|---|---|---|---|---|
| **0. Pre-production** | 6 months | 15–25 | Concept, legal framework, data-ingestion prototype, survey pilot, network prototype | Legal opinion on venue model signed off; OSM → UE pipeline renders a 1 km² district; 64-player network test passes |
| **1. Vertical slice** | 12 months | 30–40 | **Prove the concept** (8.2) | Playtest proves fun, fidelity recognition (locals identify streets unprompted), server cost per player-hour measured, 10+ Tier A partners signed |
| **2. Production — Alpha** | 15 months | 80–140 | Full 1:1 core city, Koh Larn, core systems, first half of the campaign | Whole map traversable; 128-player shards stable; economy ledger audited |
| **3. Closed beta → Early Access (PC, SEA first)** | 9–12 months | 140–160 | Content completion, scale tests, live-ops tooling, partner programme at scale | 50k CCU load test; retention D30 ≥ 15% in beta; legal and cultural review complete |
| **4. Launch + live ops** | Ongoing | 100–130 live team | Global PC launch, consoles +9–12 months, seasonal content | — |

**Total: ~4.5 years to Early Access, ~5 years to global launch.** This is already aggressive. Big-budget games in this genre take 6–10 years with teams of 1,000+; this plan succeeds by having **one city, a dense core, sharded online play and data-driven content** rather than matching that level of handcrafted production.

### 8.2 Minimum viable slice (the "Beach Road Slice")

**Area (~3–4 km²):** Beach Road from Central Pattaya Road (Pattaya Klang) south to Walking Street, Walking Street itself, Bali Hai Pier, and the Pratumnak Hill road up to the viewpoint, plus the water of the southern bay. Second Road over the same stretch.

**Content:**
- Pipeline-built streets (OSM → Houdini → UE5) at 1:1, plus hand-dressed heroes: Beach Road promenade, Walking Street (day and night states), Bali Hai Pier, the viewpoint.
- Systems: on-foot, motorbike, songthaew, car, jet ski; day/night cycle; dense motorbike traffic AI; phone UI with jobs.
- **Three loops:** baht-bus driver job (real route), a nightlife social hub (live DJ event, 200 players in a hub instance), one sea-smuggling mission (fictional faction, Tier C locations only).
- **Venues:** 10–20 signed Tier A partners (cafés, restaurants, a rooftop bar, a dive shop) with full interiors; everything else Tier C, with the map UI showing tiers.
- **Network:** 64–128 players per shard, Bangkok + Singapore regions, persistence for character, money and one owned apartment.

**What it proves:**
1. **Recognition test:** Pattaya residents and visitors identify the location unprompted and rate fidelity ≥ 8/10.
2. **Fun test:** sessions ≥ 45 minutes in blind playtests; the baht-bus job is enjoyable, not a chore.
3. **Pipeline test:** re-importing an updated OSM extract keeps all hand edits; a venue changes signage via CDN without a patch.
4. **Economics test:** server cost per player-hour within target; partner interest is real (signed contracts, not letters of intent).
5. **Legal test:** Thai counsel signs off the slice as publishable.

**Slice budget:** ~US$5–8M, 30–40 people, 12 months (after pre-production).

### 8.3 Lean variant (if budget is ≤ US$15M)
Ship **"Pattaya Bay" only** (Naklua to Pratumnak + Koh Larn), 64-player shards, no full campaign (missions and activities only), PC only, cosmetic + season model. Expand district by district as seasons, funded by revenue. Risky but realistic for an indie-to-AA studio.

---

## 9. Top risks and mitigations

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| 1 | **Scope explosion** (AAA expectations from "GTA-style") | High | Critical | Dense-core-first, data-driven world, strict per-phase content budgets, lean variant as fallback. |
| 2 | **Legal action by venues or individuals** (trademark, defamation) | Medium | Critical | Three-tier model, licence agreements, counsel review of all real-location content, takedown SLA. |
| 3 | **Royal / religious / state sensitivity** causing a ban or criminal exposure | Medium | Critical | Exclusion rules (Section 6), cultural advisory board, Thai-led narrative team, early government engagement. |
| 4 | **Netcode at 128+ players with vehicles** | Medium | High | Prototype in phase 0, Iris + relevancy, hub instances for density, measure before content scale. |
| 5 | **Map pipeline can't re-import without destroying hand edits** | Medium | High | Override-layer architecture in Houdini; dedicated tools team from day one. |
| 6 | **Venue churn makes the world stale or wrong** | High | Medium | Venue Sync pipeline, CDN signage, ground-truth team, closed-state handling. |
| 7 | **Partner programme fails to sign enough venues** | Medium | Medium | Tier C fallback keeps the game complete; partner value proposition validated in the slice. |
| 8 | **Server costs exceed revenue per player** | Medium | High | Cost per player-hour measured in the slice; bare-metal baseline; B2P filter. |
| 9 | **Market reaction in Thailand** (crime game in a real Thai city) | Medium | High | Positioning, tone, cultural consultation, local PR, TAT relationship. |
| 10 | **Cheating / RMT / economy exploits** | High | Medium | Ledger, server authority, anti-cheat, no currency sales. |
| 11 | **Data licence violations** (ODbL, scraped imagery) | Low | High | Provenance tracking, banned-source policy, legal review of each data source. |
| 12 | **Talent** (senior open-world and online engineers are scarce in SEA) | High | Medium | Hybrid studio (Bangkok + remote senior hub), relocation packages, outsourcing partners. |

---

## 10. Immediate next steps (first 90 days)

1. **Legal:** engage Thai IP/media counsel; get a written opinion on the three-tier venue model, the exclusion list and the data-source list.
2. **Data pilot:** pull the Geofabrik Thailand OSM extract and Copernicus DEM; build PostGIS → Houdini → UE5 for a 1 km² block around Beach Road / Walking Street.
3. **Survey pilot:** one drone and street photogrammetry capture of the same block (with CAAT/NBTC compliance and PDPA blurring).
4. **Network prototype:** a UE5 dedicated server with 64 → 128 bots driving motorbikes in the pilot block; measure bandwidth, CPU and cost per player-hour on Bangkok and Singapore instances.
5. **Partner discovery:** interview 20–30 Pattaya venue owners on interest and terms for Tier A inclusion; draft the Venue Licence Agreement.
6. **Cultural advisory board:** recruit 3–5 members; agree the content code.
7. **Investor/publisher pitch:** use the pilot block and this plan to fund the vertical slice.

---

*Data attribution note for the eventual product: "Map data © OpenStreetMap contributors, ODbL"; Copernicus DEM © DLR/Airbus, provided under the Copernicus programme; plus each additional source's required attribution.*
