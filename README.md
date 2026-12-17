# Phone journal

The live private journal is https://limmies.github.io/catch-and-conditions/. Its deployment repository is `Limmies/catch-and-conditions`; this folder is the maintained source. Publish only its contents, with `index.html` at the repository root. Keep `vendor/`, `fish/mobile/`, licenses and `.nojekyll` together.

## Source

- `app.js`: owner login, one shared paginated refresh path, filters, map, totals, days, trips and catch details. The marked fish-preview block is generated.
- `style.css`: base styles and one mobile layout with safe-area spacing and bottom navigation.
- `sw.js`: public shell and illustration cache only; never authentication, database or map requests.
- `config.js`: public project URL, publishable key, owner UUID and display timezone. Never put a password, watch token or service-role key here.
- `fish/mobile/`: small JPEGs for sharper catch details. All twenty-five thumbnails are embedded in `app.js`, so individual image-download failures cannot hide the fish.

Map, Species, Days and Trips share species/date filters. Dates use Africa/Johannesburg. Clear the species filter to see zero-catch trips. Fishing/travel totals come from the Supabase trip record; catch rates use recorded fishing intervals. Distances are straight-line totals between catch locations. Setup tests are excluded at the database query.

## Local preview and verification

From the project root:

```sh
python3 -m http.server 8766 --bind 127.0.0.1 --directory phone-journal
python3 tools/package_phone_journal.py
python3 tools/check_connections.py
swift tools/check_phone_journal.swift "$PWD/phone-journal"
```

Open `http://127.0.0.1:8766`. The WebKit check uses synthetic fixtures in an isolated browser, not the real owner session. Packaging validates the public assets and rejects the private watch token. Extract the resulting ZIP before uploading; uploading the ZIP itself does not publish a site.

## Images and updates

Original artwork is retained outside the public folder in `resources/phone-fish-originals/`. After changing it, run `python3 tools/prepare_phone_images.py`. This regenerates 640-pixel JPEGs and 160-pixel embedded previews. Do not hand-edit the generated preview block.

After changing CSS or JS, update their URL versions in both `index.html` and `sw.js`, and increment the shell cache version. Deploy the complete folder. Close and reopen the installed app online to receive an update; it reloads when a new worker takes control.

## Login and iPhone

Use the existing Supabase journal owner account. A different account does not inherit those records. Database row-level security enforces ownership; the browser owner-ID check is only a usability guard. Set passwords directly in Supabase, not in source or chat.

On iPhone, open the live site in Safari → Share → Add to Home Screen. Safari and the installed app may have separate login sessions. Login persists until sign-out or expiry. The app does not store the password.

The journal refreshes on returning, reconnecting and every minute while visible. Catches and trips refresh independently; a failed request retains previously loaded records and displays an error. Sign-out clears in-memory private data. Internet is required for sign-in, archive reads and map tiles. Only the public shell and illustrations are cached offline.

Conditions are collected automatically in Supabase every five minutes, in batches of five catches. The collector backfills older catches and retries provider failures. Catch details and Days show weather at the catch time and location, moon illumination, available marine estimates and a versioned three-fish heuristic. The heuristic is uncalibrated and is not Windy’s score or a bite probability. Missing marine measurements stay unavailable. Record observations to save clarity, measured temperature, local tide/current and notes separately from estimates. Owner-only insertion policies restrict observations; automatic provider snapshots are writable only by the server.

Pinned local libraries: Supabase JS 2.120.1 (MIT), Leaflet 1.9.4 (BSD-2-Clause), Leaflet.markercluster 1.5.3 (MIT). Licenses are in `vendor/`. Map attribution: © OpenStreetMap contributors.

Catch and day conditions include an illustrated moon, estimated sky conditions from saved rain/cloud/visibility data, and a Celsius temperature gauge when units are recorded. Full measurements expand below the visuals. Species uses one table with images, count bars, totals and share.

Species rows use full-width count bars scaled against the most-caught species, in the same colour as map markers, alongside counts and share percentages. The conditions card shows three custom fish with 0–3 active: percentage bands below 25%, 25–49%, 50–74%, and 75–100%. The percentage is derived from the saved model inputs; missing inputs show an unavailable rating.

The field-guide theme uses local Georgia/Times serif typography, small-cap headings and italic captions. Faded Kabeljou, Red Steenbras and Red Stumpnose illustrations decorate page backgrounds; the three public images are included in the offline shell. The artwork is decorative and does not represent catch data.

Scientific captions cover all twelve journal categories in Species and catch details.
Owner-specified categories: Black Musselcracker (Cymatoceps nasutus), Shark (Selachimorpha; unspecified species), and South African Hake interpreted as shallow-water Cape hake (Merluccius capensis). Existing upload IDs remain unchanged. Location alone cannot distinguish the two Cape hake species.
References: [DFFE species guide](https://www.dffe.gov.za/sites/default/files/docs/publications/marinerecreationalactivity_informationbrochure2016to2017.pdf),
[SASAA records](https://kznsaa.co.za/wp-content/uploads/2023/01/2022-Ladies-Records-July-2022.pdf),
[ORI black musselcracker factsheet](https://www.saambr.org.za/wp-content/uploads/2023/07/ORI-Fish-Fact-Black-musselcracker-ZC-LB-2.pdf),
and [South African shark checklist](https://sharksunderattackcampaign.co.za/wp-content/uploads/2022/03/2-Ebert-et-al-SA-Checklist-2021_E1342.pdf), and [Cape hake identification](https://www.fishbase.se/summary/Merluccius-capensis.html).

Cape Yellowtail / Kaapse Geelstert (*Seriola lalandi*) uses stable ID `yellowtail`, appended after the original eleven species. Its gold colour, thumbnail, portrait, scientific caption, filters, summaries and condition collection use the shared journal paths.

Fish profiles are available from Species buttons, species filter selection and catch details. Short editorial summaries cover behaviour, life history and an interesting fact, with per-species source links to ORI/SAAMBR, SANBI, Florida Museum or the red steenbras longevity study. They are reference content, separate from catch records and fishing predictions. Hake and shark profiles clarify category identification limits.

Map uses the original OpenStreetMap street tiles with a metric scale. The Old chart style checkbox applies optional parchment colouring to the basemap only; catch colours remain unchanged. Alternative low-resolution layers have been removed.

Silver kob correction (17 October 2026): `kabeljo` identifies Silver Kob (*Argyrosomus inodorus*). The legacy ID and original capture labels/payloads are preserved; watch and journal retain the familiar display name Kabeljou; scientific captions and facts describe Silver kob. Reference: https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Silver-Kob-ZC-LB.pdf

Species profiles use illustrated cards beneath the fun-facts story: oldest documented specimen age, recreational minimum size, diet and movement. Ages are maxima from linked references, with regional and captive records explicitly labelled; they are not estimates for a logged catch. The age card uses a large year figure and growth-ring illustration. Legal size includes kob regional/method exceptions and the red steenbras closure.

Dageraad and Scotsman (17 October 2026): stable IDs `dageraad` and `scotsman` are appended. The watch has fourteen fish plus No bite; prior picker IDs are unchanged. Both have transparent watch artwork, journal previews/portraits, scientific captions, fun facts and reference cards. Dageraad: Chrysoblephus cristiceps, recorded age 22 years. Scotsman: Polysteganus praeorbitalis, recorded age 13 years in the cited account. Both have 40 cm recreational minimum sizes and one-fish daily bag limits in the ORI reference.

Water temperature is displayed beside air temperature in catch and day conditions. Saved measured observations are labelled separately from modelled sea-surface estimates; the air value cannot hide the water value. Unavailable water readings have an explicit empty-state card, not a guessed number.

Shark category (18 October 2026): `haai` now displays Shark on the watch and journal and covers any shark species. Scientific grouping is Selachimorpha, which includes multiple families. General biology replaces blacktip-specific claims; lifespan and rules depend on species. Original records and IDs remain intact.

See Baber (18 October 2026): `sea_barbel` is Galeichthys feliceps (white seacatfish / white seabarbel, Ariidae). Appended at watch index 15; all previous fish and No bite IDs unchanged. The journal now has fifteen fish categories including generic Shark, with artwork, facts and reference cards. The watch build is prepared for later installation, per owner request.

Mackerel / Makriel (18 October 2026): appended stable ID `mackerel`, watch index 16 / Fish15. Local taxonomy Scomber colias (SAIAB); older plate uses japonicus. Clean alpha artwork, profile, sourced study maximum age, diet and shoaling movement. Upload validation and species directory updated. Sixteen biological categories; watch build prepared for later installation.

## Shore and Offshore — 18 October 2026

Use the Fishing style buttons above the tabs: **Offshore** (default), **Shore**, or **All fishing**. Map markers, species lists, totals, days, completed trips and catch rates follow the selected style and existing date/species filters. The preference stays in this browser. Each catch detail also shows its captured style.

Offshore retains the existing sixteen species. Shore has Blacktail, Belman, Galjoen, Shad / Elf, Red Roman, Dusky Kob, Spotted Grunter, White Steenbras, Garrick / Leervis and Zebra / Wildeperd. Red Roman uses one shared species ID. Offshore Kabeljou remains silver kob (Argyrosomus inodorus); shore Dusky Kob has a separate ID and profile (Argyrosomus japonicus).

Every new watch capture, including No bite, and every completed trip carries `fishing_mode`. Legacy raw payloads remain unchanged and are classified Offshore. The website filters the **captured mode**, never guesses the mode from the species or GPS location. A shared Red Roman catch can therefore belong to either style without mixing totals.

The supplied PESCADO plates are retained as original labelled JPEGs in `resources/fish-originals/shore-pescado/` in the private development workspace, with source URLs. No AI-redrawn artwork is used for this section. `tools/prepare_shore_artwork.py` trims paper/captions and makes only connected outer white paper transparent; it verifies that every retained RGB pixel is unchanged. It does not change anatomy, colours, contrast or proportions. Original full plates retain the printed artist credit; the website also credits PESCADO below the species information. Rebuild mobile derivatives with `tools/prepare_phone_images.py`. The package checker verifies that both watch mode lists match the website.

Santer transparency (18 October 2026): Santer uses the existing transparent source as PNG for its embedded preview and full portrait; JPEG cannot retain alpha. Other images keep their existing formats. The Santer brightness adjustment remains on the fish, and transparent pixels show the page background. Shell v33 / image cache v3 replace the previous opaque cached image.

Map interaction repair (18 October 2026): single fish markers open catch details; numbered groups open a scrollable catch chooser with species, date and time, without automatic cluster zoom. Mouse-wheel and pinch zoom are available alongside +/− and dragging. Marker hit areas are larger. Duplicate archive records are removed during paginated reads and marker rendering; different catches at identical coordinates remain separate. Tooltips are non-interactive and only rebound when their zoom visibility changes.

White Musselcracker / Brusher (18 October 2026): `white_musselcracker`, Sparodon durbanensis, is shore-only, separate from Black Musselcracker (`musselcracker`). Appended watch index 26 / Fish25; eleven shore species plus No bite. Original supplied adult/juvenile plate retained; no redraws. Profile includes diet, habitat movement, 31+ years documented in the Eastern Cape study, and 60 cm / two-fish daily recreational limits. Watch installer prepared for later installation.

Map viewport: automatic fit and popup auto-pan removed; page scrolling no longer changes zoom. Only deliberate +/−, pinch and Show all spots change zoom. Refresh, filtering and rendering preserve the chosen viewport.

Map controls simplified (18 October 2026): clicking a numbered cluster spider-spreads its catches at the current zoom; the temporary catch chooser has been removed. Mouse wheel, double-click, pinch and +/− provide ordinary zoom controls. Drag inertia and map/cluster animations are disabled. Unchanged background refreshes retain marker layers and open spider spreads, and map size checks do not pan. No automatic fitting occurs; Show all spots is the explicit fit action.

Catch details now focus on conditions: species fun facts remain in species profiles. Barometric sea-level pressure and the saved three-hour pressure change appear in a dedicated card; missing readings are labelled unavailable. Shell v37.

Watch fish length (shell v40): new catches include integer `length_cm` in the original raw payload and display it in catch details. Legacy catches remain unchanged. Watch flow is species → length → save, Up/Down by 1 cm, with no confirmation. No bite bypasses length. Starting length is the last saved length of that species across all trips and watch restarts; otherwise Set length requires adjustment before saving. Pending selection preserves its timestamp and first available GPS fix. Back cancels the pending catch.

Environmental intelligence (19 October 2026, shell v41): catch details retain current conditions and add a collapsed Previous 72 hours panel. It reads owner-protected event-relative histories and labels missing/partial data. V2 snapshots supersede V1 for display only; original V1 data remains saved. Backend includes daily shared provider history, 3/6/12/24/48/72-hour summaries, astronomy and estimated GEBCO depth; no calibrated prediction model is deployed. Optional watch trip settings remember anglers and active lines without extra catch steps. See private development docs/ENVIRONMENTAL_INTELLIGENCE.md and docs/MARINE_INTEGRATION.md for provenance, limitations and hardware integration.

Trip movement review (22 October 2026, shell v48): Trips now use individual cards with chronological activity timelines, fishing/travel/unclassified shares, five-minute GPS speed ranges and averages, and expandable recording feedback and interval logs. Blank chart areas mean no saved samples. Unclassified time is broken down by recorded reason, including GPS gaps, app-resume gaps and launch exclusions. Saved detector settings appear per trip; classification coverage is not an accuracy score. Existing historical labels and watch thresholds are preserved. See `docs/TRIP_MOVEMENT_REVIEW.md` in the development workspace for the recent drive-test assessment.

Trip charts (23 October 2026, shell v49): tap or keyboard-select a timeline interval to show its exact times and label. Each trip displays classification coverage, its largest unknown cause and proportional gap-reason bars without expanding details. On small screens the speed chart scrolls horizontally to retain readable labels. Updated watch corrections hold the user's explicit activity label for ten minutes during GPS loss; missing GPS returns to unknown at expiry. Historical totals are preserved.

Session productivity (23 October 2026, shell v50): each trip displays saved fishing sessions with duration, catches, species, catches/hour and available angler/line effort rates. Zero-catch sessions are retained. The spot comparison groups session location anchors within 30 metres of fixed unnamed spots, separately for Shore/Offshore. It weights rates by all eligible fishing seconds, including zero-catch sessions. Locations without evidence remain unlocated; drifting sessions may extend beyond their anchor. Database triggers maintain session records when trips or late catches sync. Existing saved intervals are backfilled; no new watch build is required for this storage feature.

Layout cleanup (24 October 2026, shell v51): five destinations—Map, Species, Days, Trips and Spots—with compact shared controls and labelled mobile navigation. Spot comparison has a dedicated page. Trips show essential metrics first; sessions, full totals and GPS recording details expand without losing content. Map options group chart style and colouring. Day catch lists and trip panels preserve expansion across background refresh. Species filters no longer open a profile automatically; use Read about this species or a species row. Catch dialogs separate the primary record from GPS metadata and group previous-weather history beneath the observation/update actions. All existing content, measurements, profiles, sources and forms remain available. See docs/JOURNAL_LAYOUT.md in the development workspace.

Minimal view (24 October 2026, shell v52): removed repeated descriptions, general footnotes and help paragraphs. Larger species illustrations, simple page labels, proportional trip-time bars and concise spot/session cards lead the interface. Scientific names and references remain in the species guides; measurement sources and recorded effort expand on demand. Raw coordinates become a View on map action. Unavailable readings, estimate labels, real error/status messages and all existing forms remain intact.

Shell v56 requires sign-in after every fresh opening or reload. Sessions remain only in memory while the page is open; credentials are not stored by the app. Initial records load behind a small fish indicator. Updates apply on the next opening without interrupting active forms.

Shell v57 shows coordinates below spot names and opens their 20m anchor on the in-app map. On computers, click tabs to toggle up to two side-by-side views; double-click one to isolate it. Phones retain a single page. The persisted radius is now 20m (previously 30m); see docs/FISHING_SESSIONS.md for the migration audit.

Shell v58 uses full browser width on desktop, a larger map and two equal panes. Selecting a third tab replaces the right pane, retaining the left; double-click still isolates one view. View order follows selection order. Mobile remains single-page.

Shell v59 clarifies Refresh catch weather as modelled weather/history for the selected catch's time/location. Catch-specific observation entry is removed; use Days → Rate this day. Day ratings use matching SVG illustrations instead of emojis. Existing saved observations remain readable.

Shell v60 carries the fisherman's diary theme throughout: paper entries, small tape details, spot-note cards, a lined day-notes editor and matching SVG weather/rating illustrations. Data and interactions are unchanged.

Shell v61 extends scrapbook paper/index-card styling across all views and restores the faded fish background and heading artwork using current offline-cached PNG files. Shore/offshore artwork follows the style filter.

Shell v62 adds Home before Map with an introduction, goals, Garmin workflow and ten original fishing photographs presented as a scrapbook. It is the default page after login when no specific view is linked. Six tabs work on phones; desktop two-pane behavior remains. Web photos are optimized and included in the offline shell; source originals stay outside the published site.

Shell v63 adds the owner's actual photo stories and a bottom scrapbook album of 21 remaining selected photos. Use Previous/Next, keyboard arrows/Home/End, or horizontal swipes; vertical scrolling stays normal. Album photos cache as they are opened, without adding to the initial offline-shell download.

Shell v64 curates the Home story using the owner's exact selected originals, keeps the release sequence together and moves the blue santer below the opening. Eleven main photos and sixteen album pages retain uncropped scrapbook prints.

Shell v97 adds a private photo to each fishing day (Days → expand a day → Add day photo). Photos are shared across fishing-mode views of the same date, resized to JPEG up to 1600px and stored in the private fishing-day-photos bucket under the signed-in owner's UUID/date.jpg. Authenticated downloads create temporary in-memory blob URLs, cleared on sign-out; photos are never packaged or service-worker cached. Replace and Remove operate on that date's photo. Original image inputs are capped at 20 MB; unsupported formats report an error. Long Insights category charts scroll within their cards, with extra space for labels.

Shell v100 is the final presentation cleanup: shorter Home explanations, opt-in album playback, a clearer Density map tab, consistent card spacing and keyboard focus, and a simpler Insights comparison with advanced options collapsed. Enjoyment and Bite activity remain the only Insights day ratings. Day photos now reconcile additions, replacements and removals from other devices on refresh. Existing records, private photos, spot names and watch integration are preserved. Run the isolated WebKit checks across all six pages; set JOURNAL_SCREENSHOTS to a temporary directory for optional phone/desktop review screenshots.

Shell v101 makes both maps scroll-safe: ordinary mouse-wheel/parallel trackpad scrolling is left to the page, while touch pinch, trackpad pinch (Ctrl+wheel and Safari gesture events), keyboard and zoom buttons remain available. South Africa overview limits adapt to pane width as well as height, reset correctly when a wide pane shrinks, and use a regional pan boundary. Base tiles disable world wrapping.

Shell v102 smooths pinch zoom using fractional zoom levels and animation-frame easing rather than delayed whole-level steps. Touch pinch and zoom buttons support fractional levels; ordinary scrolling remains page scrolling and the regional zoom limit is retained. Reduced-motion preferences disable the easing.

Shell v103 explains the journal's personal research mission, limited fishing time, use of fish-finder technology and ten-year learning goal for a general audience. Home includes a field/unit guide checked against saved model data, separates API estimates from calculations and watch records, and preserves the photo collection. The album automatically cycles every five seconds while visible, with Previous/Next and swipe navigation and no Play/Pause button. Includes the pending fractional pinch-zoom smoothing fix.

Shell v104 starts both density maps at a 500 metre smoothing radius on each fresh opening or sign-in. The slider and automatic-radius option remain available.

Shell v105 adds the supplied Dusky Kob and Miss Lucy life-cycle artwork to Home and an eight-species illustrated field-guide gallery on Species. Matching species profiles include all nine individual field/life-cycle plates with full-size links. Small previews load lazily; full-size plates keep their original pixel dimensions. Original PNGs and future additions belong in `resources/species-studies/originals/`, outside the public package. Prepared site images are in `phone-journal/fish/studies/`. Dusky Kob plates are kept separate from the offshore Silver Kob entry.

Shell v106 removes all study artwork from Species and its profiles. Home displays only the lower Kob life-cycle panel as a wide, lazy-loaded banner. Two small Red Roman and Spotted Grunter previews remain at the end of the automatic album. Other artwork is archived outside the website, and no study images are precached at install time.

Shell v109 moves the 26 unchanged 160px fish previews out of JavaScript into independently cached, lazy-loaded image files. The main script shrinks from 823 KB to 160 KB. Unchanged Species counts retain their existing rows and decoded images. Home photos and full-size fish portraits load on demand instead of competing with app installation; cached artwork and versioned scripts render without waiting for the network.

Shell v110 adds Atlantic Bonito (Sarda sarda) to the offshore species list, filters, maps, Insights and guide. Its watch, companion, database and upload validation ID is atlantic_bonito; existing IDs are unchanged.

Shell v111 blends the supplied Kob field-study sheet behind the Home About and Mission notes with a single small decorative image. CSS masks soften its edges into the paper, and it remains non-interactive and outside installation precaching.

Shell v112 removes the enhanced Kob life-cycle banner, its section and the public image asset at the owner’s request. The separate field-sheet background doodles remain.

Shell v113 replaces the faded field-sheet backgrounds with a graphite Kob study on a taped, lined-paper sketchbook insert. The single 1000px image loads lazily and stays out of installation precaching.

Shell v114 places the taped Kob sketch directly below the opening letter in the left column, alongside the hero photo. On phones it follows the opening text.

Shell v115 adds three verbatim extracts from the owner’s Saltwater Pages fishing book, attributed with printed page numbers and PDF links. The complete original 48-page PDF (3.2 MB) is available to read or download on demand; only its small cover preview loads on Home. Neither PDF nor cover is installation-precached.

Shell v116 expands the Home parameter catalogue to cover catch GPS/species/length, all six daily ratings and notes, private day photos, trips, effort, sessions, movement, spots, optional instrument imports, estimates and source/record metadata. Checked against live Supabase tables and the saved JSON payload keys; optional and unavailable values are explicitly labelled. Existing catch and rating persistence was verified; no records or schema were changed.

Shell v117 removes side-by-side page selection. Every tab opens one full-width page on desktop and phone; old paired links open only their last requested page. Map/spot links also switch to a single page.

Shell v118 keeps Add photo and Write notes & ratings visible on each Days card outside the disclosure. Detailed catch/trip information and conditions remain collapsible, while saved photos can identify the day without expanding it. Existing private photo storage and rating saving are unchanged.

Shell v119 removes the Insights density map, overlay checkbox, smoothing controls and map initialization. The Insights species selector continues to filter every chart. Density on the dedicated Map page is unchanged.

Local shell v120 makes Days cards compact with distinct colour accents, small round photo thumbnails and tap-to-expand private photo viewing. Add photo and Notes & ratings stay visible. Website updates are now held locally until explicitly requested for publication.

Local shell v121 uses varied handwriting font stacks throughout Home, with uppercase hand-printed headings and different note/caption sizes. Device fonts avoid additional font downloads; exact letterforms depend on the viewer’s installed fonts. Other app pages retain their existing typography. Held locally pending publication instruction.

Local shell v122 prepares Insights for large spot collections: spot comparisons are sorted horizontal Top 10 rankings with complete results in expandable tables. Species breakdown uses a single-spot selector rather than plotting every spot/species pair. Held locally until publication is requested.

Local shell v123 folds each Home parameter category into a separate closed-by-default disclosure. Opening a category reveals its own table headers and original rows. All 89 parameters remain available. Held locally until publication is requested.

Local shell v124 gives the Home data guide a personal title and an accurate count: “89 details I save about my fishing”. Category and column titles use everyday language. Optional values are still explained. Held locally until publication is requested.

Local shell v125 moves the personal ten-year ambition quote to a prominent taped note at the top of Home, with the owner’s goal of enjoying fishing and letting skill speak for itself. Removes the duplicate quote from the lower goal section. Includes the pending Steyl Erasmus spelling correction. Held locally until publication is requested.

Local shell v126 simplifies the journal: shorter Home explanations, one workflow instead of repeated setup sections, optional book extracts and secondary photos, compact Species rows, a collapsible Map key and chart interpretations, optional enjoyment/bite charts, and persistent spot-name search. Keeps the opening ambition quote, taped sketch, complete book download, every photograph, all 89 parameters and all data-entry actions. No database changes. Held locally until publication is requested.

Shell v127 speeds repeat opening by serving the cached public HTML shell immediately with background refresh, and using cached vendor/config files without a network round trip. Home appears after owner authentication while catches/trips refresh, and skips hidden Days/Spots construction and private photo-list requests until needed. Auth and database responses remain uncached; no private records are written to the service worker cache.

Local shell v128 decouples Species from slow trip requests: the guide opens immediately after owner authentication, catches update as soon as their query finishes, and unknown counts remain placeholders instead of zero. Species skips hidden Days/Spots building and starts the first eight small previews eagerly when opened. Stale responses are still rejected by owner and generation. Held locally until publication is requested.

Local shell v129 improves mobile sign-in with 52px fields/buttons, 16px inputs to avoid iPhone focus zoom, password-manager attributes, email Next/password Go hints and a show-password button. The form stays hidden during saved-session restoration, failed attempts preserve entered credentials, duplicate submits are blocked, and errors use clearer messages. Owner checks and Supabase session persistence are unchanged. Held locally until publication is requested.

Shell v130 temporarily hides Insights using `data-insights="off"` on the HTML root. Its tab and Home link are hidden, direct #insights routes fall back to Home, and chart controls are not initialized. All Insights markup, styles, data functions and tests are retained; change the flag to `on` to restore. Includes pending Species loading and phone login improvements from v128–v129.


### Add a fish after the outing

Expand a day in Days and select **Add fish** beside its species summary.
The entry keeps that day fixed and automatically selects its trip when there is
only one; the date is shown in the form heading. Choose the
fishing type, species, catch date and time (shown in the journal timezone), and
length in cm if known. Tap the map, drag the pin or choose a recorded spot from the selected day; nearby
catches from that date are listed within 20 metres. Selecting a spot suggests the
midpoint of its first/last catch times (or the single catch time), which remains
editable. Opening Add fish from a day locks the entry to that day. Other days
never appear in the map or spot picker. Coordinates remain editable
when map tiles are unavailable. Optional fishing setup follows offshore/shore choices.

Select a recorded trip only when the catch time falls inside it. Linking a trip
updates its derived catch/session totals without adding fishing time. Leave it
unlinked if no completed trip is available. Catches use the regular archive and
conditions pipeline, with explicit journal-manual/map-selected provenance and no
fabricated watch GPS fix. Retrying unchanged entries reuses the same request ID.

Requires `20261110164754_manual_journal_catches.sql` in Supabase before publishing
shell v135. The browser uses its signed-in session to call the owner-checked RPC;
no service key or watch token is exposed. UI validation runs with the existing
WebKit runner using `JOURNAL_CHECK_SCRIPT=tests/phone_journal_manual_catch_test.js`
(use an absolute path). Database regression: `deno test --allow-read --allow-env
--allow-net tests/manual_journal_catches_test.js` with pinned PGlite 0.5.8.


### Correct a trip that ran too long

End and sync the watch trip first. Expand its day and choose **Adjust trip time**.
Select the trip, change its actual start/end, and review the duration preview.
Corrections stay within the original recording and cannot exclude logged catches.
The watch's original upload remains unchanged; an owner-only correction history
records each save. Fishing/travel/unknown totals and stored sessions are rebuilt
from clipped original intervals, and empty stale sessions are removed.

Both manual fish entry and trip adjustment review missing movement/terrain and
tackle before submitting. Choose the details you remember or **Skip missing
details and save**. Known fishing type carries over from the day/trip; fish entry
still lets you change it. Trip setup is an explicit journal annotation and does
not rewrite the original catch setups. Coordinate fields are hidden; use the map.

Shell v138 uses `20261111180600_trip_time_adjustments.sql`, now installed in
Supabase. Time corrections clip activity at exact timestamps; they do not scale
or reclassify the retained intervals. Speed summaries crossing a cut-off are
excluded from the corrected chart. Database tests run in isolated
PGlite, and the retained WebKit test script exercises both editor dialogs.


Shell v139 shows Adjust trip time on every day, including catch-only days.
If a completed trip has not synced, the dialog explains the missing recording
and offers Check for synced trip; it never manufactures effort from catches.
Trips spanning midnight can be opened from either affected day.


### Correct an individual fish

In Days, select a species chip. One catch opens its details; several catches open
a short time/length list. Choose a catch and **Edit fish** to correct species,
length, fishing type, movement/terrain and tackle. A synced trip fixes its linked
fishing type; the other fields remain editable. Date, GPS/location and collected
weather stay unchanged. Unknown details can stay unrecorded.

Green means length, explicit fishing type, valid movement/terrain and tackle are
recorded. Red means details are missing; text identifies them. A species summary
is green only when every catch is complete. Weather collection is separate.

Shell v140 fish editing uses `20261111200445_catch_corrections.sql`, installed on 12 November 2026.
Corrected values become the current archive values, while the first upload is
retained in `original_raw_payload` with an owner-only revision history. Watch and
manual-add retries compare that first upload and cannot revert a correction.
Size/weight and session species products refresh without changing trip effort.
Stale edits are rejected. Included in the shell v142 production release.


### Catch Points

Shell v142 adds Catch Points beside catch count and catches/fishing hour
on each day. It totals personal species points, with a transparent per-day
breakdown and full matrix in Days → Catch Points weights. Version 2 condenses the
owner's offshore ranking: Black Musselcracker 30, Red Steenbras 28, Cape Yellowtail
20, Miss Lucy 17, Geelbek 16, Kabeljou 15, Yellowbelly 14, Atlantic Bonito 11,
Santer 10, Carpenter 7, Mackerel 6, Scotsman 5, Dageraad 4, Hake 3, Red Roman 2,
Shark 1. Fifteen Red Roman equal one Black Musselcracker. High premium on the first two is deliberate; Santer stays above the
lower-value group. Duplicate mention of Cape Yellowtail is one species.

Points are summed per landed fish, not averaged or divided by effort. Fish length,
size status, record completeness, weather and enjoyment ratings are separate.
No-bite/setup records are excluded. Current style/species/date filters apply.
Unranked shore species are shown as unweighted, never silently worth zero;
partial totals state coverage. Totals recalculate from current corrected catches.
This feature stores no score in Supabase and changes no catch/trip data.
Tests: tests/phone_journal_catch_points_test.js (five numerical checks), plus
real WebKit day/header/filter/breakdown and six-width editor checks.


Shell v143: All fishing combines the recorded offshore and shore outing ratings. It reads and saves the same mode-specific Supabase history as the individual filters, with separate labelled statuses and editors for mixed days. It never creates an All fishing rating. Existing records remain unchanged. Regression: tests/phone_journal_rating_scopes_test.js.


Shell v144: removes timer/focus/visibility/network-triggered journal refreshes so the reading view remains stationary. Refresh remains available explicitly and after edits. All routes open before data loading finishes. Session restoration has a 12-second recovery message with an in-page retry button. Service worker precache versions match the HTML and navigation serves the installed shell rather than replacing its HTML independently. Private API responses remain uncached. Stability and rating regression: tests/phone_journal_stability_test.js.

Shell v145: Days fish chooser and catch details show ballpark estimated age for Red Steenbras, Red Roman, Carpenter, Miss Lucy, Santer and Dageraad, using documented population growth curves and total/fork-length conversions. Expand How age is estimated for a size–age matrix and sources. Unsupported species and lengths show unavailable. Estimates recalculate after edits and never modify recorded data. See docs/FISH_AGE_ESTIMATES.md in the source repository for methodology and tests.

Shell v146 aligns species catch-history length values with the Length heading. Includes the v145 estimated-age feature.

Shell v148: Manual catch entry can reuse locations from all recorded days or a chosen previous day using the map or spot dropdown. The catch date stays fixed; time suggestions and nearby catches remain scoped to that catch date and fishing type. Saved session spots are available on the map as well as in the dropdown.

Shell v149: Days adds estimated Competition Points next to Catch Points: biggest 2 × anglers fish per species, excluding undersized fish, then selected kg × represented species ÷ anglers. Expand its breakdown to review the selected fish or set the competition angler count (saved on this browser). Missing lengths/models mark the score partial. Catch details show estimated kg. Source methodology: docs/COMPETITION_POINTS.md in the development repository; regression tests/phone_journal_competition_test.js.

Shell v150: Days → Adjust trip offers Add trip manually when no completed trip is available. Enter local start/end, fishing type, anglers and active rods; an overnight checkbox supports the next day. Activity stays unknown unless Fishing time only is selected. Optional linking attaches only catches with no trip, within the entered times and mode on the registered watch; original catch payloads stay intact. The server rejects overlaps, enforces ownership and safe retries. Manual trips save across devices and feed effort and competition counts. Requires manual_journal_trips migration.

Manual trips with no classified activity show a display-only fishing/travel estimate and catches per fishing hour. The latest earlier trip of the same fishing type with at least 90% classified coverage supplies the proportions. Without one, the stated assumption is 80% fishing / 20% travel offshore, or all fishing for shore trips. Estimates do not alter saved activity or enter spot/session rankings.

Add Fish starts its spot browser on the selected catch day, with all-days and individual-day choices still available. Consecutive successful entries in the current signed-in page reuse species, length, coordinates and fishing setup, separately for shore and offshore. Catch time is entered afresh. Reusing unchanged setup requires confirmation; edits can replace it. Failed/cancelled entries do not replace the remembered defaults, which clear on sign-out.


## Download catches

In Days, expand a day and choose **Download** beside **Add fish**. Choose **This
day** or **All logged catches** to save a CSV for Excel or Numbers. Downloads
include all species and fishing types regardless of the page filters. They are
available after the journal has finished loading its catches.

Each fish has its species, length in cm (blank if unknown), local catch date and
time, fishing type, size status and available length-based age estimate. Times
include the journal time zone. Rows marked **Species total** and **Overall total**
at the end give fish, size, undersized and unknown-size counts. Filter **Row type**
to **Catch** when analysing individual fish so summary totals are not counted twice.
Size uses the journal's existing length benchmarks. Unknown lengths or missing
benchmarks remain unknown. Ages are approximate; unsupported species and lengths
outside the supported growth range show a reason instead of an invented age.
Exports are created in your browser for the signed-in owner, with no public link.

## Opening the journal

Saved sign-in sessions now restore through an explicit session read as well as
Auth notifications. Refresh-first events open the journal; duplicate events do
not rebuild an open page. Slow catch loading leaves the journal shell visible.
A stalled restore offers an in-page **Try again**, preserving entered credentials.
Owner checks and private database policies still apply.

The official vendored `@supabase/supabase-js` UMD bundle is pinned to 2.120.1.
It was copied from the npm distribution after verifying its registry SHA-512
integrity; its MIT license is in `vendor/SUPABASE-LICENSE`. Keep upstream bytes
intact (including whitespace inside its JavaScript strings).

## Removing a fish

Open an individual fish from the map or Days, choose **Remove fish**, then confirm
with **Remove fish**, or cancel with **Keep fish**. Confirmed removal excludes that
catch from the map, journal counts, points, species totals and downloads. An
**Undo removal** control restores the last removed fish during the current session.
The original archived record remains private, and retrying an original watch
upload cannot recreate a removed catch. Trip effort is retained.

The database migration `20261217130652_catch_removal.sql` introduces an
owner-checked removal/restore RPC and private request history. It was applied
before publishing this UI on 17 December 2026.
