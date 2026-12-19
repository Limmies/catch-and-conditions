"use strict";
const $ = (id) => document.getElementById(id);
const config = window.JOURNAL_CONFIG;
const species = {
  atlantic_bonito: ["Atlantic Bonito", "#287b91"],
  kabeljo: ["Kabeljou", "#176a47"],
  red_roman: ["Red Roman", "#bb483c"],
  red_steenbras: ["Red Steenbras", "#9e396c"],
  miss_lucy: ["Miss Lucy", "#7c4fa3"],
  geelbek: ["Geelbek", "#9b7014"],
  haai: ["Shark", "#546474"],
  carpenter: ["Carpenter", "#297a88"],
  santer: ["Santer", "#ce6130"],
  yellowbelly: ["Yellowbelly", "#88781a"],
  musselcracker: ["Black Musselcracker", "#3459a0"],
  hake: ["South African Hake", "#666743"],
  yellowtail: ["Cape Yellowtail", "#a38a24"],
  dageraad: ["Dageraad", "#bd592d"],
  scotsman: ["Scotsman", "#98733c"],
  sea_barbel: ["See Baber", "#637b73"],
  mackerel: ["Mackerel", "#267f86"],
  blacktail: ["Blacktail", "#9b987b"],
  belman: ["Belman", "#8b8b79"],
  galjoen: ["Galjoen", "#536761"],
  shad: ["Shad / Elf", "#41867b"],
  dusky_kob: ["Dusky Kob", "#648079"],
  spotted_grunter: ["Spotted Grunter", "#9a8355"],
  white_steenbras: ["White Steenbras", "#7b8175"],
  garrick: ["Garrick / Leervis", "#68875d"],
  zebra: ["Zebra / Wildeperd", "#7e7052"],
  white_musselcracker: ["White Musselcracker", "#788a66"],
};
// Species identity and captured fishing style are independent. Red Roman is shared.
const shoreOnlySpecies = new Set([
  "blacktail",
  "belman",
  "galjoen",
  "shad",
  "dusky_kob",
  "spotted_grunter",
  "white_steenbras",
  "garrick",
  "zebra",
  "white_musselcracker",
]);
const fishingModeLabels = { offshore: "Offshore", shore: "Shore", all: "All fishing" };
let fishingMode = "offshore";
try {
  const saved = localStorage.getItem("fishing-journal-mode");
  if (Object.hasOwn(fishingModeLabels, saved)) fishingMode = saved;
} catch { /* Private storage may be unavailable; default to Offshore. */ }
function recordFishingMode(record) {
  return record.fishing_mode ?? record.raw_payload?.fishing_mode ?? "offshore";
}
function matchesFishingMode(record) {
  return fishingMode === "all" || recordFishingMode(record) === fishingMode;
}
function modeSpeciesIds() {
  return Object.keys(species).filter((id) =>
    fishingMode === "all" ||
    (fishingMode === "shore"
      ? shoreOnlySpecies.has(id) || id === "red_roman"
      : !shoreOnlySpecies.has(id))
  );
}
function updateModeControls() {
  document.body.dataset.fishingMode = fishingMode;
  document.querySelectorAll("button[data-fishing-mode]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.fishingMode === fishingMode));
  });
  const selected = $("species").value;
  $("species").replaceChildren(new Option("All species", ""));
  for (const id of modeSpeciesIds()) $("species").add(new Option(species[id][0], id));
  if (modeSpeciesIds().includes(selected)) $("species").value = selected;
}
function setFishingMode(mode) {
  if (!Object.hasOwn(fishingModeLabels, mode)) return;
  fishingMode = mode;
  try {
    localStorage.setItem("fishing-journal-mode", mode);
  } catch { /* Preference only. */ }
  conditionsGeneration++;
  $("details").close();
  updateModeControls();
  render();
}
const dayColours = [
  "#176a47",
  "#7c4fa3",
  "#ce6130",
  "#3459a0",
  "#9b7014",
  "#bb483c",
  "#297a88",
  "#9e396c",
];
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]),
  );
const dateFormat = new Intl.DateTimeFormat("en-ZA", {
  timeZone: config.timezone,
  day: "numeric",
  month: "short",
  year: "numeric",
});
const timeFormat = new Intl.DateTimeFormat("en-ZA", {
  timeZone: config.timezone,
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});
const dayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: config.timezone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
function dayKey(value) {
  const parts = Object.fromEntries(
    dayFormat.formatToParts(new Date(value)).map((p) => [p.type, p.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
}
const dateLabel = (value) => dateFormat.format(new Date(value));
const timeLabel = (value) => timeFormat.format(new Date(value));
const nameOf = (c) => species[c.species_id]?.[0] || c.recorded_label || c.species_id;
// Small previews travel with the app shell: no separate download is needed.
// BEGIN GENERATED FISH PREVIEWS (tools/prepare_phone_images.py)
const fishPreviews = {
  atlantic_bonito: "fish/mobile/preview_atlantic_bonito.png",
  belman: "fish/mobile/preview_belman.png",
  blacktail: "fish/mobile/preview_blacktail.png",
  carpenter: "fish/mobile/preview_carpenter.png",
  dageraad: "fish/mobile/preview_dageraad.png",
  dusky_kob: "fish/mobile/preview_dusky_kob.png",
  galjoen: "fish/mobile/preview_galjoen.png",
  garrick: "fish/mobile/preview_garrick.png",
  geelbek: "fish/mobile/preview_geelbek.png",
  haai: "fish/mobile/preview_haai.png",
  hake: "fish/mobile/preview_hake.png",
  kabeljo: "fish/mobile/preview_kabeljo.png",
  mackerel: "fish/mobile/preview_mackerel.png",
  miss_lucy: "fish/mobile/preview_miss_lucy.png",
  musselcracker: "fish/mobile/preview_musselcracker.png",
  red_roman: "fish/mobile/preview_red_roman.png",
  red_steenbras: "fish/mobile/preview_red_steenbras.png",
  santer: "fish/mobile/preview_santer.png",
  scotsman: "fish/mobile/preview_scotsman.png",
  sea_barbel: "fish/mobile/preview_sea_barbel.png",
  shad: "fish/mobile/preview_shad.png",
  spotted_grunter: "fish/mobile/preview_spotted_grunter.png",
  white_musselcracker: "fish/mobile/preview_white_musselcracker.png",
  white_steenbras: "fish/mobile/preview_white_steenbras.png",
  yellowbelly: "fish/mobile/preview_yellowbelly.png",
  yellowtail: "fish/mobile/preview_yellowtail.png",
  zebra: "fish/mobile/preview_zebra.png",
};
// END GENERATED FISH PREVIEWS
function fishImage(id, large = false) {
  return species[id]
    ? `<img class="${large ? "fish-portrait" : "fish-thumb"}" src="${fishPreviews[id]}" alt="${
      esc(species[id][0])
    } illustration" data-species="${esc(id)}" loading="${large ? "eager" : "lazy"}" decoding="async" width="${large ? 320 : 64}" height="${
      large ? 220 : 46
    }">`
    : "";
}
function upgradeFishPortrait(id) {
  const portrait = $("detail-body").querySelector(".fish-portrait");
  if (!portrait || !species[id]) return;
  const full = new Image();
  // Keep the embedded preview visible until the sharper full image has decoded.
  full.onload = () => {
    if (portrait.isConnected) portrait.src = full.src;
  };
  full.src = new URL(
    `fish/mobile/${id}.${fishPreviews[id]?.endsWith(".png") ? "png" : "jpg"}`,
    document.baseURI,
  ).href;
}
let client,
  session,
  catches = [],
  catchesLoaded = false,
  trips = [],
  map,
  markers,
  mapSignature = null,
  visible = [],
  loadGeneration = 0,
  conditionsGeneration = 0,
  lastRefreshAt = 0;
let dayPalette = new Map();
function message(text, error = false, kind = "load") {
  $("status").classList.remove("is-loading");
  $("status").dataset.kind = kind;
  $("status").textContent = text;
  $("status").classList.toggle("error", error);
}
function finishLoginRestore() {
  $("login").removeAttribute("data-restoring");
  $("login-button").disabled = !client || $("login-form").getAttribute("aria-busy")==="true";
}
function hideLoginPassword() {
  $("password").type = "password";
  $("login-password-toggle").textContent = "Show";
  $("login-password-toggle").setAttribute("aria-pressed", "false");
}
function loginMessage(text, error = false) {
  $("login").removeAttribute("data-restoring");
  $("login-status").textContent = text;
  $("login-status").classList.toggle("error", error);
}
function resetPrivateView() {
  resetCatchDownload();
  resetFishRemoval();
  resetManualCatch();
  manualCatchDefaults.clear();
  resetTripEditor();
  resetFishEditor();
  resetDayPhotos();
  $("spot-search").value = "";
  resetInsights();
  loadGeneration++;
  conditionsGeneration++;
  dayRatingEpoch++;
  dayRatingRows.clear();
  dayRatingLoad = "loading";
  catches = [];
  catchesLoaded = false;
  trips = [];
  visible = [];
  dayPalette.clear();
  sessionSpotLabels.clear();
  focusedSpot = null;
  spotLayer = null;
  mapSummaryLayer = null;
  mapViewMode = "catches";
  densityLayer = null;
  densityModel = null;
  densityRadius = 500;
  $("density-enabled").checked = true;
  $("density-controls").hidden = true;
  if (map) map.remove();
  map = null;
  markers = null;
  mapSignature = null;
  $("map").replaceChildren();
  for (
    const id of [
      "totals",
      "days",
      "detail-body",
      "legend",
      "map-view-summary",
      "trip-summary",
      "spot-productivity",
      "trip-status",
    ]
  ) $(id).replaceChildren();
  for (const id of ["catch-count", "species-count", "day-count"]) {
    $(id).textContent = "0";
  }
  $("details").close();
  $("journal").hidden = true;
  $("login").hidden = false;
  $("signout").hidden = true;
  $("password").value = "";
  $("refresh").disabled = false;
  $("app-loading").hidden = true;
  $("login-form").removeAttribute("aria-busy");
  finishLoginRestore();
  hideLoginPassword();
  loginMessage("Sign in to open your fishing journal.");
  lastRefreshAt = 0;
}
async function setSession(next) {
  if (!next) {
    const hadPrivateView=!!session||!$("journal").hidden;
    session = null;
    if(hadPrivateView)resetPrivateView();
    else {
      const restoring=$("login").hasAttribute("data-restoring");
      $("login").hidden=false;$("app-loading").hidden=true;$("signout").hidden=true;
      finishLoginRestore();
      if(restoring)loginMessage("Sign in to open your fishing journal.");
    }
    return;
  }
  if (config.ownerId && next.user.id !== config.ownerId) {
    session = null;
    resetPrivateView();
    await client.auth.signOut({ scope: "local" });
    loginMessage("This account is not the owner of this fishing journal.", true);
    return;
  }
  const sameOwner=session?.user.id===next.user.id;
  const wasHidden=$("journal").hidden;
  session = next;
  $("login").hidden = true;
  $("password").value = "";
  // Open every page immediately; slow data requests must not hide the app.
  $("app-loading").hidden = true;
  $("journal").hidden = false;
  $("signout").hidden = false;
  finishLoginRestore();
  $("login-status").textContent="";$("login-status").classList.remove("error");
  // Refresh events can arrive before INITIAL_SESSION. Always repair the view,
  // while leaving an already open journal and unsaved forms in place.
  if(sameOwner&&!wasHidden)return;
  route();
  if(!sameOwner||!catchesLoaded)await refreshJournal();
  if (session?.user.id !== next.user.id) return;
  $("app-loading").hidden = true;
  $("journal").hidden = false;
  $("signout").hidden = false;
  route();
  requestAnimationFrame(() => {
    map?.invalidateSize({ pan: false });
    fitMap();
  });
}
// Deduplicate by archive identity, never coordinates: several real catches may share a spot.
function uniqueRecords(rows) {
  const seen = new Set();
  return rows.filter((row) => {
    const key = row.archive_id ||
      (row.catch_id
        ? `${row.device_id}:${row.catch_id}`
        : row.watch_trip_id
        ? `${row.device_id}:${row.watch_trip_id}`
        : row);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
// Both record types share pagination and refresh lifecycle, but fail independently.
async function readRecords(
  table,
  columns,
  timeColumn,
  kind,
  owner,
  generation,
) {
  const all = [];
  const pageSize = 500;
  for (let offset = 0;; offset += pageSize) {
    const { data, error } = await client.from(table).select(columns)
      .eq("record_kind", kind).eq("owner_id", owner)
      .order(timeColumn, { ascending: false }).order("archive_id", {
        ascending: false,
      })
      .range(offset, offset + pageSize - 1);
    if (generation !== loadGeneration || !session) return null;
    if (error) throw error;
    all.push(...data);
    if (data.length < pageSize) return uniqueRecords(all);
  }
}
function acceptCatchRecords(records, owner, generation) {
  if (!records || generation !== loadGeneration || session?.user.id !== owner) return;
  catches = records;
  catchesLoaded = true;
  dayPalette = new Map([...new Set(catches.map((c) => dayKey(c.caught_at)))].sort().map((day, i) => [day, dayColours[i % dayColours.length]]));
  render();
}
async function refreshJournal() {
  if (!session || $("refresh").disabled) return;
  const generation = ++loadGeneration;
  const owner = session.user.id;
  void refreshDayRatings(owner, generation);
  if (selectedPages()[0] === "diary") void loadDayPhotos({ refresh: true });
  else if (dayPhotoState !== "loading") dayPhotoState = "idle";
  $("refresh").disabled = true;
  message("Refreshing…");
  $("status").classList.add("is-loading");
  try {
    const [catchResult, tripResult] = await Promise.allSettled([
      readRecords(
        "fishing_catches",
        "archive_id,device_id,watch_trip_id,catch_id,species_id,recorded_label,caught_at,gps_at,latitude,longitude,gps_quality,position_method,tackle_method,received_at,fishing_mode,raw_payload,journal_revision",
        "caught_at",
        "catch",
        owner,
        generation,
      ).then((records) => { acceptCatchRecords(records, owner, generation); return records; }),
      readRecords(
        "fishing_trips",
        "archive_id,device_id,watch_trip_id,started_at,ended_at,recorded_started_at,recorded_ended_at,journal_setup,fishing_seconds,travelling_seconds,unclassified_seconds,raw_payload,fishing_mode,fishing_sessions(archive_id,session_number,started_at,ended_at,fishing_seconds,catch_count,no_bite_count,species_counts,angler_seconds,line_seconds,latitude,longitude,location_source,spot_archive_id,fishing_spots(archive_id,name,latitude,longitude,created_at))",
        "started_at",
        "trip",
        owner,
        generation,
      ),
    ]);
    if (generation !== loadGeneration || !session) return;
    if (tripResult.status === "fulfilled") {
      trips = tripResult.value.filter((t) => t.ended_at);
    }
    render();
    if (catchResult.status === "rejected") {
      message(
        "Catches could not refresh. Previously loaded records remain available. Try Refresh when connected.",
        true,
      );
    } else if ($("status").dataset.kind !== "filter") message("");
    $("trip-status").textContent = tripResult.status === "rejected"
      ? "Trips could not refresh. Previously loaded trips remain available. Try Refresh when connected."
      : trips.length
      ? ""
      : "No completed trips uploaded yet. Start and end a trip on your watch, then leave the app open to sync.";
    if (
      catchResult.status === "fulfilled" && tripResult.status === "fulfilled"
    ) {
      $("updated").textContent = `Updated ${timeLabel(new Date())}`;
      lastRefreshAt = Date.now();
    }
  } finally {
    if (generation === loadGeneration) {
      $("refresh").disabled = false;
      $("status").classList.remove("is-loading");
    }
  }
}

function filtered() {
  return catches.filter((c) => {
    const day = dayKey(c.caught_at);
    return matchesFishingMode(c) && (!$("species").value || c.species_id === $("species").value) &&
      (!$("from").value || day >= $("from").value) &&
      (!$("to").value || day <= $("to").value);
  });
}
function colourOf(c) {
  return species[c.species_id]?.[1] || "#11543e";
}
function render() {
  visible = filtered();
  $("filter-summary").textContent = `${species[$("species").value]?.[0] || "All species"} · ${
    $("from").value || $("to").value
      ? `${$("from").value || "Start"} to ${$("to").value || "End"}`
      : "All dates"
  }`;
  $("filter-species-info").hidden = !$("species").value;
  $("catch-count").textContent = visible.length;
  $("species-count").textContent = new Set(visible.map((c) => c.species_id)).size;
  $("day-count").textContent = new Set(visible.map((c) => dayKey(c.caught_at))).size;
  $("empty").hidden = !catchesLoaded || !selectedPages().some((
    key,
  ) => (key === "totals" || (key === "map" && mapViewMode === "catches"))) || visible.length > 0;
  $("empty").textContent = catches.length
    ? "No catches match these filters."
    : "No catches yet. Save one on your watch and sync it to see it here.";
  if ($("from").value && $("to").value && $("from").value > $("to").value) {
    message("The start date must be before the end date.", true, "filter");
  } else if ($("status").dataset.kind === "filter") message("");
  renderTotals();
  renderTrips();
  if (!$("journal").hidden && !$("map-page").hidden) renderMap();
  if (!$("journal").hidden && !$("insights-page").hidden) renderInsights();
}

function durationLabel(seconds) {
  const whole = Math.max(0, Math.round(seconds));
  if (whole < 60) return `${whole}s`;
  const minutes = Math.floor(whole / 60);
  if (minutes < 60) return `${minutes}m`;
  return `${Math.floor(minutes / 60)}h${minutes % 60 ? ` ${minutes % 60}m` : ""}`;
}

function catchDistance(a, b) {
  if (
    ![a.latitude, a.longitude, b.latitude, b.longitude].every(Number.isFinite)
  ) return null;
  const radians = (value) => value * Math.PI / 180;
  const angle = Math.sin(radians(b.latitude - a.latitude) / 2) ** 2 +
    Math.cos(radians(a.latitude)) * Math.cos(radians(b.latitude)) *
      Math.sin(radians(b.longitude - a.longitude) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, angle))));
}
// Estimates are display-only: keep archived activity and spot/session rates intact.
function tripTimeBreakdown(t) {
  const total = Math.max(0, (Date.parse(t.ended_at) - Date.parse(t.started_at)) / 1000);
  const intervals = tripIntervals(t);
  const seconds = mode => intervals.filter(s => s.mode === mode)
    .reduce((sum, s) => sum + s.ended_at - s.started_at, 0);
  const hasSegments = intervals.some(s => s.mode !== "unclassified");
  const fishing = hasSegments ? seconds("fishing") : Number(t.fishing_seconds || 0);
  const travelling = hasSegments ? seconds("travelling") : Number(t.travelling_seconds || 0);
  if (fishing > 0 || travelling > 0 || t.raw_payload?.capture_source !== "journal_manual") {
    return {fishing, travelling, unclassified: Math.max(0, total - fishing - travelling), estimate: null};
  }
  const previous = trips.filter(p => p.archive_id !== t.archive_id &&
    recordFishingMode(p) === recordFishingMode(t) && Date.parse(p.ended_at) <= Date.parse(t.started_at) &&
    Number(p.fishing_seconds) > 0 && Number(p.travelling_seconds) >= 0 &&
    Number(p.fishing_seconds) + Number(p.travelling_seconds) >=
      (Date.parse(p.ended_at) - Date.parse(p.started_at)) / 1000 * .9
  ).sort((a, b) => Date.parse(b.ended_at) - Date.parse(a.ended_at))[0];
  const share = previous ? Number(previous.fishing_seconds) /
    (Number(previous.fishing_seconds) + Number(previous.travelling_seconds)) :
    recordFishingMode(t) === "shore" ? 1 : .8;
  const estimatedFishing = Math.round(total * share);
  const basis = previous ? `Based on the fishing/travel proportions of ${dateLabel(previous.started_at)}.` :
    recordFishingMode(t) === "shore" ? "Assumes the shore trip was spent fishing; no comparable previous trip is available." :
    "Assumes 80% fishing and 20% travelling; no comparable previous trip is available.";
  return {fishing: estimatedFishing, travelling: total - estimatedFishing, unclassified: 0,
    estimate: `Estimated split and catch rate. ${basis} Exact fishing stops are unknown. Original activity stays unclassified.`};
}
function tripMetrics(t) {
  const total = Math.max(
    0,
    (new Date(t.ended_at) - new Date(t.started_at)) / 1000,
  );
  const segments = tripIntervals(t);
  const breakdown = tripTimeBreakdown(t);
  const {fishing, travelling} = breakdown;
  const all = catches.filter((c) =>
    c.device_id === t.device_id && c.watch_trip_id === t.watch_trip_id &&
    recordFishingMode(c) === recordFishingMode(t)
  ).sort((a, b) =>
    new Date(a.caught_at) - new Date(b.caught_at) ||
    a.catch_id.localeCompare(b.catch_id, undefined, { numeric: true })
  );
  const selected = all.filter((c) => !$("species").value || c.species_id === $("species").value);
  const fishingCatches =
    selected.filter((c) =>
      (breakdown.estimate ? new Date(c.caught_at) >= new Date(t.started_at) &&
        new Date(c.caught_at) <= new Date(t.ended_at) : segments.some((s) =>
        s.mode === "fishing" && new Date(c.caught_at) / 1000 >= s.started_at &&
        (new Date(c.caught_at) / 1000 < s.ended_at ||
          (s.ended_at === new Date(t.ended_at) / 1000 &&
            new Date(c.caught_at) / 1000 === s.ended_at))
      )
    )).length;
  let sessions = 0, lastFishingEnd = null, anglerHours = 0, lineHours = 0, knownEffort = true;
  const settings = [...(t.raw_payload?.effort_settings || [])].sort((a, b) => a.at - b.at);
  for (const segment of segments) {
    if (segment.mode !== "fishing" || segment.ended_at <= segment.started_at) continue;
    if (lastFishingEnd !== segment.started_at) sessions++;
    lastFishingEnd = segment.ended_at;
    const boundaries = [
      segment.started_at,
      ...settings.filter((e) => e.at > segment.started_at && e.at < segment.ended_at).map((e) =>
        e.at
      ),
      segment.ended_at,
    ];
    for (let i = 1; i < boundaries.length; i++) {
      const effort = settings.filter((e) => e.at <= boundaries[i - 1]).at(-1);
      if (!effort || !Number.isFinite(effort.anglers) || !Number.isFinite(effort.active_lines)) {
        knownEffort = false;
        continue;
      }
      const hours = (boundaries[i] - boundaries[i - 1]) / 3600;
      anglerHours += hours * effort.anglers;
      lineHours += hours * effort.active_lines;
    }
  }
  let distance = 0, validPairs = 0;
  for (let i = 1; i < all.length; i++) {
    const km = catchDistance(all[i - 1], all[i]);
    if (km !== null) {
      distance += km;
      validPairs++;
    }
  }
  return {
    total,
    fishing,
    travelling,
    unclassified: breakdown.unclassified,
    estimate: breakdown.estimate,
    count: selected.length,
    fishingCatches,
    sessions,
    automatic: t.raw_payload?.movement_algorithm === "watch-movement-v1",
    anglerRate: knownEffort && anglerHours > 0 ? fishingCatches / anglerHours : null,
    lineRate: knownEffort && lineHours > 0 ? fishingCatches / lineHours : null,
    rate: fishing > 0 ? fishingCatches / (fishing / 3600) : null,
    distance: validPairs ? distance : null,
    averageDistance: validPairs ? distance / validPairs : null,
  };
}
// Keep saved intervals and unknown gaps distinct; never infer fishing across a gap.
const tripReasonLabels = {
  gps_gap: "GPS signal / quality gap",
  app_resume_gap: "App restart / recording gap",
  app_inactive: "App stopped",
  pre_departure: "Waiting near the start",
  launch_return: "Returned near the start",
  intermediate_speed: "Between speed thresholds",
  segment_capacity: "Activity log full",
  legacy_trip_resume: "Older trip resumed",
};
function tripIntervals(t) {
  const start = Date.parse(t.started_at) / 1000, end = Date.parse(t.ended_at) / 1000;
  let cursor = start;
  const result = [];
  for (
    const s of [...(t.raw_payload?.activity_segments || [])].sort((a, b) =>
      a.started_at - b.started_at
    )
  ) {
    if (!Number.isFinite(s.started_at) || !Number.isFinite(s.ended_at)) continue;
    const a = Math.max(cursor, s.started_at), b = Math.min(end, s.ended_at);
    if (b <= a) continue;
    if (a > cursor) {
      result.push({
        mode: "unclassified",
        started_at: cursor,
        ended_at: a,
        reason: "missing_interval",
      });
    }
    result.push({
      ...s,
      started_at: a,
      ended_at: b,
      mode: ["fishing", "travelling"].includes(s.mode) ? s.mode : "unclassified",
    });
    cursor = b;
  }
  if (cursor < end) {
    result.push({
      mode: "unclassified",
      started_at: cursor,
      ended_at: end,
      reason: "missing_interval",
    });
  }
  return result;
}
function tripVisuals(t, m) {
  if (m.estimate) return `<p class="small muted">No recorded activity timeline is available for this estimated split.</p>`;
  const intervals = tripIntervals(t), reasons = {};
  const label = (mode) =>
    mode === "fishing" ? "Fishing estimate" : mode === "travelling" ? "Travelling" : "Unclassified";
  const clock = (seconds) => timeLabel(new Date(seconds * 1000));
  const start = Date.parse(t.started_at) / 1000;
  const timeline = intervals.map((s) => {
    const title = `${clock(s.started_at)}–${clock(s.ended_at)} · ${label(s.mode)} · ${
      durationLabel(s.ended_at - s.started_at)
    } · ${tripReasonLabels[s.reason] || "Recorded interval"}`;
    if (s.mode === "unclassified") {
      reasons[s.reason || "unknown"] = (reasons[s.reason || "unknown"] || 0) + s.ended_at -
        s.started_at;
    }
    return `<button type="button" class="trip-band ${s.mode}" style="width:${
      m.total > 0 ? (s.ended_at - s.started_at) / m.total * 100 : 0
    }%" title="${esc(title)}" aria-label="${esc(title)}" aria-pressed="false" data-trip-interval="${
      esc(title)
    }"></button>`;
  }).join("");
  const shift=(new Date(t.started_at)-new Date(t.recorded_started_at||t.started_at))/1000;
  const bins = (t.raw_payload?.movement?.bins || []).filter(b=>Array.isArray(b)&&b.length===10&&b.every(Number.isFinite)&&b[6]>0&&b[1]>=shift&&b[2]<=shift+m.total).map(b=>{const copy=[...b];copy[1]=b[1]-shift;copy[2]=b[2]-shift;return copy;});
  const maxSpeed = Math.max(20, ...bins.map((b) => b[4] * .036));
  const x = (seconds) => 38 + seconds / Math.max(1, m.total) * 640;
  const y = (speed) => 112 - speed / maxSpeed * 90;
  const params = t.raw_payload?.movement_parameters;
  const speedChart = bins.length
    ? `<figure class="trip-speed"><figcaption>Speed <span class="muted">km/h</span></figcaption><svg viewBox="0 0 700 140" role="img" aria-label="GPS speed ranges over this trip. Blank areas have no saved speed samples.">
    ${
      [0, params?.slow_kmh, params?.fast_kmh].filter(Number.isFinite).map((v) =>
        `<path d="M38 ${y(v)}H678" class="speed-guide"/><text x="2" y="${y(v) + 4}">${v}</text>`
      ).join("")
    }
    ${
      bins.map((b) =>
        `<path class="speed-range" d="M${x((b[1] + b[2]) / 2)} ${y(b[3] * .036)}V${
          y(b[4] * .036)
        }"><title>${esc(clock(start + b[1]))}–${esc(clock(start + b[2]))}: ${
          (b[3] * .036).toFixed(1)
        }–${(b[4] * .036).toFixed(1)} km/h; ${
          b[6]
        } samples</title></path><circle class="speed-average" cx="${x((b[1] + b[2]) / 2)}" cy="${
          y(b[5] / b[6] * .036)
        }" r="3"/>`
      ).join("")
    }
    <text x="38" y="134">${
      esc(timeLabel(t.started_at))
    }</text><text x="678" y="134" text-anchor="end">${
      esc(timeLabel(t.ended_at))
    }</text><text x="678" y="15" text-anchor="end">Peak ${
      (Math.max(...bins.map((b) => b[4] * .036))).toFixed(1)
    } km/h</text></svg></figure>`
    : '<p class="small muted">No GPS speed history.</p>';
  const reasonList = Object.entries(reasons).sort((a, b) => b[1] - a[1]);
  const feedback = [];
  if (reasons.app_resume_gap || reasons.app_inactive) {
    feedback.push(
      "Recording was interrupted. Keep the watch app open for the whole trip; speed settings cannot recover time while it was stopped.",
    );
  }
  if (reasons.gps_gap) {
    feedback.push(
      "GPS gaps occurred. Outdoors, keep a clear view of the sky. If you know you are fishing, use Correct last activity on the updated watch build: your label holds for ten minutes even without GPS. Unobserved time stays unknown.",
    );
  }
  if (reasons.pre_departure || reasons.launch_return) {
    feedback.push("Time near the starting point is deliberately excluded from automatic fishing.");
  }
  if (m.automatic) {
    feedback.push(
      "Low speed is a fishing estimate: a car stop or time indoors can look similar. Use a watch activity correction when needed.",
    );
  }
  return `<div class="trip-visuals"><p class="trip-chart-title">Activity</p><div class="trip-timeline" role="group" aria-label="Activity timeline from ${
    esc(timeLabel(t.started_at))
  } to ${
    esc(timeLabel(t.ended_at))
  }; details follow below">${timeline}</div><p class="trip-selection" role="status"></p><div class="trip-time-axis"><span>${
    esc(timeLabel(t.started_at))
  }</span><span>${esc(timeLabel(t.ended_at))}</span></div>
    <dl class="trip-time-totals">${
    [["fishing", "Fishing estimate", m.fishing], ["travelling", "Travelling", m.travelling], [
      "unclassified",
      "Unclassified",
      m.unclassified,
    ]].map(([mode, name, value]) =>
      `<div><dt><i class="${mode}"></i>${name}</dt><dd>${durationLabel(value)} <small>${
        m.total ? Math.round(value / m.total * 100) : 0
      }%</small></dd></div>`
    ).join("")
  }</dl>
    <div class="trip-recording-health"><div><strong>${
    m.total ? Math.round((m.fishing + m.travelling) / m.total * 100) : 0
  }% classified</strong><span class="small muted">Recorded coverage</span></div><div class="trip-coverage-track"><span style="width:${
    Math.min(100, m.total ? (m.fishing + m.travelling) / m.total * 100 : 0)
  }%"></span></div>${
    reasonList.length
      ? `<p class="small">Largest gap: <strong>${
        esc(tripReasonLabels[reasonList[0][0]] || "No classification recorded")
      }</strong> · ${durationLabel(reasonList[0][1])}</p><div class="trip-reason-chart">${
        reasonList.map(([reason, seconds]) =>
          `<div><span>${
            esc(tripReasonLabels[reason] || "No classification recorded")
          }</span><span class="trip-reason-track"><i style="width:${
            seconds / Math.max(1, ...reasonList.map((r) => r[1])) * 100
          }%"></i></span><strong>${durationLabel(seconds)}</strong></div>`
        ).join("")
      }</div>`
      : '<p class="small">No unclassified intervals recorded.</p>'
  }</div>
    ${speedChart}<details class="trip-diagnostics"><summary>Recording feedback &amp; activity log</summary><p>${
    m.total ? Math.round((m.fishing + m.travelling) / m.total * 100) : 0
  }% of trip time classified. This measures classification coverage, not accuracy.</p>
    ${
    reasonList.length
      ? `<h4>Why time is unclassified</h4><dl class="trip-reasons">${
        reasonList.map(([reason, seconds]) =>
          `<div><dt>${esc(tripReasonLabels[reason] || "No classification recorded")}</dt><dd>${
            durationLabel(seconds)
          }</dd></div>`
        ).join("")
      }</dl>`
      : ""
  }
    ${feedback.map((text) => `<p class="small">${esc(text)}</p>`).join("")}
    ${
    params
      ? `<p class="small muted">Saved settings: below ${esc(params.slow_kmh)} km/h for ${
        esc(params.fishing_seconds)
      }s → fishing estimate; above ${esc(params.fast_kmh)} km/h for ${
        esc(params.travel_seconds)
      }s → travel. Sampling every ${esc(params.sample_seconds)}s; GPS gap limit ${
        esc(params.gap_seconds)
      }s. Median smoothing also delays transitions.</p>`
      : ""
  }
    <ol class="trip-activity-log">${
    intervals.map((s) =>
      `<li><span>${esc(clock(s.started_at))}–${esc(clock(s.ended_at))}</span><strong>${
        label(s.mode)
      }</strong><span>${durationLabel(s.ended_at - s.started_at)} · ${
        esc(
          tripReasonLabels[s.reason] ||
            (s.classification_source === "manual" ? "Watch correction" : "Recorded activity"),
        )
      }</span></li>`
    ).join("")
  }</ol></details></div>`;
}
$("trip-rows").addEventListener("click", (event) => {
  const button = event.target.closest("[data-trip-interval]");
  if (!button) return;
  const panel = button.closest(".trip-visuals");
  panel.querySelectorAll("[data-trip-interval]").forEach((b) =>
    b.setAttribute("aria-pressed", String(b === button))
  );
  panel.querySelector(".trip-selection").textContent = button.dataset.tripInterval;
});
let sessionSpotLabels = new Map();
function storedSessions(t) {
  return [...(t.fishing_sessions || [])].filter((s) => s.fishing_seconds > 0).sort((a, b) =>
    a.session_number - b.session_number
  );
}
function sessionCatchCount(s) {
  const selected = $("species").value;
  return selected ? Number(s.species_counts?.[selected] || 0) : Number(s.catch_count || 0);
}
function sessionRate(s) {
  return sessionCatchCount(s) * 3600 / s.fishing_seconds;
}
function sessionSpotLabel(s) {
  return s.spot_archive_id
    ? sessionSpotLabels.get(s.spot_archive_id) || "Recorded spot"
    : "Location unavailable";
}
function spotPosition(s) {
  const anchor = s.fishing_spots;
  return anchor && Number.isFinite(anchor.latitude) && Number.isFinite(anchor.longitude)
    ? anchor
    : s;
}
function mapSpotAttributes(s) {
  const p = spotPosition(s);
  return `data-map-lat="${p.latitude}" data-map-lon="${p.longitude}" data-map-label="${
    esc(sessionSpotLabel(s))
  }"`;
}
function spotCoordinatesHTML(s) {
  const p = spotPosition(s);
  if (!Number.isFinite(p.latitude) || !Number.isFinite(p.longitude)) return "";
  return `<button type="button" class="spot-coordinates" ${mapSpotAttributes(s)} aria-label="Open ${
    esc(sessionSpotLabel(s))
  } at ${p.latitude.toFixed(5)}, ${p.longitude.toFixed(5)} on map">${p.latitude.toFixed(5)}, ${
    p.longitude.toFixed(5)
  }</button>`;
}
function sessionLocationHTML(s) {
  const p = spotPosition(s);
  if (!Number.isFinite(p.latitude) || !Number.isFinite(p.longitude)) {
    return '<span class="muted">No location saved</span>';
  }
  return `<button type="button" class="location-action" ${
    mapSpotAttributes(s)
  }><span aria-hidden="true">⌖</span> View on map →</button>`;
}
let focusedSpot = null;
let spotLayer = null;
function openSpotOnMap(latitude, longitude, label) {
  if (
    !session || !Number.isFinite(latitude) || !Number.isFinite(longitude) ||
    Math.abs(latitude) > 90 || Math.abs(longitude) > 180
  ) return;
  setMapView("spots");
  focusedSpot = { latitude, longitude, label };
  location.hash = "map";
  route();
  requestAnimationFrame(() => {
    if (!focusedSpot || !map) return;
    map.invalidateSize({ pan: false });
    if (spotLayer) map.removeLayer(spotLayer);
    spotLayer = L.circle([latitude, longitude], {
      radius: 20,
      color: "#285c4d",
      weight: 3,
      fillColor: "#285c4d",
      fillOpacity: .15,
    }).addTo(map);
    map.setView([latitude, longitude], 18, { animate: false });
    spotLayer.bindPopup(
      `<strong>${esc(label)}</strong><br>${latitude.toFixed(5)}, ${
        longitude.toFixed(5)
      }<br>20 m spot radius`,
    ).openPopup();
    $("map-page").scrollIntoView({ block: "start", behavior: "instant" });
  });
}
function sessionProductivityHTML(t) {
  const sessions = storedSessions(t);
  if (!sessions.length) {
    return '<section class="session-productivity"><h4>Fishing sessions</h4><p class="small muted">No recorded fishing sessions.</p></section>';
  }
  const highest = Math.max(1, ...sessions.map(sessionRate));
  return `<section class="session-productivity"><div class="session-section-heading"><h4>Sessions</h4><span class="small muted">${sessions.length} sessions</span></div><div class="session-cards">${
    sessions.map((s) => {
      const count = sessionCatchCount(s), rate = sessionRate(s);
      const entries = Object.entries(s.species_counts || {}).filter(([id]) =>
        !$("species").value || id === $("species").value
      );
      return `<article class="session-card"><header><div><h5>Session ${s.session_number}</h5><span class="small muted">${
        esc(timeLabel(s.started_at))
      }–${esc(timeLabel(s.ended_at))} · ${
        durationLabel(s.fishing_seconds)
      }</span></div><span class="session-spot-label">${
        esc(sessionSpotLabel(s))
      }</span></header><div class="session-rate"><strong>${
        rate.toFixed(1)
      }</strong><span>catches / hour</span><b>${count} ${
        count === 1 ? "catch" : "catches"
      }</b></div><div class="session-rate-track" aria-hidden="true"><i style="width:${
        rate / highest * 100
      }%"></i></div><p class="small session-species">${
        entries.length
          ? entries.map(([id, n]) => `${esc(species[id]?.[0] || id)} × ${n}`).join(" · ")
          : "No catches"
      }</p><div class="session-location">${sessionLocationHTML(s)}</div>${
        s.angler_seconds > 0 || s.line_seconds > 0 || s.no_bite_count
          ? `<details class="session-extra"><summary>Effort</summary><p class="small muted session-effort">${
            s.angler_seconds > 0
              ? (count * 3600 / s.angler_seconds).toFixed(1) + " / angler-hour"
              : "Angler effort unavailable"
          } · ${
            s.line_seconds > 0
              ? (count * 3600 / s.line_seconds).toFixed(1) + " / line-hour"
              : "Line effort unavailable"
          }${
            s.no_bite_count ? " · " + s.no_bite_count + " no-bite observations (not catches)" : ""
          }</p></details>`
          : ""
      }</article>`;
    }).join("")
  }</div></section>`;
}
// The cover reflects real catches in the current spot/date/species selection.
function leadingSpotSpecies(counts) {
  return Object.entries(counts || {}).filter(([id, count]) =>
    Object.hasOwn(species, id) && Number.isFinite(count) && count > 0
  )
    .sort(([a, ac], [b, bc]) =>
      bc - ac || species[a][0].localeCompare(species[b][0]) || a.localeCompare(b)
    );
}
function spotCoverHTML(counts) {
  const leaders = leadingSpotSpecies(counts);
  if (!leaders.length) {
    return `<div class="spot-cover" aria-hidden="true"><svg viewBox="0 0 300 120"><path d="M0 92q20-9 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0M0 105q20-7 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0M0 76l45-34 30 22 38-49 49 52 27-25 47 34 64-19M71 64l13-10 13 5M113 15l-8 23 16-4 13 12M235 76l20-9M225 23a9 9 0 1 0 18 0 9 9 0 1 0-18 0"/></svg></div>`;
  }
  const [id, count] = leaders[0];
  const tied = leaders.length > 1 && leaders[1][1] === count;
  const extension = fishPreviews[id]?.endsWith(".png") ? "png" : "jpg";
  return `<div class="spot-cover spot-cover-fish"><button type="button" class="spot-fish-link" data-profile="${
    esc(id)
  }" aria-label="Read about ${esc(species[id][0])}"><img class="spot-fish" src="fish/mobile/${
    esc(id)
  }.${extension}" alt="${
    esc(species[id][0])
  } illustration" width="640" height="240" loading="lazy"><span class="spot-fish-caption">${
    tied ? "Joint most caught" : "Most caught"
  } · ${esc(species[id][0])}</span></button></div>`;
}
function collectSpotProductivity(rows) {
  const spots = new Map();
  let unlocated = 0;
  for (const { trip } of rows) {
    for (const s of storedSessions(trip)) {
      if (!s.spot_archive_id) {
        unlocated++;
        continue;
      }
      if (!spots.has(s.spot_archive_id)) {
        spots.set(s.spot_archive_id, {
          session: s,
          count: 0,
          seconds: 0,
          sessions: 0,
          anglerSeconds: 0,
          lineSeconds: 0,
          knownAnglers: true,
          knownLines: true,
          lastVisit: s.ended_at || s.started_at,
          speciesCounts: {},
        });
      }
      const spot = spots.get(s.spot_archive_id);
      spot.count += sessionCatchCount(s);
      for (const [id, count] of Object.entries(s.species_counts || {})) {
        if (
          Object.hasOwn(species, id) && Number.isFinite(count) && count > 0 &&
          (!$("species").value || $("species").value === id)
        ) {
          spot.speciesCounts[id] = (spot.speciesCounts[id] || 0) + count;
        }
      }
      spot.seconds += s.fishing_seconds;
      spot.sessions++;
      const visit = s.ended_at || s.started_at;
      if (Date.parse(visit) > Date.parse(spot.lastVisit)) spot.lastVisit = visit;
      if (s.angler_seconds === null || s.angler_seconds === undefined) spot.knownAnglers = false;
      else spot.anglerSeconds += s.angler_seconds;
      if (s.line_seconds === null || s.line_seconds === undefined) spot.knownLines = false;
      else spot.lineSeconds += s.line_seconds;
    }
  }
  const ranked = [...spots.values()].sort((a, b) =>
    b.count / b.seconds - a.count / a.seconds || b.seconds - a.seconds
  );
  return { ranked, unlocated };
}
function showSpotRename(id) {
  if (!session) return;
  const saved = trips.flatMap(storedSessions).find((s) => s.spot_archive_id === id)?.fishing_spots;
  if (!saved) return;
  const owner = session.user.id, generation = ++conditionsGeneration;
  $("detail-label").textContent = "Rename spot";
  $("details").dataset.view = "spot-name";
  $("detail-body").innerHTML =
    `<form id="spot-name-form" class="spot-name-form"><label for="spot-name">Spot name</label><input id="spot-name" name="name" type="text" maxlength="80" autocomplete="off" value="${
      esc(saved.name || "")
    }" placeholder="${
      esc(sessionSpotLabels.get(id))
    }"><p class="small muted">Leave blank to use the original spot number.</p><div class="spot-name-actions"><button type="submit">Save name</button><button type="button" class="quiet" id="cancel-spot-name">Cancel</button></div><p id="spot-name-status" class="small" role="status"></p></form>`;
  if (!$("details").open) $("details").showModal();
  $("details").scrollTop = 0;
  const form = $("spot-name-form"), input = $("spot-name"), status = $("spot-name-status");
  const current = () =>
    generation === conditionsGeneration && session?.user.id === owner && form.isConnected &&
    $("details").open;
  $("cancel-spot-name").onclick = () => $("details").close();
  input.focus();
  form.onsubmit = async (event) => {
    event.preventDefault();
    if (!current() || form.dataset.saving) return;
    const name = input.value.trim() || null;
    if (name && [...name].length > 80) {
      status.textContent = "Use 80 characters or fewer.";
      return;
    }
    form.dataset.saving = "true";
    form.querySelector('[type="submit"]').disabled = true;
    status.textContent = "Saving…";
    try {
      const { data, error } = await client.from("fishing_spots").update({ name }).eq(
        "archive_id",
        id,
      ).eq("owner_id", owner).select("archive_id,name").single();
      if (error || !data || data.archive_id !== id) throw Error("save failed");
      if (session?.user.id !== owner) return;
      for (const trip of trips) {
        for (const s of storedSessions(trip)) {
          if (s.spot_archive_id === id && s.fishing_spots) s.fishing_spots.name = data.name;
        }
      }
      if (
        focusedSpot && focusedSpot.latitude === saved.latitude &&
        focusedSpot.longitude === saved.longitude
      ) {
        if (spotLayer) {
          map.removeLayer(spotLayer);
          spotLayer = null;
        }
        focusedSpot = null;
      }
      render();
      if (current()) $("details").close();
    } catch {
      if (current()) status.textContent = "Could not save the name. Please try again.";
    } finally {
      if (current()) {
        delete form.dataset.saving;
        form.querySelector('[type="submit"]').disabled = false;
      }
    }
  };
}
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-rename-spot]");
  if (button) showSpotRename(button.dataset.renameSpot);
});
document.addEventListener("contextmenu", (event) => {
  const title = event.target.closest(".spot-title");
  if (!title || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const card = title.closest("[data-spot-id]");
  if (!card || !session) return;
  event.preventDefault();
  showSpotRename(card.dataset.spotId);
});
function filterSpotCards() {
  const query = $("spot-search").value.trim().toLocaleLowerCase();
  const cards = [...$("spot-productivity").querySelectorAll(".spot-productivity-card")];
  let shown = 0;
  for (const card of cards) {
    const match = !query || card.querySelector(".spot-title").textContent.toLocaleLowerCase().includes(query);
    card.hidden = !match;
    if (match) shown++;
  }
  $("spot-search-status").textContent = query
    ? `${shown} of ${cards.length} spots${shown ? "" : " · try another name"}`
    : `${cards.length} ${cards.length === 1 ? "spot" : "spots"}`;
}
function renderSpotProductivity(rows) {
  const expanded = disclosureState($("spot-productivity"));
  const { ranked, unlocated } = collectSpotProductivity(rows);
  const maximum = Math.max(1, ...ranked.map((s) => s.count * 3600 / s.seconds));
  $("spot-productivity").innerHTML =
    `<p class="small muted spot-list-note">Ranked by catches per fishing hour · includes zero-catch sessions</p>${
      ranked.length
        ? `<div class="spot-productivity-list">${
          ranked.map((spot) =>
            `<article class="spot-productivity-card" data-spot-id="${
              esc(spot.session.spot_archive_id)
            }">${
              spotCoverHTML(spot.speciesCounts)
            }<div><button type="button" class="spot-title" title="View on map · Right-click to rename" ${
              mapSpotAttributes(spot.session)
            }>${esc(sessionSpotLabel(spot.session))}</button>${
              spotCoordinatesHTML(spot.session)
            }</div><div class="spot-productivity-rate"><strong>${
              (spot.count * 3600 / spot.seconds).toFixed(1)
            }</strong><span>catches / fishing hour</span><span class="spot-last-visit">Last visit ${
              esc(dateLabel(spot.lastVisit))
            }</span></div><details class="spot-details" data-disclosure="spot:${
              esc(spot.session.spot_archive_id)
            }"><summary>Spot details</summary><div class="spot-detail-content"><p class="spot-effort-summary">${spot.sessions} ${
              spot.sessions === 1 ? "session" : "sessions"
            } · ${durationLabel(spot.seconds)} fishing · ${spot.count} ${
              spot.count === 1 ? "catch" : "catches"
            }</p><button type="button" class="quiet spot-rename-touch" data-rename-spot="${
              esc(spot.session.spot_archive_id)
            }">Rename spot</button><dl class="spot-species-counts">${
              leadingSpotSpecies(spot.speciesCounts).map(([id, count]) =>
                `<div><dt><button type="button" class="fish-name-link" data-profile="${esc(id)}">${
                  esc(species[id][0])
                }</button></dt><dd>${count} ${count === 1 ? "catch" : "catches"}</dd></div>`
              ).join("")
            }</dl><div class="session-rate-track"><i style="width:${
              spot.count * 3600 / spot.seconds / maximum * 100
            }%"></i></div><div class="session-location">${sessionLocationHTML(spot.session)}</div>${
              (spot.knownAnglers && spot.anglerSeconds > 0) ||
                (spot.knownLines && spot.lineSeconds > 0)
                ? `<details class="spot-extra"><summary>Effort</summary><p class="small muted">${
                  spot.knownAnglers && spot.anglerSeconds > 0
                    ? (spot.count * 3600 / spot.anglerSeconds).toFixed(1) + " / angler-hour"
                    : "Angler effort unavailable"
                } · ${
                  spot.knownLines && spot.lineSeconds > 0
                    ? (spot.count * 3600 / spot.lineSeconds).toFixed(1) + " / line-hour"
                    : "Line effort unavailable"
                }</p></details>`
                : ""
            }</div></details></article>`
          ).join("")
        }</div>`
        : '<p class="small muted">No located fishing sessions match these dates and fishing style.</p>'
    }${
      unlocated
        ? `<p class="small muted">${unlocated} session${
          unlocated === 1 ? "" : "s"
        } without a location remain in the trip records and are excluded from spot rates.</p>`
        : ""
    }`;
  restoreDisclosures($("spot-productivity"), expanded);
  filterSpotCards();
}
function disclosureState(container) {
  return new Map(
    [...container.querySelectorAll("details[data-disclosure]")].map(
      (d) => [d.dataset.disclosure, d.open],
    ),
  );
}
function restoreDisclosures(container, state) {
  container.querySelectorAll("details[data-disclosure]").forEach((d) => {
    if (state.has(d.dataset.disclosure)) d.open = state.get(d.dataset.disclosure);
  });
}
function tripCardHTML(t, m) {
  const key = t.archive_id || t.device_id + ":" + t.watch_trip_id;
  const sessions = storedSessions(t);
  return `<tr><td colspan="8"><article class="trip-card"><details class="trip-record" data-disclosure="${
    esc(key)
  }:card"><summary class="trip-card-summary"><span><strong>${
    esc(dateLabel(t.started_at))
  }</strong><span class="small muted">${esc(fishingModeLabels[recordFishingMode(t)])} · ${
    esc(timeLabel(t.started_at))
  }–${esc(timeLabel(t.ended_at))}</span></span><span class="record-metrics"><span><b>${
    m.rate === null ? "—" : m.rate.toFixed(1)
  }</b> ${m.estimate ? "estimated " : ""}catches / fishing hour</span><span><b>${
    durationLabel(m.fishing)
  }</b> fishing</span></span></summary><p class="record-total"><strong>${
    durationLabel(m.total)
  }</strong> total trip${t.raw_payload?.capture_source==="journal_manual"?" · Added manually":""}</p>
    ${m.estimate ? `<p class="small muted">${esc(m.estimate)}</p>` : ""}
    <dl class="trip-at-a-glance"><div><dt>Fishing estimate</dt><dd>${
    durationLabel(m.fishing)
  }</dd></div><div><dt>Travelling</dt><dd>${
    durationLabel(m.travelling)
  }</dd></div><div><dt>Unclassified</dt><dd>${
    durationLabel(m.unclassified)
  }</dd></div><div><dt>Catches / fishing hour</dt><dd>${
    m.rate === null ? "—" : m.rate.toFixed(1)
  }</dd></div></dl>
    <div class="trip-time-strip" role="img" aria-label="Fishing ${
    esc(durationLabel(m.fishing))
  }, travelling ${esc(durationLabel(m.travelling))}, unclassified ${
    esc(durationLabel(m.unclassified))
  }">${
    [["fishing", m.fishing], ["travelling", m.travelling], ["unclassified", m.unclassified]].map((
      [mode, value],
    ) => `<span class="${mode}" style="width:${m.total > 0 ? value / m.total * 100 : 0}%"></span>`)
      .join("")
  }</div>
    <div class="trip-time-key" aria-hidden="true">${
    [["fishing", "Fishing", m.fishing], ["travelling", "Travelling", m.travelling], [
      "unclassified",
      "Unclassified",
      m.unclassified,
    ]].map(([mode, name, value]) =>
      `<span><i class="${mode}"></i>${name} <b>${
        m.total ? Math.round(value / m.total * 100) : 0
      }%</b></span>`
    ).join("")
  }</div>
    <div class="trip-outcomes"><span><strong>${m.count}</strong> catches</span><span><strong>${m.sessions}</strong> sessions</span></div>
    <details class="trip-disclosure" data-disclosure="${
    esc(key)
  }:sessions"><summary><span>Fishing sessions</span><span class="disclosure-count">${sessions.length} saved</span></summary>${
    sessionProductivityHTML(t)
  }</details>
    <details class="trip-disclosure" data-disclosure="${
    esc(key)
  }:recording"><summary><span>Activity timeline &amp; GPS</span><span class="disclosure-count">${
    m.total ? Math.round((m.fishing + m.travelling) / m.total * 100) : 0
  }% classified</span></summary><div class="recording-extra"><div class="trip-outcomes"><span><strong>${m.count}</strong> catches</span><span><strong>${m.sessions}</strong> fishing sessions</span>${
    m.anglerRate === null ? "" : `<span>${m.anglerRate.toFixed(1)} / angler-hour</span>`
  }${m.lineRate === null ? "" : `<span>${m.lineRate.toFixed(1)} / line-hour</span>`}<span>${
    m.distance === null
      ? "No catch distance"
      : m.distance.toFixed(2) + " km between catches · " + m.averageDistance.toFixed(2) +
        " km average"
  }</span></div></div>${
    tripVisuals(t, m).replace(
      '<details class="trip-diagnostics">',
      `<details class="trip-diagnostics" data-disclosure="${esc(key)}:feedback">`,
    )
  }</details>
  </details></article></td></tr>`;
}
function renderTrips() {
  const expanded = disclosureState($("trip-rows"));
  const summaryExpanded = disclosureState($("trip-summary"));
  const locations = new Map();
  for (const trip of trips) {
    for (const s of storedSessions(trip)) {
      if (s.spot_archive_id) {
        const spot = s.fishing_spots;
        locations.set(s.spot_archive_id, {
          id: s.spot_archive_id,
          created: spot?.created_at || s.started_at,
          name: spot?.name,
        });
      }
    }
  }
  sessionSpotLabels = new Map(
    [...locations.values()].sort((a, b) =>
      a.created.localeCompare(b.created) || a.id.localeCompare(b.id)
    ).map((s, i) => [s.id, s.name || "Spot " + (i + 1)]),
  );
  if (["home", "totals"].includes(selectedPages()[0])) return;
  const eligible = diaryTripRows(false);
  const rows = eligible.filter(({ metrics }) => !$("species").value || metrics.count > 0);
  renderSpotProductivity(eligible);
  const totals = rows.reduce(
    (sum, { metrics: m }) => ({
      total: sum.total + m.total,
      fishing: sum.fishing + m.fishing,
      travelling: sum.travelling + m.travelling,
      count: sum.count + m.count,
      sessions: sum.sessions + m.sessions,
      unknown: sum.unknown + m.unclassified,
    }),
    { total: 0, fishing: 0, travelling: 0, count: 0, sessions: 0, unknown: 0 },
  );
  const headline = [["Trips", rows.length], ["Fishing effort", durationLabel(totals.fishing)], [
    "Travelling",
    durationLabel(totals.travelling),
  ], ["Catches", totals.count]];
  const remaining = [["Total trip time", durationLabel(totals.total)], [
    "Fishing sessions",
    totals.sessions,
  ], ["Unclassified time", durationLabel(totals.unknown)]];
  $("trip-summary").innerHTML = `<div class="trip-summary-main">${
    headline.map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`)
      .join("")
  }</div><details class="trip-summary-more" data-disclosure="trip-totals"><summary>Full trip totals <span>${
    durationLabel(totals.unknown)
  } unclassified</span></summary><dl>${
    remaining.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")
  }</dl></details>`;
  restoreDisclosures($("trip-summary"), summaryExpanded);
  renderDays(rows);
  restoreDisclosures($("trip-rows"), expanded);
}
let mapViewMode = "catches";
let mapSummaryLayer = null;
let densityLayer = null;
let densityRadius = 500;
let densityModel = null;
function densityRadiusLabel(radius) {
  return radius >= 1000
    ? `${(radius / 1000).toFixed(radius % 1000 ? 1 : 0)} km`
    : `${Math.round(radius)} m`;
}
function makeDensityLayer(getModel = () => densityModel) {
  return new (L.Layer.extend({
    onAdd(target) {
      this.canvas = L.DomUtil.create("canvas", "species-density-canvas");
      this.canvas.setAttribute("aria-hidden", "true");
      target.getPane("overlayPane").prepend(this.canvas);
      this.draw = () => {
        if (this.frame) cancelAnimationFrame(this.frame);
        this.frame = requestAnimationFrame(() => {
          this.frame = null;
          this.paint(target);
        });
      };
      this.hide = () => {
        this.canvas.hidden = true;
      };
      target.on("moveend zoomend resize", this.draw);
      target.on("zoomstart", this.hide);
      this.draw();
    },
    onRemove(target) {
      target.off("moveend zoomend resize", this.draw);
      target.off("zoomstart", this.hide);
      if (this.frame) cancelAnimationFrame(this.frame);
      this.canvas.remove();
    },
    paint(target) {
      const model = getModel();
      if (!model || !this.canvas.isConnected) return;
      const size = target.getSize(), cell = Math.max(1, Math.sqrt(size.x * size.y / 240000));
      const width = Math.max(1, Math.ceil(size.x / cell)),
        height = Math.max(1, Math.ceil(size.y / cell));
      const zoom = target.getZoom(), centre = target.getCenter().lng;
      const points = model.points.map((p) => {
        const lng = p.longitude + 360 * Math.round((centre - p.longitude) / 360);
        const xy = target.latLngToContainerPoint([p.latitude, lng]);
        const metresPerPixel = 2 * Math.PI * 6371008.8 *
          Math.cos(Math.min(85, Math.abs(p.latitude)) * Math.PI / 180) / (256 * 2 ** zoom);
        return {
          x: xy.x / cell,
          y: xy.y / cell,
          sigma: model.radius / metresPerPixel / cell,
          weight: p.weight,
        };
      });
      const grid = document.createElement("canvas");
      grid.width = width;
      grid.height = height;
      const context = grid.getContext("2d");
      context.putImageData(
        new ImageData(
          FishingDensity.raster(points, width, height, model.peak),
          width,
          height,
        ),
        0,
        0,
      );
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      this.canvas.width = Math.max(1, Math.round(size.x * ratio));
      this.canvas.height = Math.max(1, Math.round(size.y * ratio));
      this.canvas.style.width = `${size.x}px`;
      this.canvas.style.height = `${size.y}px`;
      L.DomUtil.setPosition(this.canvas, target.containerPointToLayerPoint([0, 0]));
      this.canvas.getContext("2d").drawImage(grid, 0, 0, this.canvas.width, this.canvas.height);
      this.canvas.hidden = false;
    },
  }))();
}
function renderSpeciesDensity() {
  const id = $("species").value;
  const selected = uniqueRecords(visible).filter((c) => !id || c.species_id === id);
  const points = FishingDensity.locations(selected);
  const count = points.reduce((sum, p) => sum + p.weight, 0), excluded = selected.length - count;
  const automatic = FishingDensity.bandwidth(points), radius = densityRadius || automatic;
  $("density-radius-label").textContent = (densityRadius ? "" : "Auto · ") +
    densityRadiusLabel(radius);
  $("density-radius").value = String(
    Math.max(0, Math.min(100, Math.log(radius / 25) / Math.log(2000) * 100)),
  );
  $("density-auto").disabled = densityRadius === null;
  const signature = JSON.stringify([
    "species",
    id,
    radius,
    $("density-enabled").checked,
    selected.map((c) => [c.archive_id || c.catch_id, c.latitude, c.longitude]),
  ]);
  if (signature === mapSignature) return;
  mapSignature = signature;
  map.closePopup();
  mapSummaryLayer.clearLayers();
  if (densityLayer) {
    map.removeLayer(densityLayer);
    densityLayer = null;
  }
  densityModel = points.length
    ? { points, radius, peak: FishingDensity.peak(points, radius) }
    : null;
  const dates = new Set(
    selected.filter((c) => Number.isFinite(c.latitude) && Number.isFinite(c.longitude)).map((c) =>
      dayKey(c.caught_at)
    ),
  ).size;
  const limited = count < 20 || points.length < 5 || dates < 3;
  $("map-view-summary").textContent = `${id ? species[id][0] : "All fish"} · ${count} located ${
    count === 1 ? "catch" : "catches"
  }${excluded ? ` · ${excluded} without usable coordinates` : ""}${
    count && limited ? " · Limited data" : ""
  }${!count ? " · No located catches for these filters" : ""}`;
  for (const c of selected) {
    if (!FishingDensity.locations([c]).length) continue;
    const marker = L.circleMarker([c.latitude, c.longitude], {
      radius: $("density-enabled").checked ? 1.25 : 3,
      opacity: $("density-enabled").checked ? .3 : 1,
      color: "#344e47",
      weight: 1,
      fillColor: "#fffaf0",
      fillOpacity: $("density-enabled").checked ? .15 : .7,
    });
    marker.bindTooltip(esc(`${nameOf(c)} · ${dateLabel(c.caught_at)}`));
    marker.on("click", () => showDetail(c));
    mapSummaryLayer.addLayer(marker);
  }
  if (count && $("density-enabled").checked) {
    densityLayer = makeDensityLayer();
    map.addLayer(densityLayer);
  }
  $("legend").innerHTML = `${
    count && $("density-enabled").checked
      ? '<div class="density-scale"><span>Lower</span><i></i><span>Higher concentration</span></div>'
      : count
      ? "<span>Density overlay hidden · dots mark catches</span>"
      : "<span>No density to estimate for this selection.</span>"
  }<details class="density-method"><summary>About this estimate</summary><p>Gaussian smoothing of recorded ${
    esc(id ? species[id][0] : "all-species")
  } catches using a ${
    densityRadiusLabel(radius)
  } bandwidth. Each catch has equal weight. Colours compare concentration within this filtered selection; they are not catch probabilities or confidence levels and are not adjusted for fishing effort.</p><p>With few catches, locations or fishing days, patterns are preliminary. Smoothing can extend onto land; no habitat or coast mask is applied. ${
    points.length === 1
      ? "A single location uses a 250 m automatic starting radius."
      : "Automatic smoothing combines a Scott-style estimate with local spacing, bounded to 50 m–25 km."
  }</p></details>`;
}
$("density-species").addEventListener("change", () => {
  $("species").value = $("density-species").value;
  render();
  fitMap();
});
$("density-enabled").addEventListener("change", () => renderMap());
$("density-radius").addEventListener("input", () => {
  densityRadius = Math.round(25 * 2000 ** (Number($("density-radius").value) / 100));
  renderMap();
});
$("density-auto").addEventListener("click", () => {
  densityRadius = null;
  renderMap();
});

function updateMapControls() {
  document.querySelectorAll("[data-map-view]").forEach((button) =>
    button.setAttribute("aria-pressed", String(button.dataset.mapView === mapViewMode))
  );
  $("density-controls").hidden = mapViewMode !== "species";
  if ($("density-species").dataset.options !== $("species").innerHTML) {
    $("density-species").innerHTML = $("species").innerHTML;
    $("density-species").dataset.options = $("species").innerHTML;
  }
  $("density-species").value = $("species").value;
  if ($("density-species").options.length) {
    $("density-species").options[0].textContent = "All fish";
  }
  $("fit").textContent = mapViewMode === "species"
    ? "Fit catches"
    : "Fit " + mapViewMode;
  if (selectedPages().includes("map") && !selectedPages().includes("totals")) {
    $("empty").hidden = mapViewMode !== "catches" || visible.length > 0;
  }
  $("map").setAttribute(
    "aria-label",
    {
      catches: "Map of catch locations",
      spots: "Map of saved fishing spots",
      days: "Map of fishing days",
      species: "Species catch density map",
    }[mapViewMode],
  );
}
function setMapView(mode, fit = false) {
  if (!["catches", "spots", "days", "species"].includes(mode)) return;
  if (mode !== mapViewMode && spotLayer && map) {
    map.removeLayer(spotLayer);
    spotLayer = null;
    focusedSpot = null;
  }
  mapViewMode = mode;
  updateMapControls();
  if (session && !$("journal").hidden && !$("map-page").hidden) renderMap();
  if (fit) fitMap();
  if (mode !== "catches" && !selectedPages().includes("totals")) $("empty").hidden = true;
}
function renderMap() {
  initMap();
  if (!markers) return;
  updateMapControls();
  if (mapViewMode !== "species" && densityLayer) {
    map.removeLayer(densityLayer);
    densityLayer = null;
    densityModel = null;
  }
  if (mapViewMode === "catches") {
    if (mapSummaryLayer) map.removeLayer(mapSummaryLayer);
    if (!map.hasLayer(markers)) map.addLayer(markers);
    renderCatchMap();
  } else {
    map.removeLayer(markers);
    if (!mapSummaryLayer) mapSummaryLayer = L.featureGroup();
    if (!map.hasLayer(mapSummaryLayer)) map.addLayer(mapSummaryLayer);
    if (mapViewMode === "species") renderSpeciesDensity();
    else renderMapGroups();
  }
}
function renderMapGroups() {
  let entries;
  if (mapViewMode === "spots") {
    entries = collectSpotProductivity(diaryTripRows(false)).ranked.map((spot) => {
      const position = spotPosition(spot.session);
      return {
        id: spot.session.spot_archive_id,
        label: sessionSpotLabel(spot.session),
        latitude: position.latitude,
        longitude: position.longitude,
        spot,
      };
    }).filter((entry) => Number.isFinite(entry.latitude) && Number.isFinite(entry.longitude));
  } else {
    const days = new Map();
    for (const c of uniqueRecords(visible)) {
      if (!Number.isFinite(c.latitude) || !Number.isFinite(c.longitude)) continue;
      const day = dayKey(c.caught_at);
      if (!days.has(day)) days.set(day, []);
      days.get(day).push(c);
    }
    entries = [...days].sort(([a], [b]) => b.localeCompare(a)).map(([day, records]) => {
      records.sort((a, b) => Date.parse(a.caught_at) - Date.parse(b.caught_at));
      return {
        id: day,
        label: dateLabel(records[0].caught_at),
        latitude: records[0].latitude,
        longitude: records[0].longitude,
        records,
      };
    });
  }
  $("map-view-summary").textContent = mapViewMode === "spots"
    ? `${entries.length} saved ${
      entries.length === 1 ? "spot" : "spots"
    } · names match the Spots page`
    : `${entries.length} ${entries.length === 1 ? "day" : "days"} · each pin marks its first catch`;
  if (
    mapViewMode === "spots" && focusedSpot &&
    !entries.some((entry) =>
      entry.latitude === focusedSpot.latitude && entry.longitude === focusedSpot.longitude
    )
  ) {
    if (spotLayer) map.removeLayer(spotLayer);
    spotLayer = null;
    focusedSpot = null;
  }
  const signature = JSON.stringify([mapViewMode, entries]);
  if (signature === mapSignature) return;
  mapSignature = signature;
  map.closePopup();
  mapSummaryLayer.clearLayers();
  for (const entry of entries) {
    const colour = entry.records ? (dayPalette.get(entry.id) || "#456b60") : "#456b60";
    const icon = L.divIcon({
      className: `map-summary-pin map-${mapViewMode}-pin`,
      html: entry.records
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="6" width="16" height="15" rx="2"/><path d="M8 3v6m8-6v6M4 11h16"/></svg>'
        : "",
      iconSize: entry.records ? [26, 26] : [18, 18],
      iconAnchor: entry.records ? [13, 13] : [9, 9],
    });
    const marker = L.marker([entry.latitude, entry.longitude], {
      title: entry.label,
      alt: entry.label,
      icon,
      keyboard: true,
    });
    marker.mapEntry = entry;
    marker.bindTooltip(esc(entry.label), {
      permanent: true,
      direction: "top",
      offset: [0, -12],
      className: "map-entry-label",
    });
    if (entry.spot) {
      const spot = entry.spot;
      marker.bindPopup(
        `<strong>${esc(entry.label)}</strong><p>${spot.count} ${
          spot.count === 1 ? "catch" : "catches"
        } · ${durationLabel(spot.seconds)} fishing<br>${entry.latitude.toFixed(5)}, ${
          entry.longitude.toFixed(5)
        }<br>20 m spot radius</p><button type="button" class="quiet" data-spot-card="${
          esc(entry.id)
        }">Open spot details</button>`,
      );
    } else {
      marker.bindPopup(
        `<strong>${esc(entry.label)}</strong><p>${entry.records.length} ${
          entry.records.length === 1 ? "catch" : "catches"
        }<br>Pin at the first catch location.</p><button type="button" class="quiet" data-map-day="${
          esc(entry.id)
        }">Show this day’s catches</button>`,
      );
    }
    marker.on("add", () => marker.getElement()?.style.setProperty("--map-pin-colour", colour));
    mapSummaryLayer.addLayer(marker);
  }
  $("legend").innerHTML =
    entries.map((entry) =>
      entry.spot
        ? `<button type="button" class="fish-name-link" ${mapSpotAttributes(entry.spot.session)}>${
          esc(entry.label)
        }</button>`
        : `<button type="button" class="fish-name-link" data-map-day="${esc(entry.id)}">${
          esc(entry.label)
        }</button>`
    ).join("") || "<span>No matching locations.</span>";
}
function openSpotCard(id) {
  location.hash = "spots";
  route();
  $("spot-search").value = "";
  filterSpotCards();
  requestAnimationFrame(() => {
    const card = [...document.querySelectorAll("[data-spot-id]")].find((node) =>
      node.dataset.spotId === id
    );
    if (!card) return;
    document.querySelectorAll(".spot-map-selected").forEach((node) =>
      node.classList.remove("spot-map-selected")
    );
    card.classList.add("spot-map-selected");
    card.querySelector(".spot-details").open = true;
    card.scrollIntoView({ block: "center", behavior: "instant" });
  });
}
document.querySelectorAll("[data-map-view]").forEach((button) =>
  button.addEventListener("click", () => setMapView(button.dataset.mapView, true))
);
document.addEventListener("click", (event) => {
  const spot = event.target.closest("[data-spot-card]");
  if (spot) {
    openSpotCard(spot.dataset.spotCard);
    return;
  }
  const day = event.target.closest("[data-map-day]");
  if (day) {
    $("from").value = day.dataset.mapDay;
    $("to").value = day.dataset.mapDay;
    render();
    setMapView("catches", true);
  }
});
function initMap() {
  if (map || $("map-page").hidden) return;
  if (!window.L || !L.markerClusterGroup) {
    $("map").textContent =
      "The map could not load. Your catches are still available in Species and Days.";
    return;
  }
  map = L.map("map", {
    doubleClickZoom: true,
    scrollWheelZoom: false,
    inertia: false,
    zoomAnimation: !matchMedia("(prefers-reduced-motion: reduce)").matches,
    zoomSnap: 0,
    zoomDelta: .5,
    fadeAnimation: !matchMedia("(prefers-reduced-motion: reduce)").matches,
    markerZoomAnimation: false,
    bounceAtZoomLimits: false,
    touchZoom: true,
  }).setView([-34.08, 22.97], 8);
  limitMapToSouthAfrica(map);
  setupMapGestures(map);
  const osmCredit =
    '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
  const tileStatus = document.createElement("div");
  tileStatus.className = "map-loading";
  tileStatus.setAttribute("role", "status");
  tileStatus.textContent = "Loading map…";
  tileStatus.hidden = true;
  map.getContainer().append(tileStatus);
  let tileTimer;
  const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    noWrap: true,
    attribution: osmCredit,
  });
  tiles.on("loading", () => {
    clearTimeout(tileTimer);
    tileStatus.hidden = false;
    tileTimer = setTimeout(() => {
      tileStatus.hidden = true;
    }, 12000);
  });
  tiles.on("load", () => {
    clearTimeout(tileTimer);
    tileStatus.hidden = true;
  });
  map.on("unload", () => clearTimeout(tileTimer));
  tiles.addTo(map);
  L.control.scale({ imperial: false, position: "bottomleft" }).addTo(map);
  markers = L.markerClusterGroup({
    maxClusterRadius: 40,
    spiderfyOnMaxZoom: true,
    spiderfyOnEveryZoom: true,
    animate: false,
    zoomToBoundsOnClick: false,
    showCoverageOnHover: false,
  }).addTo(map);
  map.on("zoomend", updateLabels);
}
function updateLabels() {
  if (!map || !markers || mapViewMode !== "catches") return;
  const show = map.getZoom() >= 13;
  markers.eachLayer((marker) => {
    if (show && !marker.getTooltip()) {
      marker.bindTooltip(marker.catchLabel, {
        permanent: true,
        interactive: false,
        direction: "top",
        offset: [0, -14],
      });
    } else if (!show && marker.getTooltip()) marker.unbindTooltip();
  });
}
function renderCatchMap() {
  const records = uniqueRecords(visible).filter((c) =>
    Number.isFinite(c.latitude) && Number.isFinite(c.longitude)
  );
  $("map-view-summary").textContent = `${records.length} ${
    records.length === 1 ? "catch" : "catches"
  } · numbered circles group nearby catches`;
  const signature = JSON.stringify([
    "catches",
    records.map(
      (c) => [
        c.archive_id || c.catch_id,
        c.latitude,
        c.longitude,
        c.species_id,
        c.caught_at,
        colourOf(c),
      ],
    ),
  ]);
  // Background refreshes must not rebuild an unchanged layer or collapse a spider spread.
  if (signature === mapSignature) return;
  mapSignature = signature;
  map.closePopup();
  markers.clearLayers();
  const legend = new Map();
  for (const c of records) {
    const colour = colourOf(c);
    const label = `${nameOf(c)} · ${dateLabel(c.caught_at)} · ${timeLabel(c.caught_at)}`;
    const marker = L.marker([c.latitude, c.longitude], {
      title: label,
      alt: label,
      bubblingMouseEvents: false,
      keyboard: true,
      icon: L.divIcon({
        className: "catch-pin",
        html: "",
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      }),
    });
    marker.catchLabel = esc(label);
    marker.catchRecord = c;
    marker.on("add", () => {
      if (marker.getElement()) {
        marker.getElement().style.backgroundColor = colour;
      }
    });
    marker.on("click", (event) => {
      if (event.originalEvent) L.DomEvent.stopPropagation(event.originalEvent);
      map.closePopup();
      showDetail(c);
    });
    markers.addLayer(marker);
    legend.set(
      nameOf(c),
      colour,
    );
  }
  $("legend").innerHTML = [...legend].map(([name, colour]) =>
    `<button type="button" class="fish-name-link" data-profile="${
      esc(visible.find((c) => nameOf(c) === name)?.species_id || "")
    }"><i class="dot" style="background:${colour}"></i>${esc(name)}</button>`
  ).join("");
  updateLabels();
}
function fitMap() {
  const layer = mapViewMode === "catches" ? markers : mapSummaryLayer;
  if (!map || !layer || !layer.getLayers().length) return;
  map.invalidateSize({ pan: false });
  const bounds = layer.getBounds();
  if (mapViewMode === "species" && densityModel) {
    for (const p of densityModel.points) {
      bounds.extend(L.latLng(p.latitude, p.longitude).toBounds(densityModel.radius * 8));
    }
  }
  map.fitBounds(bounds, {
    padding: [55, 55],
    maxZoom: mapViewMode === "spots" ? 18 : 14,
    animate: false,
  });
}

const speciesScientific = {
  atlantic_bonito: "Sarda sarda",
  kabeljo: "Argyrosomus inodorus",
  red_roman: "Chrysoblephus laticeps",
  red_steenbras: "Petrus rupestris",
  miss_lucy: "Chrysoblephus gibbiceps",
  geelbek: "Atractoscion aequidens",
  haai: "Selachimorpha (sharks)",
  carpenter: "Argyrozona argyrozona",
  santer: "Cheimerius nufar",
  yellowbelly: "Epinephelus marginatus",
  musselcracker: "Cymatoceps nasutus",
  hake: "Merluccius capensis",
  yellowtail: "Seriola lalandi",
  dageraad: "Chrysoblephus cristiceps",
  scotsman: "Polysteganus praeorbitalis",
  sea_barbel: "Galeichthys feliceps",
  mackerel: "Scomber colias",
  blacktail: "Diplodus capensis",
  belman: "Umbrina robinsoni",
  galjoen: "Dichistius capensis",
  shad: "Pomatomus saltatrix",
  dusky_kob: "Argyrosomus japonicus",
  spotted_grunter: "Pomadasys commersonnii",
  white_steenbras: "Lithognathus lithognathus",
  garrick: "Lichia amia",
  zebra: "Diplodus hottentotus",
  white_musselcracker: "Sparodon durbanensis",
};
// Editorial reference profiles; independent of catch records and recommendation rules.
const fishProfiles = {
  atlantic_bonito: ["A hunter in the open water", "Atlantic bonito are streamlined schooling predators. Adults feed on small schooling fish and squid. Their dark upper stripes, long first dorsal fin and deeply forked tail help distinguish them from other pelagic fish.", "https://www.hi.no/en/hi/temasider/species/atlantic-bonito", "Institute of Marine Research: Atlantic bonito"],
  "kabeljo": [
    "A coastline split in two",
    "Silver kob off Namibia are genetically separate from their South African relatives: the cold Benguela region forms a barrier between the populations. Their nursery is also different from what many anglers expect—young fish favour shallow sandy or muddy bays before moving offshore as they grow.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Silver-Kob-ZC-LB.pdf",
    "ORI Silver kob factsheet",
  ],
  "red_roman": [
    "A change of sex—and personality",
    "A Red Roman can change from a social female on the open reef into a solitary, cave-dwelling male that defends a territory. This transition typically happens around seven to nine years old. The familiar territorial reef resident is one stage of a much more changeable life.",
    "https://speciesstatus.sanbi.org/taxa/detail/2905/",
    "SANBI species account",
  ],
  "red_steenbras": [
    "The atomic clock inside a fish",
    "Red steenbras turned out to live decades longer than early estimates suggested. Scientists used the radiocarbon signature left by nuclear testing to check growth layers in their ear stones, supporting an age of about 55 years. One tagged fish also reappeared after 22 years at liberty.",
    "https://doi.org/10.2989/1814232X.2018.1520148",
    "Andrews and colleagues, 2018",
  ],
  "miss_lucy": [
    "A menu that changes with age",
    "Young Miss Lucy favour softer prey, but larger fish eat more hard-bodied food such as sea snails. Adults also hunt brittle stars and worms among the reef. Despite their resident habits, red stumpnose can form shoals—finding a pair does not mean the species always lives in twos.",
    "https://speciesstatus.sanbi.org/taxa/detail/02954/",
    "SANBI species account",
  ],
  "geelbek": [
    "The night shift has a return ticket",
    "Geelbek make a seasonal round trip: adults travel from the Western Cape towards KwaZulu-Natal, form large night-time spawning gatherings over offshore reefs in spring, then head back south in summer. Their conspicuous yellow colour is inside the mouth and gill covers, rather than along the body.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Geelbek.pdf",
    "ORI species factsheet",
  ],
  "haai": [
    "Teeth that keep coming",
    "Sharks have skeletons made of cartilage rather than bone, and replace teeth throughout their lives. Tiny tooth-like scales cover their skin. Their senses include detecting weak electrical fields from other animals. This group includes bottom-dwelling hunters, travelling predators and plankton feeders—not one shared way of life.",
    "https://www.floridamuseum.ufl.edu/discover-fish/sharks/shark-biology/",
    "Florida Museum shark biology",
  ],
  "carpenter": [
    "The colours that disappear",
    "A living carpenter carries alternating red and iridescent blue stripes that fade after death, so a landed fish can look much plainer than it did underwater. Behind that delicate colour pattern sit four long canine teeth in each jaw: this reef fish is equipped to hunt baitfish and squid.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Carpenter-ZC-LB.pdf",
    "ORI species factsheet",
  ],
  "santer": [
    "A traveller becomes a landlord",
    "Tagging shows santer travelling more than ten kilometres between reef complexes, yet breeding males switch to defending a patch of reef and performing elaborate courtship displays. Cold-water upwelling can also bring them into shallower water. A productive santer mark may host passing travellers, rather than permanent residents.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Santer.pdf",
    "ORI species factsheet",
  ],
  "yellowbelly": [
    "A resident far from its breeding grounds",
    "Yellowbelly rockcod caught in the Eastern and Western Cape are generally smaller and reproductively inactive. In southern Africa, breeding is associated with warmer reefs in KwaZulu-Natal and southern Mozambique; larger fish also tend to move deeper. A familiar Cape cave can hold residents without being where those fish reproduce.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Yellowbelly-Rockcod.pdf",
    "ORI species factsheet",
  ],
  "musselcracker": [
    "A very slow change of life",
    "Black musselcracker females take roughly ten years to mature, and a change to male often comes around eighteen years old. Some live about 45 years. Their powerful teeth crush hard-shelled reef prey, so the impressive jaw belongs to an animal whose adult life develops on a remarkably slow timetable.",
    "https://saambr.org.za/wp-content/uploads/2023/07/ORI-Fish-Fact-Black-musselcracker-ZC-LB-2.pdf",
    "ORI species factsheet",
  ],
  "hake": [
    "A nursery short of oxygen",
    "Very young shallow-water Cape hake are sometimes found in oxygen-poor inshore water, including off the Orange River. Researchers suggest that tolerating these conditions may shelter them from predators. As they grow, their diet shifts towards fish—including small deep-water hake—and they rise through the water column at night to feed.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Shallow-Water-Hake-FINAL.pdf",
    "ORI species factsheet",
  ],
  "yellowtail": [
    "A floating childhood",
    "Young Cape yellowtail often gather around floating objects and drifting kelp offshore. Adults become highly mobile hunters; some follow sardines up the east coast in winter. The same species that shelters beside a drifting raft when young can later range between offshore reefs in large, fast-moving shoals.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Cape-Yellowtail-ZC-LB.pdf",
    "ORI species factsheet",
  ],
  "dageraad": [
    "A slow start, then a change",
    "A female Dageraad may take seven to eight years to mature, then change to a male at roughly eleven. That means the largest fish can play a different breeding role from smaller adults. This South African reef resident has been aged to 22 years, with some fish moving between reefs.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Dageraad-ZC-LB.pdf",
    "ORI Dageraad factsheet",
  ],
  "scotsman": [
    "A reef resident with a long-distance chapter",
    "A young Scotsman can stay close to one shallow reef, yet tagged adults have travelled more than 300 kilometres northward and into deeper water, possibly to breed. A familiar resident can become a long-distance traveller as it grows, with more breeding activity recorded farther north.",
    "https://speciesstatus.sanbi.org/taxa/detail/2913/",
    "SANBI Scotsman species account",
  ],
  "sea_barbel": [
    "A nursery carried in his mouth",
    "The male See Baber carries the eggs and young in his mouth. The large eggs take roughly 75–80 days to hatch, and brooding males move into estuaries where they can remain for three to four months. What looks like an ordinary bottom-feeding catfish may be carrying an entire nursery.",
    "https://biodiversityadvisor.sanbi.org/search/detail/79625",
    "SANBI White seacatfish account",
  ],
  "mackerel": [
    "Fast growth, hidden in a tiny earstone",
    "Scientists aged Atlantic chub mackerel by reading growth marks in whole earstones. In one Northwest Atlantic study, most of the increase in length happened early: modelled growth slowed markedly after about two years. Fish of similar lengths still had overlapping ages — a reminder that the size of a mackerel cannot tell you its birthday. These results describe that study population, rather than a measured growth rate for our local fish.",
    "https://journal.nafo.int/Volumes/Articles/ID/637/Age-and-growth-of-Atlantic-chub-mackerel-iScomber-coliasi-in-the-Northwest-Atlantic",
    "Daley & Leaf, 2019",
  ],
  "blacktail": [
    "A change of role on the reef",
    "Many blacktail first mature as males, and some later become females. That familiar little fish with the black tail spot is also a long-term local: tagging shows strong residency, so an older fish may spend years around the same stretch of rocky shoreline.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Blacktail.pdf",
    "ORI / SAAMBR species account",
  ],
  "belman": [
    "The fish with a home cave",
    "A Belman may repeatedly return to a rocky overhang above the sand. Tagging shows little coastal movement, and divers have observed them staying around home caves. Beneath the small downturned mouth is a short chin barbel — the little beard behind its Afrikaans name, Baardman.",
    "https://saambr.org.za/wp-content/uploads/2023/07/ORI-Fish-Fact-Baardman-ZC-LB-2.pdf",
    "ORI / SAAMBR species account",
  ],
  "galjoen": [
    "Homebodies and wanderers",
    "Tagging reveals two very different movement patterns in galjoen: most stay local, while a small minority travel widely. Researchers still cannot say whether a fish keeps one lifestyle for life or switches between the two. A familiar gully can therefore hold residents and occasionally receive a passing wanderer.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Galjoen.pdf",
    "ORI / SAAMBR species account",
  ],
  "shad": [
    "Not every elf joins the run",
    "Many adult shad follow the seasonal route from Cape waters towards KwaZulu-Natal, with spawning activity following their arrival. But some remain in the Western Cape year-round. A local shad catch does not always mean that the whole migrating population has arrived.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Elf-1.pdf",
    "ORI / SAAMBR species account",
  ],
  "dusky_kob": [
    "The nursery before the giant",
    "A large dusky kob begins life tied to an estuary nursery. Young fish and subadults tend to stay within particular estuaries and nearby surf, while some mature adults make a long journey towards KwaZulu-Natal to spawn. The giant you meet on the beach may have a much longer local history than its size suggests.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Dusky-Kob.pdf",
    "ORI / SAAMBR species account",
  ],
  "spotted_grunter": [
    "An estuary regular with a sea journey",
    "Spotted grunter can be strongly attached to one estuary even though they leave for the sea to spawn. Young fish have an unusually precise meal: they can nip the siphon tips of buried bivalves, as well as taking small crustaceans and worms.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Spotted-Grunter-1.pdf",
    "ORI / SAAMBR species account",
  ],
  "white_steenbras": [
    "The night shift on the sandbank",
    "Young white steenbras may spend their first two to three years in an estuary. Studies describe them using shallow banks to feed at night, then changing habitat as they grow. That beach fish has already passed through a small, sheltered nursery world.",
    "https://www.oritag.org.za/Content/UserContent/documents/Southern_African_Marine_Linefish_Species_Profiles.pdf#page=251",
    "ORI / SAAMBR species account",
  ],
  "garrick": [
    "The return journey starts as a drifting egg",
    "Adult garrick migrate north to spawn, but the return south begins before their offspring can swim against a current: eggs and larvae drift southward inshore of the Agulhas Current. Cape estuaries then act as nurseries, where young garrick remain local but move actively within the system.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Leervis.pdf",
    "ORI / SAAMBR species account",
  ],
  "zebra": [
    "A striped fish older than it looks",
    "Zebra can reach 33 years, yet mature at roughly six. Unlike several other seabreams, no sex change has been recorded for this species. Its striped appearance hides a slow-growing local resident that can spend decades on the same reef system.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Zebra-ZC-LB.pdf",
    "ORI / SAAMBR species account",
  ],
  "white_musselcracker": [
    "From algae to armoured prey",
    "A young White Musselcracker starts in tidal pools and shallow water, eating small invertebrates and green algae. Larger fish tackle a very different menu: big shellfish, crustaceans and red bait. That shift in food goes with a change in habitat, as growing fish use deeper reefs while still returning inshore to feed.",
    "https://www.tandfonline.com/doi/abs/10.2989/02577619109504638",
    "Buxton & Clarke, 1991",
  ],
};
const fishReference = {
  atlantic_bonito: ["Check current species rules", "Not verified", "Small schooling fish and squid.", "A mobile schooling fish in coastal and open water.", "https://www.hi.no/en/hi/temasider/species/atlantic-bonito"],
  "kabeljo": [
    "50 cm from a boat at sea between Cape Agulhas and the Umtamvuna River; 40 cm in KZN. Shore/estuaries east of Cape Agulhas: 60 cm. West of Cape Agulhas: 50 cm.",
    "28",
    "Small schooling fish, shrimp and squid.",
    "Mobile; generally inshore in summer and farther offshore in winter. Juveniles use shallow sandy or muddy bays.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Silver-Kob-ZC-LB.pdf",
  ],
  "red_roman": [
    "30 cm",
    "19",
    "Brittle stars, basket stars, squid, cuttlefish, crustaceans and worms.",
    "Strong reef residency, usually within a home range less than 100 m long. Males defend territories.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Roman-ZC-LB.pdf",
  ],
  "red_steenbras": [
    "60 cm. Closed season: 1 October–30 November; size alone does not make a catch legal.",
    "55",
    "Mainly smaller reef fish.",
    "Young fish can remain on local reefs; older fish move offshore and may migrate along the coast.",
    "https://www.oritag.org.za/Content/UserContent/documents/Southern_African_Marine_Linefish_Species_Profiles.pdf",
  ],
  "miss_lucy": [
    "30 cm",
    "48",
    "Brittle stars, sea snails, worms, crabs, sea urchins and octopus.",
    "Generally resident on reefs, with seasonal aggregations; juveniles are found shallower than adults.",
    "https://speciesstatus.sanbi.org/taxa/detail/02954/",
  ],
  "geelbek": [
    "60 cm",
    "9",
    "Adults: sardines, mackerel and horse mackerel. Juveniles: small shrimps and anchovies.",
    "Seasonal shoaling migration from the Western Cape towards KZN to breed, returning south in summer.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Geelbek.pdf",
  ],
  "haai": [
    "Varies by species and area. Identify the shark and check species-specific protection, size, bag and permit rules.",
    "Varies",
    "Depending on species: fish, squid, crustaceans, other animals or plankton.",
    "Some remain around reefs or seabeds; others travel long distances offshore. Behaviour depends on species.",
    "https://www.floridamuseum.ufl.edu/discover-fish/sharks/faq/",
  ],
  "carpenter": [
    "35 cm",
    "30",
    "Adults: anchovies, sardines and squid. Young fish: crabs, small crustaceans and worms.",
    "Mostly resident above prominent reefs; a minority disperse along the coast. Young fish occupy shallower reefs.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Carpenter-ZC-LB.pdf",
  ],
  "santer": [
    "30 cm",
    "22",
    "Small fish, squid, octopus, crabs and shrimps.",
    "Loose shoals move between reef complexes, sometimes more than 10 km. Cold upwelling can bring fish shallower.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Santer.pdf",
  ],
  "yellowbelly": [
    "60 cm",
    "16",
    "Crustaceans, fish and squid.",
    "Highly resident reef fish. Larger fish tend to move deeper; breeding is associated with KZN and southern Mozambique.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Yellowbelly-Rockcod.pdf",
  ],
  "musselcracker": [
    "50 cm",
    "45",
    "Hard-shelled reef animals, including molluscs, crustaceans and echinoderms.",
    "Juveniles are strongly resident. Some adults move north towards the Transkei and KZN, probably to spawn.",
    "https://saambr.org.za/wp-content/uploads/2023/07/ORI-Fish-Fact-Black-musselcracker-ZC-LB-2.pdf",
  ],
  "hake": [
    "No minimum size listed for hake in the cited recreational summary.",
    "13",
    "Small fish, including other hake; also squid and crustaceans. Young fish eat krill and amphipods.",
    "Moves into deeper water with age and rises through the water column at night to feed.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Shallow-Water-Hake-FINAL.pdf",
  ],
  "yellowtail": [
    "No minimum size listed in the cited recreational summary.",
    "21",
    "Sardines, horse mackerel, anchovies, mackerel, squid and small crustaceans.",
    "Highly mobile shoals move between offshore reefs. Some follow sardines up the east coast in winter; juveniles shelter around floating objects.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Cape-Yellowtail-ZC-LB.pdf",
  ],
  "dageraad": [
    "40 cm. Daily bag limit: 1 per person.",
    "22",
    "Crustaceans, molluscs and reef-associated worms.",
    "Fairly resident on offshore reefs; some movement between reefs. Juveniles occupy shallower reefs.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Dageraad-ZC-LB.pdf",
  ],
  "scotsman": [
    "40 cm. Daily bag limit: 1 per person.",
    "13",
    "Small reef fish, squid and other bottom-dwelling cephalopods and crustaceans.",
    "Juveniles are fairly resident on shallow reefs; adults can move north more than 300 km and into deeper water, possibly to breed.",
    "https://speciesstatus.sanbi.org/taxa/detail/2913/",
  ],
  "sea_barbel": [
    "No species-specific minimum listed in the ORI summary. The general unlisted-species bag limit is 10 per person per day, subject to the overall bag limit and local rules.",
    "18+",
    "Crabs and other bottom-dwelling crustaceans, worms, molluscs, squid and fish.",
    "Adults forage over sand and mud; brooding males enter estuaries between September and March and may remain for 3–4 months.",
    "https://biodiversityadvisor.sanbi.org/search/detail/79625",
  ],
  "mackerel": [
    "No minimum listed in the ORI recreational summary (listed there under the older name Scomber japonicus).",
    "7",
    "Small planktonic crustaceans, including copepods, and other tiny aquatic animals.",
    "A mobile shoaling fish of the open water above the continental shelf. Schools shift with feeding conditions; a catch marks a passing school rather than a resident reef fish.",
    "https://www.fisheries.noaa.gov/species/atlantic-chub-mackerel",
  ],
  "blacktail": [
    "20 cm · daily bag limit 5",
    "21",
    "Seaweed, mussels, limpets, worms, sea urchins and red bait.",
    "Highly resident around shallow rocky shores and gullies.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Blacktail.pdf",
  ],
  "belman": [
    "40 cm · daily bag limit 5",
    "21",
    "Bottom-dwelling worms, crustaceans and molluscs.",
    "Resident around reefs, overhangs and sand edges; limited coastal movement.",
    "https://saambr.org.za/wp-content/uploads/2023/07/ORI-Fish-Fact-Baardman-ZC-LB-2.pdf",
  ],
  "galjoen": [
    "35 cm · daily bag limit 2 · closed 15 October–end February",
    "21",
    "Molluscs, especially mussels picked from submerged rocks.",
    "Mostly resident in broken surf over rock and sand; a small proportion roam widely.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Galjoen.pdf",
  ],
  "shad": [
    "30 cm · daily bag limit 4 · closed 1 October–30 November",
    "10",
    "Small fish such as anchovies and sardines; also squid and crustaceans.",
    "Mobile shoals; many migrate north in winter and return towards Cape waters later.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Elf-1.pdf",
  ],
  "dusky_kob": [
    "60 cm for shore/estuaries east of Cape Agulhas · daily bag limit 1 · only 1 kob over 110 cm",
    "42",
    "Fish, prawns and other crustaceans, and squid.",
    "Young fish are estuary and surf-zone residents; some adults migrate north to spawning grounds.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Dusky-Kob.pdf",
  ],
  "spotted_grunter": [
    "40 cm · daily bag limit 5",
    "16",
    "Sand and mud prawns, molluscs and worms; juveniles also eat bivalve siphon tips.",
    "Largely resident in an estuary, with seaward spawning movements.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Spotted-Grunter-1.pdf",
  ],
  "white_steenbras": [
    "60 cm · daily bag limit 1",
    "25–30",
    "Worms, crustaceans and sand-dwelling shellfish.",
    "Estuary nurseries first, then the surf zone; larger fish can range farther along the coast.",
    "https://www.oritag.org.za/Content/UserContent/documents/Southern_African_Marine_Linefish_Species_Profiles.pdf#page=251",
  ],
  "garrick": [
    "70 cm · daily bag limit 2",
    "10+",
    "Sardines, mullet, shad and strepies; juveniles also take crustaceans.",
    "Adults migrate to KwaZulu-Natal in winter and return to Cape waters after spawning.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Leervis.pdf",
  ],
  "zebra": [
    "30 cm · daily bag limit 5",
    "33",
    "Worms and amphipods; also small crustaceans, urchins and molluscs.",
    "Highly resident on rocky reefs, with juveniles in pools, gullies and estuary mouths.",
    "https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Zebra-ZC-LB.pdf",
  ],
  "white_musselcracker": [
    "60 cm · daily bag limit 2",
    "31+",
    "Shellfish, crustaceans and red bait; juveniles eat small invertebrates and green algae.",
    "Juveniles use tidal pools and shallow reefs. Larger fish also use deeper reefs down to about 30 m, returning inshore to feed.",
    "https://www.tandfonline.com/doi/abs/10.2989/02577619109504638",
  ],
};
const fishAgeNotes = {
  atlantic_bonito: "A verified maximum age has not yet been added to this guide.",
  "kabeljo": "Namibian record; 25 years reported in South Africa.",
  "red_roman": "Maximum reported in the SANBI species account.",
  "red_steenbras": "Estimated using ear-stone growth layers, supported by radiocarbon dating.",
  "miss_lucy": "Maximum reported for a male red stumpnose.",
  "geelbek": "Maximum reported in the ORI species factsheet.",
  "haai":
    "No single age applies to all sharks. Lifespan depends on species; this catch category does not identify one.",
  "carpenter": "Maximum reported in the ORI species factsheet.",
  "santer": "Maximum reported in the ORI species factsheet.",
  "yellowbelly": "South African aged specimens; a regional record, not a global maximum.",
  "musselcracker": "Maximum reported in the ORI species factsheet.",
  "hake": "Shallow-water Cape hake, as identified in this journal.",
  "yellowtail": "Maximum reported by ORI; most do not reach this age.",
  "dageraad": "Maximum reported for Dageraad in the ORI species factsheet.",
  "scotsman":
    "Recorded at 72 cm fork length in the SANBI account; larger specimens suggest this is not the species’ lifespan ceiling.",
  "sea_barbel":
    "More than 18 years reported for a female in the Eastern Cape in the ORI species profiles, citing Tilney (1990).",
  "mackerel":
    "Oldest fish aged in the 2016–2017 Northwest Atlantic study: 7 years. This is a study maximum, not a South African or worldwide longevity record.",
  "blacktail": "Maximum 21 years reported by ORI.",
  "belman": "Maximum 21 years reported by ORI.",
  "galjoen": "Maximum 21 years reported by ORI.",
  "shad": "Maximum 10 years reported by ORI for southern African shad.",
  "dusky_kob": "Maximum 42 years reported by ORI.",
  "spotted_grunter": "Maximum 16 years reported by ORI.",
  "white_steenbras":
    "ORI reports a maximum recorded age of 25–30 years for Western and Eastern Cape fish, citing Bennett (1993).",
  "garrick":
    "ORI reports at least 10 years; this is a documented lower bound, not a firm longevity ceiling.",
  "zebra": "Maximum 33 years reported by ORI.",
  "white_musselcracker":
    "At least 31 years in the Eastern Cape study, aged from sectioned earstones. A documented minimum longevity, not a firm lifespan ceiling.",
};
function fishReferenceHTML(id) {
  const r = fishReference[id];
  if (!r) return "";
  const icons = {
    age:
      '<circle cx="32" cy="32" r="25"/><circle cx="32" cy="32" r="17"/><circle cx="32" cy="32" r="9"/><path d="M32 7v8m25 17h-8M32 57v-8M7 32h8"/>',
    size: '<path d="M8 22h48v20H8zM16 22v10m8-10v6m8-6v10m8-10v6m8-6v10"/>',
    diet:
      '<path d="M7 32c12-19 31-19 42 0-11 19-30 19-42 0Zm42 0 9-12v24z"/><circle cx="20" cy="29" r="2"/>',
    movement: '<path d="M7 22h42m-9-9 9 9-9 9M57 44H15m9-9-9 9 9 9"/>',
  };
  const art = (key) =>
    `<svg class="fish-reference-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${
      icons[key]
    }</svg>`;
  const ageSource = id === "mackerel"
    ? fishProfiles[id][2]
    : id === "sea_barbel"
    ? "https://www.oritag.org.za/Content/UserContent/documents/Southern_African_Marine_Linefish_Species_Profiles.pdf"
    : id === "red_steenbras"
    ? fishProfiles[id][2]
    : id === "red_roman"
    ? "https://speciesstatus.sanbi.org/taxa/detail/2905/"
    : r[4];
  return `<div class="fish-reference"><dl class="fish-reference-cards"><div class="fish-reference-card fish-age-card">${
    art("age")
  }<dt>${
    id === "haai" ? "Lifespan across sharks" : "Oldest recorded specimen"
  }</dt><dd><strong class="fish-age-number${id === "haai" ? " fish-age-varies" : ""}">${
    esc(r[1])
  }</strong>${
    id === "haai" || id === "atlantic_bonito" ? "" : '<span class="fish-age-unit">years</span>'
  }<p class="fish-card-caption">${
    esc(fishAgeNotes[id])
  }</p></dd></div><div class="fish-reference-card">${art("size")}<dt>Minimum legal size</dt><dd>${
    esc(r[0])
  }</dd><span class="fish-card-caption">South African recreational fishing · total length</span></div><div class="fish-reference-card">${
    art("diet")
  }<dt>On the menu</dt><dd>${esc(r[2])}</dd></div><div class="fish-reference-card">${
    art("movement")
  }<dt>Life on the move</dt><dd>${
    esc(r[3])
  }</dd></div></dl><details class="reference-notes"><summary>References &amp; notes</summary><p class="small muted">Ages are documented maxima in the cited sources, not typical lifespans or the age of your catch. Regional and captive records are labelled. Size is only one rule: seasons, bag limits, protected areas and permit conditions also apply.</p><p class="small"><a href="${
    esc(ageSource)
  }" target="_blank" rel="noopener noreferrer">Age source</a> · <a href="https://www.oritag.org.za/Content/UserContent/documents/Linefishing-regs-for-the-smart-phone-interactive.pdf" target="_blank" rel="noopener noreferrer">Size rules</a> · <a href="${
    esc(r[4])
  }" target="_blank" rel="noopener noreferrer">Diet &amp; movement</a></p><p class="small muted">References consulted 18 October 2026; check current rules before fishing.</p></details></div>`;
}
function fishProfileHTML(id) {
  const p = fishProfiles[id];
  if (!p) return "";
  const note = id === "dusky_kob"
    ? "Dusky kob (Argyrosomus japonicus) is separate from the silver kob saved as Kabeljou in your offshore list."
    : id === "mackerel"
    ? "Makriel / Atlantic chub mackerel. The supplied illustration and older South African references use Scomber japonicus; current regional references identify the local fish as Scomber colias (SAIAB, Western Indian Ocean Fishes)."
    : id === "hake"
    ? "This profile describes shallow-water Cape hake. The journal label alone does not distinguish the two Cape hake species."
    : id === "haai"
    ? "Shark is a broad catch category, not a species identification. Selachimorpha includes multiple families. The illustration is representative; it does not identify your catch."
    : "";
  const reference = fishReferenceHTML(id).replace(
    "</details>",
    `${
      id === "white_musselcracker"
        ? '<p class="small muted">Supplied identification illustration · <a href="https://kayakfish.co.za/" target="_blank" rel="noopener noreferrer">KayakFish source</a></p>'
        : shoreOnlySpecies.has(id) || id === "red_roman"
        ? '<p class="small muted">Original illustration: <a href="https://pescado.co.za/" target="_blank" rel="noopener noreferrer">PESCADO</a></p>'
        : ""
    }${note ? `<p class="small muted">${esc(note)}</p>` : ""}<a class="small" href="${
      esc(p[2])
    }" target="_blank" rel="noopener noreferrer">${esc(p[3])} ↗</a></details>`,
  );
  return `<section class="fish-profile"><h3>${esc(p[0])}</h3><p class="fish-fact-story">${
    esc(p[1])
  }</p>${reference}</section>`;
}
function showSpeciesProfile(id) {
  if (!fishProfiles[id]) return;
  conditionsGeneration++;
  $("detail-label").textContent = "Species guide";
  $("details").dataset.view = "species";
  $("detail-body").innerHTML = `${fishImage(id, true)}<h2>${esc(species[id][0])}</h2>${
    scientificCaption(id)
  }${fishProfileHTML(id)}`;
  upgradeFishPortrait(id);
  if (!$("details").open) $("details").showModal();
  $("details").scrollTop = 0;
  $("detail-body").scrollTop = 0;
}
const speciesTaxonomyNotes = {};
function scientificCaption(id) {
  if (!speciesScientific[id]) return "";
  return `<span class="species-scientific">${esc(speciesScientific[id])}</span>${
    speciesTaxonomyNotes[id]
      ? `<span class="species-taxonomy-note">${esc(speciesTaxonomyNotes[id])}</span>`
      : ""
  }`;
}
// ORI / SAAMBR recreational linefishing summary, checked 2 November 2026.
// These are species-summary benchmarks, not regional keep/release decisions.
// Owner override: both kob categories use 50 cm for this metric.
// Source: https://www.oritag.org.za/Content/UserContent/documents/Linefishing-regs-for-the-smart-phone-interactive.pdf
const oriMinimumLengthsCm = Object.freeze({
  kabeljo: 50, red_roman: 30, red_steenbras: 60, miss_lucy: 30,
  geelbek: 60, carpenter: 35, santer: 30, yellowbelly: 60,
  musselcracker: 50, dageraad: 40, scotsman: 40, blacktail: 20,
  belman: 40, galjoen: 35, shad: 30, dusky_kob: 50,
  spotted_grunter: 40, white_steenbras: 60, garrick: 70,
  zebra: 30, white_musselcracker: 60,
});
function catchSizeClass(c) {
  const length = c.raw_payload?.length_cm;
  const minimum = oriMinimumLengthsCm[c.species_id];
  if (!Number.isFinite(minimum) || !Number.isFinite(length) || length <= 0) return "unknown";
  return length >= minimum ? "size" : "undersize";
}
let totalsSignature = "";
const expandedSpeciesCatches = new Set();
let speciesSizeOnly = false;
function speciesCatchListHTML(id) {
  const rows = visible.filter(c => c.species_id === id &&
    (!speciesSizeOnly || catchSizeClass(c) === "size")).slice().sort((a, b) => {
      const length = c => Number.isFinite(c.raw_payload?.length_cm) && c.raw_payload.length_cm > 0 ? c.raw_payload.length_cm : -1;
      return length(b) - length(a) || new Date(b.caught_at) - new Date(a.caught_at);
    });
  return `<div class="species-catch-list"><div class="species-catch-toolbar"><span>${esc(species[id]?.[0] || id)} · Largest first</span><label><input type="checkbox" data-size-only ${speciesSizeOnly ? "checked" : ""}> Size fish only</label></div>
    <div class="species-catch-scroll" tabindex="0" role="region" aria-label="${esc(species[id]?.[0] || id)} catch history">
    ${rows.length ? `<table class="species-catch-table"><caption class="sr-only">Catches, largest first</caption><thead><tr><th scope="col">Date</th><th scope="col">Time</th><th scope="col">Length</th><th scope="col">Status</th></tr></thead><tbody>${rows.map(c => {
      const at = new Date(c.caught_at);
      const valid = Number.isFinite(at.getTime());
      const length = c.raw_payload?.length_cm;
      const status = {size:"Size",undersize:"Undersize",unknown:"Size unknown"}[catchSizeClass(c)];
      return `<tr><td>${valid ? esc(dateFormat.format(at)) : "—"}</td><td>${valid ? esc(timeFormat.format(at)) : "—"}</td><td>${Number.isFinite(length) && length > 0 ? esc(length) + " cm" : "—"}</td><td>${status}</td></tr>`;
    }).join("")}</tbody></table>` : '<p class="small muted">No catches match this filter.</p>'}</div></div>`;
}
$("totals").addEventListener("click", event => {
  const button = event.target.closest("[data-species-catches]");
  if (!button) return;
  const id = button.dataset.speciesCatches;
  const open = !expandedSpeciesCatches.has(id);
  if (open) expandedSpeciesCatches.add(id); else expandedSpeciesCatches.delete(id);
  button.setAttribute("aria-expanded", String(open));
  const row = document.getElementById(button.getAttribute("aria-controls"));
  row.hidden = !open;
  row.firstElementChild.innerHTML = open ? speciesCatchListHTML(id) : "";
});
$("totals").addEventListener("change", event => {
  if (!event.target.matches("[data-size-only]")) return;
  speciesSizeOnly = event.target.checked;
  for (const id of expandedSpeciesCatches) {
    const row = document.getElementById("species-catches-" + id);
    if (row) row.firstElementChild.innerHTML = speciesCatchListHTML(id);
  }
});
function renderTotals() {
  const counts = new Map(modeSpeciesIds().map((id) => [id, { count: 0, size: 0, undersize: 0, unknown: 0 }]));
  for (const c of visible) {
    if (c.species_id === "no_bite") continue;
    const item = counts.get(c.species_id) || { count: 0, size: 0, undersize: 0, unknown: 0 };
    item.count++;
    item[catchSizeClass(c)]++;
    counts.set(c.species_id, item);
  }
  const rows = [...counts].sort((a, b) =>
    b[1].size - a[1].size || b[1].count - a[1].count ||
    (species[a[0]]?.[0] || a[0]).localeCompare(species[b[0]]?.[0] || b[0])
  );
  const ready = catchesLoaded || catches.length > 0;
  const signature = JSON.stringify([ready, rows, visible.map(c => [c.species_id, c.caught_at, c.raw_payload?.length_cm])]);
  if (signature === totalsSignature && $("totals").childElementCount) return;
  totalsSignature = signature;
  const sum = rows.reduce((sum, [, item]) => ({
    count: sum.count + item.count, size: sum.size + item.size,
    undersize: sum.undersize + item.undersize, unknown: sum.unknown + item.unknown,
  }), { count: 0, size: 0, undersize: 0, unknown: 0 });
  $("catch-total-count").textContent = ready ? sum.count : "…";
  $("size-total-count").textContent = ready ? sum.size : "…";
  $("catch-size-coverage").textContent = ready
    ? `${sum.undersize} undersize · ${sum.unknown} size unknown. Counts follow your selected filters.`
    : "Loading catch lengths…";
  const max = Math.max(1, ...rows.map(([, item]) => item.count));
  $("totals").innerHTML = rows.map(([id, item]) =>
    `<tr class="species-row" style="--species-colour:${
      species[id]?.[1] || "#11543e"
    }"><td><button type="button" class="species-profile-button" data-profile="${
      esc(id)
    }" aria-label="Read about ${esc(species[id]?.[0] || id)}"><span class="species-cell">${
      fishImage(id)
    }<span>${esc(species[id]?.[0] || id)}</span></span></button></td><td><button type="button" class="species-catch-count" data-species-catches="${esc(id)}" aria-expanded="${expandedSpeciesCatches.has(id)}" aria-controls="species-catches-${esc(id)}" aria-label="View ${esc(species[id]?.[0] || id)} catches"><strong>${
      ready ? item.count : "…"
    }</strong><span aria-hidden="true">⌄</span></button></td><td class="size-fish-count"><strong>${ready ? item.size : "…"}</strong></td></tr><tr class="species-bar-row" style="--species-colour:${
      species[id]?.[1] || "#11543e"
    }"><td colspan="3">${ready && (item.undersize || item.unknown) ? `<span class="species-size-breakdown">${item.undersize ? `<span>${item.undersize} undersize</span>` : ""}${item.unknown ? `<span>${item.unknown} size unknown</span>` : ""}</span>` : ""}<span class="species-visual-track" aria-hidden="true"><span style="width:${
      item.count / max * 100
    }%"></span></span></td></tr><tr class="species-catch-detail" id="species-catches-${esc(id)}" ${expandedSpeciesCatches.has(id) ? "" : "hidden"}><td colspan="3">${expandedSpeciesCatches.has(id) ? speciesCatchListHTML(id) : ""}</td></tr>`
  ).join("");
  if (selectedPages()[0] === "totals") warmSpeciesThumbnails();
}
function warmSpeciesThumbnails() {
  $("totals").querySelectorAll(".fish-thumb").forEach((image, index) => {
    if (index < 8) image.loading = "eager";
  });
}
function diaryTripRows(filterSpecies = true) {
  return trips.filter(matchesFishingMode).map((trip) => ({ trip, metrics: tripMetrics(trip) }))
    .filter(({ trip, metrics }) => {
      const day = dayKey(trip.started_at);
      return (!$("from").value || day >= $("from").value) &&
        (!$("to").value || day <= $("to").value) &&
        (!filterSpecies || !$("species").value || metrics.count > 0);
    });
}
const manualCatchDefaults = new Map();
const manualCatchState = { inheritedSetup:null, confirmedSetup:null, map:null, marker:null, points:null, saving:false, generation:0, request:null, fixedDate:null, suggestedTime:null, skipSetup:false };
function manualSetupSignature() {
  return JSON.stringify([manualCatchMode(),$("manual-position").value,$("manual-tackle").value]);
}
function restoreManualCatchDefaults() {
  const remembered=manualCatchDefaults.get(session?.user.id+":"+manualCatchMode());
  manualCatchState.inheritedSetup=null;manualCatchState.confirmedSetup=null;
  if(!remembered)return;
  $("manual-species").value=remembered.species;
  $("manual-length").value=remembered.length ?? "";
  $("manual-position").value=remembered.position || "";
  $("manual-tackle").value=remembered.tackle || "";
  setManualCatchLocation(remembered.latitude,remembered.longitude,true,false);
  manualCatchState.inheritedSetup=manualSetupSignature();
}
function manualCatchTime(date, time) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) throw Error("Choose the catch date and time.");
  const [year,month,day,hour,minute] = (date + "-" + time.replace(":","-")).split("-").map(Number);
  const target = Date.UTC(year,month-1,day,hour,minute);
  const format = new Intl.DateTimeFormat("en-GB", {timeZone:config.timezone,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});
  const parts = value => Object.fromEntries(format.formatToParts(new Date(value)).map(p=>[p.type,p.value]));
  let instant=target;
  for(let i=0;i<3;i++) {
    const p=parts(instant);
    const represented=Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute,+p.second);
    instant += target-represented;
  }
  const p=parts(instant);
  if (`${p.year}-${p.month}-${p.day}`!==date || `${p.hour}:${p.minute}`!==time) throw Error("Choose a valid local date and time.");
  if(instant>Date.now()) throw Error("Catch time cannot be in the future.");
  return new Date(instant).toISOString();
}
function manualCatchMode() { return $("manual-mode").value; }
function manualCatchRows() { return catches.filter(c=>recordFishingMode(c)===manualCatchMode() && dayKey(c.caught_at)===$("manual-date").value && Number.isFinite(c.latitude) && Number.isFinite(c.longitude)); }
function manualCatchNearby(latitude,longitude) {
  return manualCatchRows().filter(c=>dayKey(c.caught_at)===$("manual-date").value && L.latLng(latitude,longitude).distanceTo([c.latitude,c.longitude])<=20).sort((a,b)=>new Date(a.caught_at)-new Date(b.caught_at));
}
function manualCatchStatus(text,error=false) { $("manual-status").textContent=text;$("manual-status").classList.toggle("error",error); }
function formatCatchCoordinate(value,latitude) {
  // Round total minutes first so 59.9995 carries into the next degree.
  const total=Math.round(Math.abs(value)*60000);
  const degrees=Math.floor(total/60000),minutes=(total%60000)/1000;
  const direction=latitude?(value<0?"S":"N"):(value<0?"W":"E");
  return `${direction} ${String(degrees).padStart(latitude?2:3,"0")}°${minutes.toFixed(3).padStart(6,"0").replace(".",",")}′`;
}
function parseCatchCoordinate(value,latitude) {
  const match=value.trim().toUpperCase().match(/^([NSEW])\s*(\d{1,3})\s*(?:°|\s)\s*(\d{1,2}(?:[.,]\d+)?)\s*['′’]?$/);
  const example=latitude?"S 34°04,603′":"E 022°47,575′";
  if(!match || !(latitude?"NS":"EW").includes(match[1]))throw Error(`Use ${example} (degrees and decimal minutes).`);
  const degrees=Number(match[2]),minutes=Number(match[3].replace(",",".")),limit=latitude?90:180;
  if(minutes>=60 || degrees>limit || (degrees===limit && minutes!==0))throw Error(`Degrees must be within ${limit}° and minutes below 60.`);
  return (degrees+minutes/60)*("SW".includes(match[1])?-1:1);
}
function updateManualCoordinateEntry() {
  const values=[];
  for(const [i,axis] of ["latitude","longitude"].entries()) {
    const input=$("manual-"+axis+"-entry");
    input.setCustomValidity("");
    try {
      if(!input.value.trim()) {$("manual-"+axis).value="";values.push(null);continue;}
      const value=parseCatchCoordinate(input.value,i===0);
      $("manual-"+axis).value=value.toFixed(6);values.push(value);
    } catch(error) {input.setCustomValidity(error.message);$("manual-"+axis).value="";values.push(null);}
  }
  if(values.every(Number.isFinite))setManualCatchLocation(values[0],values[1]);
}
function setManualCatchLocation(latitude,longitude,pan=true,suggestTime=true) {
  if(!Number.isFinite(latitude)||!Number.isFinite(longitude)||latitude < -90||latitude > 90||longitude < -180||longitude > 180) return;
  $("manual-latitude").value=latitude.toFixed(6);$("manual-longitude").value=longitude.toFixed(6);
  for(const [axis,value,isLatitude] of [["latitude",latitude,true],["longitude",longitude,false]]) {
    const input=$("manual-"+axis+"-entry");input.value=formatCatchCoordinate(value,isLatitude);input.setCustomValidity("");
  }
  if(manualCatchState.map) {
    if(!manualCatchState.marker) {
      manualCatchState.marker=L.marker([latitude,longitude],{draggable:true}).addTo(manualCatchState.map);
      manualCatchState.marker.on("dragend",()=>{const p=manualCatchState.marker.getLatLng();setManualCatchLocation(p.lat,p.lng,false);});
    } else manualCatchState.marker.setLatLng([latitude,longitude]);
    if(pan)manualCatchState.map.setView([latitude,longitude],Math.max(14,manualCatchState.map.getZoom()));
  }
  const rows=manualCatchNearby(latitude,longitude);
  if(suggestTime) {
    if(rows.length) {
      const first=new Date(rows[0].caught_at).getTime(),last=new Date(rows[rows.length-1].caught_at).getTime();
      const middle=new Date(Math.round((first+last)/2/60000)*60000);
      // Round into the observed range so midnight never moves the catch to another day.
      const at=new Date(Math.max(first,Math.min(last,middle.getTime())));
      const parts=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:config.timezone,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(at).map(p=>[p.type,p.value]));
      $("manual-time").value=`${parts.hour}:${parts.minute}`;
      manualCatchState.suggestedTime=$("manual-time").value;
      $("manual-time-hint").textContent=rows.length===1 ? `Suggested ${timeLabel(at)} from the catch at this spot. Adjust it if needed.` : `Suggested ${timeLabel(at)} between ${timeLabel(rows[0].caught_at)} and ${timeLabel(rows[rows.length-1].caught_at)} at this spot. Adjust it if needed.`;
    } else {
      if($("manual-time").value===manualCatchState.suggestedTime)$("manual-time").value="";
      manualCatchState.suggestedTime=null;$("manual-time-hint").textContent="No catches at this spot on this day. Choose the time you remember.";
    }
    updateManualCatchTrips();
  }
  $("manual-nearby").innerHTML=rows.length ? `<p class="small">${rows.length} ${rows.length===1?"catch":"catches"} within 20 m on this date:</p><ul>${rows.map(c=>`<li>${esc(timeLabel(c.caught_at))} · ${esc(nameOf(c))}${Number.isFinite(c.raw_payload?.length_cm)?` · ${esc(c.raw_payload.length_cm)} cm`:""}</li>`).join("")}</ul>` : '<p class="small muted">No recorded catches within 20 m on this date.</p>';
}
function updateManualCatchTrips() {
  const selected=$("manual-trip").value;
  const rows=trips.filter(t=>recordFishingMode(t)===manualCatchMode() && dayKey(t.started_at)<=$("manual-date").value && dayKey(t.ended_at)>=$("manual-date").value);
  $("manual-trip").replaceChildren(new Option("No recorded trip / not linked",""));
  for(const t of rows)$("manual-trip").add(new Option(`${timeLabel(t.started_at)}–${timeLabel(t.ended_at)} · ${dateLabel(t.started_at)}`,t.archive_id));
  let at=null;try {at=new Date(manualCatchTime($("manual-date").value,$("manual-time").value));}catch{}
  const matching=at?rows.filter(t=>at>=new Date(t.started_at)&&at<=new Date(t.ended_at)):[];
  $("manual-trip").value=rows.some(t=>t.archive_id===selected&&(!at||(at>=new Date(t.started_at)&&at<=new Date(t.ended_at)))) ? selected : matching.length===1 ? matching[0].archive_id : !at&&rows.length===1 ? rows[0].archive_id : "";
}
function updateManualCatchOptions() {
  const mode=manualCatchMode(),selected=$("manual-species").value;
  const ids=Object.keys(species).filter(id=>mode==="shore" ? shoreOnlySpecies.has(id)||id==="red_roman" : !shoreOnlySpecies.has(id));
  $("manual-species").replaceChildren(new Option("Choose a species",""));
  for(const id of ids)$("manual-species").add(new Option(species[id][0],id));
  if(ids.includes(selected))$("manual-species").value=selected;
  $("manual-position-label").textContent=mode==="shore"?"Rocks / sand":"Boat movement";
  for(const [field,options] of [["manual-position",mode==="shore"?[["rocks","Rocks"],["sand","Sand"]]:[["drifting","Drifting"],["anchored","Anchored"]]],["manual-tackle",mode==="shore"?[["bait","Bait fishing"],["spinning","Spinning"]]:[["bait","Bait fishing"],["jigging","Jigging"]]]]) {
    $(field).replaceChildren(new Option("Not recorded",""));for(const [value,label] of options)$(field).add(new Option(label,value));
  }
  updateManualCatchContext();
}
function updateManualCatchContext() {
  updateManualCatchTrips();
  const picker=$("manual-spot");picker.replaceChildren(new Option("Choose a recorded spot or tap the map",""));
  const day=$("manual-date").value;
  const history=catches.filter(c=>recordFishingMode(c)===manualCatchMode() && Number.isFinite(c.latitude) && Number.isFinite(c.longitude));
  const source=$("manual-spot-day"),selectedSource=source.value;
  const dates=[...new Set([...history.map(c=>dayKey(c.caught_at)),...trips.filter(t=>recordFishingMode(t)===manualCatchMode()).flatMap(t=>(t.fishing_sessions||[]).map(s=>dayKey(s.started_at)))])].sort().reverse();
  source.replaceChildren(new Option("All recorded days","all"),new Option("Catch day only","catch-day"));
  for(const date of dates)source.add(new Option(dateLabel(date+"T12:00:00Z"),date));
  source.value=selectedSource==="catch-day"||dates.includes(selectedSource)?selectedSource:"all";
  const sourceDay=source.value==="all"?null:source.value==="catch-day"?day:source.value;
  const rows=history.filter(c=>!sourceDay||dayKey(c.caught_at)===sourceDay).sort((a,b)=>new Date(b.caught_at)-new Date(a.caught_at));
  for(const c of rows)picker.add(new Option(`${dateLabel(c.caught_at)} · ${timeLabel(c.caught_at)} · ${nameOf(c)}`,`${c.latitude},${c.longitude}`));
  const spots=new Map();
  for(const t of trips.filter(t=>recordFishingMode(t)===manualCatchMode()))for(const s of t.fishing_sessions||[]) {
    if(sourceDay && (dayKey(s.started_at)>sourceDay || dayKey(s.ended_at)<sourceDay))continue;
    const spot=s.fishing_spots;
    if(spot && Number.isFinite(spot.latitude)&&Number.isFinite(spot.longitude))spots.set(spot.archive_id,spot);
  }
  for(const [i,spot] of [...spots.values()].entries())picker.add(new Option(spot.name||`Saved spot ${i+1}`,`${spot.latitude},${spot.longitude}`));
  const m=manualCatchState.map;
  if(m) {
    const chooseSpot=(lat,lon)=>event=>{L.DomEvent.stopPropagation(event);setManualCatchLocation(lat,lon);};
    manualCatchState.points.clearLayers();
    for(const c of rows)L.circleMarker([c.latitude,c.longitude],{radius:dayKey(c.caught_at)===day?6:4,color:dayKey(c.caught_at)===day?"#176a47":"#777b6d",weight:2,fillOpacity:.6}).bindTooltip(esc(`${dateLabel(c.caught_at)} ${timeLabel(c.caught_at)} · ${nameOf(c)}`)).on("click",chooseSpot(c.latitude,c.longitude)).addTo(manualCatchState.points);
    for(const spot of spots.values())L.circleMarker([spot.latitude,spot.longitude],{radius:8,color:"#946d26",weight:2,fillOpacity:.5}).bindTooltip(esc(spot.name||"Saved spot")).on("click",chooseSpot(spot.latitude,spot.longitude)).addTo(manualCatchState.points);
    const focus=[...rows,...spots.values()];
    if(focus.length)m.fitBounds(L.latLngBounds(focus.map(c=>[c.latitude,c.longitude])),{padding:[24,24],maxZoom:15});
  }
  if($("manual-latitude").value!==""&&$("manual-longitude").value!=="")setManualCatchLocation(+$("manual-latitude").value,+$("manual-longitude").value,false,false);
}
function resetManualCatch() {
  for(const axis of ["latitude","longitude"])$("manual-"+axis+"-entry").setCustomValidity("");
  manualCatchState.inheritedSetup=null;manualCatchState.confirmedSetup=null;$("manual-confirm-setup").hidden=true;
  manualCatchState.skipSetup=false;$("manual-review").hidden=true;$("manual-skip-setup").hidden=true;
  manualCatchState.generation++;manualCatchState.saving=false;manualCatchState.request=null;manualCatchState.fixedDate=null;manualCatchState.suggestedTime=null;
  $("manual-date").readOnly=false;$("manual-date-field").hidden=false;$("manual-time-hint").textContent="";
  if(manualCatchState.map)manualCatchState.map.remove();
  manualCatchState.map=null;manualCatchState.marker=null;manualCatchState.points=null;
  $("manual-fields").disabled=false;$("manual-close").disabled=false;$("manual-cancel").disabled=false;
  $("manual-catch").close();$("manual-catch-form").reset();$("manual-nearby").replaceChildren();manualCatchStatus("");
}
function openManualCatch(date=dayKey(new Date())) {
  if(!session)return;
  resetManualCatch();
  manualCatchState.fixedDate=arguments.length?date:null;
  $("manual-date").readOnly=!!manualCatchState.fixedDate;
  $("manual-date-field").hidden=!!manualCatchState.fixedDate;
  $("manual-title").textContent=manualCatchState.fixedDate?`Add a fish · ${dateLabel(date+"T00:00:00Z")}`:"Add a fish";
  $("manual-date").value=date;$("manual-date").max=dayKey(new Date());
  $("manual-spot-day").replaceChildren(new Option("Catch day only","catch-day"));
  const dayModes=[...new Set([...catches.filter(c=>dayKey(c.caught_at)===date),...trips.filter(t=>dayKey(t.started_at)<=date&&dayKey(t.ended_at)>=date)].map(recordFishingMode))];
  $("manual-mode").value=fishingMode==="all"?(dayModes.length===1?dayModes[0]:"offshore"):fishingMode;
  $("manual-timezone").textContent=`Time in ${config.timezone.replaceAll("_"," ")}. Select when you caught the fish.`;
  $("manual-catch").showModal();
  manualCatchState.map=L.map("manual-map",{scrollWheelZoom:false}).setView(map?.getCenter()||[-34.1,23],map?.getZoom()||10);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(manualCatchState.map);
  manualCatchState.points=L.layerGroup().addTo(manualCatchState.map);
  manualCatchState.map.on("click",event=>setManualCatchLocation(event.latlng.lat,event.latlng.lng));
  updateManualCatchOptions();
  restoreManualCatchDefaults();
  requestAnimationFrame(()=>manualCatchState.map?.invalidateSize({pan:false}));
}
async function saveManualCatch(event) {
  event.preventDefault();
  if(!session||manualCatchState.saving)return;
  if(!$("manual-latitude").validity.valid||!$("manual-longitude").validity.valid)document.querySelector(".manual-coordinates").open=true;
  if(!$("manual-catch-form").reportValidity())return;
  let payload;
  try {
    if(manualCatchState.fixedDate && $("manual-date").value!==manualCatchState.fixedDate)throw Error("This catch belongs to the selected fishing day.");
    const at=manualCatchTime($("manual-date").value,$("manual-time").value);
    const latitude=Number($("manual-latitude").value),longitude=Number($("manual-longitude").value);
    if($("manual-latitude").value===""||$("manual-longitude").value===""||!Number.isFinite(latitude)||!Number.isFinite(longitude)||latitude < -90||latitude > 90||longitude < -180||longitude > 180)throw Error("Enter both coordinates in degrees and decimal minutes, choose a location on the map, or select a recorded spot.");
    const length=$("manual-length").value===""?null:Number($("manual-length").value);
    if(length!==null&&(!Number.isInteger(length)||length<1||length>1000))throw Error("Enter a length from 1 to 1000 cm, or leave it blank.");
    const trip=trips.find(t=>t.archive_id===$("manual-trip").value);
    if(trip&&(new Date(at)<new Date(trip.started_at)||new Date(at)>new Date(trip.ended_at)))throw Error("Catch time must fall within the selected trip, or choose not linked.");
    payload={p_species:$("manual-species").value,p_caught_at:at,p_latitude:latitude,p_longitude:longitude,p_length_cm:length,p_trip_archive_id:trip?.archive_id||null,p_fishing_mode:manualCatchMode(),p_position_method:$("manual-position").value||null,p_tackle_method:$("manual-tackle").value||null};
  } catch(error) {manualCatchStatus(error.message,true);return;}
  $("manual-confirm-setup").hidden=true;
  if(!manualCatchState.skipSetup&&setupReviewNeeded("manual"))return;
  const setupSignature=manualSetupSignature();
  if(manualCatchState.inheritedSetup===setupSignature && manualCatchState.confirmedSetup!==setupSignature) {
    $("manual-setup").open=true;$("manual-review").hidden=false;
    $("manual-review-text").textContent=`Use the previous setup: ${$("manual-position").selectedOptions[0].textContent}, ${$("manual-tackle").selectedOptions[0].textContent}? Change it above or confirm to save this fish.`;
    $("manual-confirm-setup").hidden=false;return;
  }
  const signature=JSON.stringify(payload);
  if(manualCatchState.request?.signature!==signature)manualCatchState.request={signature,id:crypto.randomUUID()};
  payload.p_request_id=manualCatchState.request.id;
  const owner=session.user.id,generation=manualCatchState.generation;
  manualCatchState.saving=true;$("manual-fields").disabled=true;$("manual-close").disabled=true;$("manual-cancel").disabled=true;
  manualCatchStatus("Saving catch…");
  try {
    const {data,error}=await client.rpc("add_manual_fishing_catch",payload);
    if(generation!==manualCatchState.generation||session?.user.id!==owner)return;
    if(error)throw error;
    if(!data?.archive_id)throw Error("The save could not be confirmed. Retry to check the same catch safely.");
    if(data.record_kind&&data.record_kind!=="catch")throw Object.assign(Error("This catch was removed. Close Add fish and refresh the journal."),{code:"22023"});
    manualCatchDefaults.set(owner+":"+payload.p_fishing_mode,{
      species:payload.p_species,length:payload.p_length_cm,latitude:payload.p_latitude,longitude:payload.p_longitude,
      position:payload.p_position_method,tackle:payload.p_tackle_method
    });
    catches=uniqueRecords([data,...catches]);catchesLoaded=true;
    resetManualCatch();render();
    message("Fish added. Conditions will be collected for its recorded time and location.");
    void refreshJournal();
  } catch(error) {
    if(generation!==manualCatchState.generation||session?.user.id!==owner)return;
    manualCatchState.saving=false;$("manual-fields").disabled=false;$("manual-close").disabled=false;$("manual-cancel").disabled=false;
    manualCatchStatus(error.code==="42501"?"Sign in again and check that the trip belongs to your account.":error.code==="22023"?error.message:"Catch could not be confirmed. Your entries are kept; retry when connected. Retrying the same details will not add a duplicate.",true);
  }
}

const tripEditState={trip:null,day:null,saving:false,generation:0,request:null,skipSetup:false};
function setupReviewNeeded(prefix) {
  const missing=[];
  if(!$(prefix+"-position").value)missing.push($(prefix+"-position-label").textContent.toLowerCase());
  if(!$(prefix+"-tackle").value)missing.push("tackle");
  if(!missing.length)return false;
  $(prefix+"-setup").open=true;$(prefix+"-review").hidden=false;
  $(prefix+"-review-text").textContent=`Not recorded: ${missing.join(" and ")}. Choose the details you remember, or skip them.`;
  $(prefix+"-skip-setup").hidden=false;
  $(prefix+(!$(prefix+"-position").value?"-position":"-tackle")).focus();
  return true;
}
function localTripDateTime(value) {
  const parts=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:config.timezone,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(new Date(value)).map(p=>[p.type,p.value]));
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}`;
}
function resetTripEditor() {
  tripEditState.generation++;tripEditState.saving=false;tripEditState.request=null;tripEditState.trip=null;tripEditState.skipSetup=false;
  $("trip-edit").close();$("trip-edit-form").hidden=false;$("trip-edit-missing").hidden=true;$("trip-edit-fields").disabled=false;$("trip-edit-close").disabled=false;
  $("trip-edit-status").textContent="";$("trip-edit-review").hidden=true;$("trip-edit-skip-setup").hidden=true;
  $("manual-trip-form").reset();$("manual-trip-section").open=false;$("manual-trip-fields").disabled=false;$("trip-edit-check-sync").disabled=false;$("manual-trip-status").textContent="";$("manual-trip-preview").textContent="";
}
function loadTripEditor() {
  const t=trips.find(t=>t.archive_id===$("trip-edit-picker").value);if(!t)return;
  tripEditState.trip=t;tripEditState.skipSetup=false;tripEditState.request=null;
  $("trip-edit-start").value=localTripDateTime(t.started_at);$("trip-edit-end").value=localTripDateTime(t.ended_at);
  $("trip-edit-guidance").textContent=t.raw_payload?.capture_source==="journal_manual"?"Trim time within your original manual entry. Logged catches are kept, and fishing/session totals are recalculated.":"Trim time within the original recording. Logged catches are kept, and fishing/session totals are recalculated. The original watch upload remains unchanged.";
  $("trip-edit-original").textContent=`${t.raw_payload?.capture_source==="journal_manual"?"Original manual entry":"Original recording"}: ${dateLabel(t.recorded_started_at||t.started_at)} ${timeLabel(t.recorded_started_at||t.started_at)} – ${dateLabel(t.recorded_ended_at||t.ended_at)} ${timeLabel(t.recorded_ended_at||t.ended_at)}. Times in ${config.timezone.replaceAll("_"," ")}.`;
  const shore=recordFishingMode(t)==="shore";$("trip-edit-mode").textContent=fishingModeLabels[recordFishingMode(t)];$("trip-edit-position-label").textContent=shore?"Rocks / sand":"Boat movement";
  for(const [id,options] of [["position",shore?[["rocks","Rocks"],["sand","Sand"]]:[["drifting","Drifting"],["anchored","Anchored"]]],["tackle",shore?[["bait","Bait fishing"],["spinning","Spinning"]]:[["bait","Bait fishing"],["jigging","Jigging"]]]]) {
    $("trip-edit-"+id).replaceChildren(new Option("Not recorded / skip",""));for(const [value,label] of options)$("trip-edit-"+id).add(new Option(label,value));
    $("trip-edit-"+id).value=t.journal_setup?.[id==="position"?"position_method":"tackle_method"]||"";
  }
  $("trip-edit-status").textContent="";$("trip-edit-review").hidden=true;$("trip-edit-skip-setup").hidden=true;
  previewTripAdjustment();
}
function openTripEditor(day) {
  if(!session)return;resetTripEditor();tripEditState.day=day;
  $("trip-edit-title").textContent=`Adjust trip · ${dateLabel(day+"T00:00:00Z")}`;
  $("trip-edit-picker").replaceChildren();
  for(const t of trips.filter(t=>dayKey(t.started_at)<=day&&dayKey(t.ended_at)>=day&&matchesFishingMode(t)))$("trip-edit-picker").add(new Option(`${timeLabel(t.started_at)}–${timeLabel(t.ended_at)} · ${fishingModeLabels[recordFishingMode(t)]}`,t.archive_id));
  const available=$("trip-edit-picker").options.length>0;
  $("trip-edit-form").hidden=!available;$("trip-edit-missing").hidden=available;
  if(available)loadTripEditor();
  else {
    $("trip-edit-start").value="";$("trip-edit-end").value="";
    $("trip-edit-missing-text").textContent="Catches for this day are saved, but no completed trip recording is available yet. End the trip on your watch and use UP/MENU → Sync data. Then check again here. You can also add the trip manually below using the times you remember.";
  }
  const dayModes=[...new Set(catches.filter(c=>dayKey(c.caught_at)===day).map(recordFishingMode))];
  $("manual-trip-mode").value=fishingMode==="all"?(dayModes.length===1?dayModes[0]:"offshore"):fishingMode;
  $("trip-edit").showModal();
}
function manualTripPayload() {
  const day=tripEditState.day;
  const nextDay=dayKey(new Date(new Date(day+"T12:00:00Z").getTime()+86400000));
  const start=manualCatchTime(day,$("manual-trip-start").value);
  const end=manualCatchTime($("manual-trip-next-day").checked?nextDay:day,$("manual-trip-end").value);
  const seconds=(new Date(end)-new Date(start))/1000;
  if(seconds<=0||seconds>86400)throw Error("End must follow start, with duration at most 24 hours. Use following day for an overnight trip.");
  const mode=$("manual-trip-mode").value;
  if(trips.some(t=>recordFishingMode(t)===mode&&new Date(t.started_at)<new Date(end)&&new Date(t.ended_at)>new Date(start)))throw Error("A trip already covers these times. Check for a synced trip and adjust it instead.");
  return {p_started_at:start,p_ended_at:end,p_fishing_mode:mode,p_anglers:Number($("manual-trip-anglers").value),p_active_lines:Number($("manual-trip-lines").value),p_activity:$("manual-trip-activity").value,p_link_catches:$("manual-trip-link").checked};
}
function previewManualTrip() {
  try {const p=manualTripPayload(),count=catches.filter(c=>!c.watch_trip_id&&recordFishingMode(c)===p.p_fishing_mode&&new Date(c.caught_at)>=new Date(p.p_started_at)&&new Date(c.caught_at)<=new Date(p.p_ended_at)).length;
    $("manual-trip-preview").textContent=`${durationLabel((new Date(p.p_ended_at)-new Date(p.p_started_at))/1000)} · ${p.p_activity==="fishing"?"entered as fishing time":"fishing/travel split stays unknown"} · ${p.p_link_catches?count:"No"} unlinked catches available. Times in ${config.timezone.replaceAll("_"," ")}.`;
  } catch(error){$("manual-trip-preview").textContent=error.message;}
}
async function saveManualTrip(event) {
  event.preventDefault();if(!session||tripEditState.saving||!$("manual-trip-form").reportValidity())return;
  let payload;try{payload=manualTripPayload();}catch(error){$("manual-trip-status").textContent=error.message;return;}
  const signature=JSON.stringify(payload);if(tripEditState.request?.signature!==signature)tripEditState.request={signature,id:crypto.randomUUID()};payload.p_request_id=tripEditState.request.id;
  const owner=session.user.id,generation=tripEditState.generation;tripEditState.saving=true;$("manual-trip-fields").disabled=true;$("trip-edit-close").disabled=true;$("trip-edit-check-sync").disabled=true;$("manual-trip-status").textContent="Saving manual trip…";
  try {
    const {data,error}=await client.rpc("add_manual_fishing_trip",payload);
    if(generation!==tripEditState.generation||session?.user.id!==owner)return;
    if(error)throw error;if(!data?.archive_id)throw Error("Save could not be confirmed.");
    trips=[...trips.filter(t=>t.archive_id!==data.archive_id),data];
    const linked=new Set(data.raw_payload?.manually_linked_catch_ids||[]);
    catches=catches.map(c=>linked.has(c.archive_id)?{...c,watch_trip_id:data.watch_trip_id}:c);
    render();await refreshJournal();
    if(generation!==tripEditState.generation||session?.user.id!==owner)return;
    resetTripEditor();message("Manual trip saved.");
  } catch(error) {
    if(generation!==tripEditState.generation||session?.user.id!==owner)return;
    tripEditState.saving=false;$("manual-trip-fields").disabled=false;$("trip-edit-close").disabled=false;
    $("manual-trip-status").textContent=["22023","23505","42501"].includes(error.code)?error.message:"Could not confirm the save. Your entries are kept; retry safely when connected.";
  } finally {if(generation===tripEditState.generation)$("trip-edit-check-sync").disabled=false;}
}
function tripAdjustmentTimes() {
  const read=id=>{const [date,time]=$(id).value.split("T");if(!/^\d{2}:\d{2}(:\d{2})?$/.test(time||""))throw Error("Choose a valid start and end time.");const seconds=Number(time.split(":")[2]||0);if(seconds>59)throw Error("Choose valid seconds.");const at=new Date(new Date(manualCatchTime(date,time.slice(0,5))).getTime()+seconds*1000);if(at.getTime()>Date.now())throw Error("Trip times cannot be in the future.");return at.toISOString();};
  const start=read("trip-edit-start"),end=read("trip-edit-end"),t=tripEditState.trip;
  if(!t)throw Error("Select a recorded trip.");
  if(new Date(end)<=new Date(start))throw Error("End time must be after start time.");
  if(new Date(start)<new Date(t.recorded_started_at||t.started_at)||new Date(end)>new Date(t.recorded_ended_at||t.ended_at))throw Error("Keep times within the original recording.");
  if(catches.some(c=>c.device_id===t.device_id&&c.watch_trip_id===t.watch_trip_id&&(new Date(c.caught_at)<new Date(start)||new Date(c.caught_at)>new Date(end))))throw Error("These times would exclude a logged fish. Keep all logged catches inside the trip.");
  return {start,end};
}
function previewTripAdjustment() {
  try {
    const {start,end}=tripAdjustmentTimes();
    const t={...tripEditState.trip,started_at:start,ended_at:end};
    const m=tripMetrics(t);
    $("trip-edit-preview").textContent=`Corrected duration: ${durationLabel(m.total)} · ${durationLabel(m.fishing)} fishing · ${durationLabel(m.travelling)} travelling · ${durationLabel(m.unclassified)} unclassified · ${m.rate === null ? "Fishing time needed for catch rate" : m.rate.toFixed(1)+" catches / fishing hour"}. ${m.estimate || "Based on recorded activity."} Catches remain saved.`;
  }
  catch(error){$("trip-edit-preview").textContent=error.message;}
}
async function saveTripAdjustment(event) {
  event.preventDefault();if(!session||tripEditState.saving||!$("trip-edit-form").reportValidity())return;
  let payload;
  try {const {start,end}=tripAdjustmentTimes(),t=tripEditState.trip;payload={p_trip_archive_id:t.archive_id,p_started_at:start,p_ended_at:end,p_expected_started_at:t.started_at,p_expected_ended_at:t.ended_at,p_position_method:$("trip-edit-position").value||null,p_tackle_method:$("trip-edit-tackle").value||null};}
  catch(error){$("trip-edit-status").textContent=error.message;return;}
  if(!tripEditState.skipSetup&&setupReviewNeeded("trip-edit"))return;
  const signature=JSON.stringify(payload);if(tripEditState.request?.signature!==signature)tripEditState.request={signature,id:crypto.randomUUID()};payload.p_request_id=tripEditState.request.id;
  const owner=session.user.id,generation=tripEditState.generation;
  tripEditState.saving=true;$("trip-edit-fields").disabled=true;$("trip-edit-close").disabled=true;$("trip-edit-status").textContent="Saving corrected trip…";
  try {
    const {data,error}=await client.rpc("adjust_fishing_trip_time",payload);
    if(generation!==tripEditState.generation||session?.user.id!==owner)return;
    if(error)throw error;if(!data?.archive_id)throw Error("Save could not be confirmed.");
    // Finish an older refresh first, then discard stale session effort immediately.
    while($("refresh").disabled&&generation===tripEditState.generation&&session?.user.id===owner)await new Promise(resolve=>setTimeout(resolve,100));
    if(generation!==tripEditState.generation||session?.user.id!==owner)return;
    trips=trips.map(t=>t.archive_id===data.archive_id?{...t,...data,fishing_sessions:[]}:t);
    render();
    await refreshJournal();
    if(generation!==tripEditState.generation||session?.user.id!==owner)return;
    resetTripEditor();message("Trip time adjusted. Original watch recording is preserved.");
  } catch(error) {
    if(generation!==tripEditState.generation||session?.user.id!==owner)return;
    tripEditState.saving=false;$("trip-edit-fields").disabled=false;$("trip-edit-close").disabled=false;
    $("trip-edit-status").textContent=error.code==="22023"||error.code==="40001"?error.message:"Save could not be confirmed. Your changes are kept; retry safely when connected.";
  }
}

const fishEditState={fish:null,saving:false,generation:0,request:null};
function fishRecordStatus(c) {
  const raw=c.raw_payload||{},mode=recordFishingMode(c),missing=[];
  if(!species[c.species_id])missing.push("species");
  if(!Number.isInteger(raw.length_cm)||raw.length_cm<1||raw.length_cm>1000)missing.push("length");
  if(!["offshore","shore"].includes(raw.fishing_mode))missing.push("fishing type");
  if(!(mode==="shore"?["rocks","sand"]:["anchored","drifting"]).includes(c.position_method??raw.position_method))missing.push(mode==="shore"?"shore terrain":"boat movement");
  if(!(mode==="shore"?["bait","spinning"]:["bait","jigging"]).includes(c.tackle_method??raw.tackle_method))missing.push("tackle");
  return {complete:!missing.length,missing,label:missing.length?`Missing ${missing.join(", ")}`:"Record complete"};
}
function fishStatusHTML(c) {
  const status=fishRecordStatus(c);
  return `<span class="fish-record-status ${status.complete?"is-complete":"is-incomplete"}">${status.complete?"✓":"!"} ${esc(status.label)}</span>`;
}
// BEGIN FISH AGE CORE
// Lengths entered in the journal are treated as total length (TL), in cm.
// Growth inputs use mm and years. Parameters are not inferred from longevity.
const fishAgeVersion = "length-age-v1";
const ageProfileSource = "https://www.oritag.org.za/Content/UserContent/documents/Southern_African_Marine_Linefish_Species_Profiles.pdf";
const fishAgeModels = Object.freeze({
  red_steenbras: { linf:1236, k:0.072, t0:-1.44, maxAge:55, minCm:21, toGrowth:mm=>(mm-2.8579)/1.0935, conversion:"FL = (TL − 2.8579) / 1.0935", reference:"Andrews et al. (2018), revised growth; Smale (1988), length conversion", source:"https://astrofish.me/download/andrews-et-al-2018b-red-steenbras-c14-longevity-w-smv2.pdf", page:6 },
  red_roman: { linf:504.07, k:0.091, t0:-1.50, maxAge:19, minCm:15, toGrowth:mm=>(mm+2.855)/1.1144, conversion:"FL = (TL + 2.855) / 1.1144", reference:"Götz et al. (2008), Goukamma protected-area curve; Buxton (1993), conversion", source:"https://www.int-res.com/articles/meps2008/362/m362p245.pdf", page:8 },
  carpenter: { linf:684, k:0.06, t0:-3.6, maxAge:30, minCm:20, toGrowth:mm=>0.8455*Math.pow(mm,1.0143), conversion:"FL = 0.8455 × TL^1.0143", reference:"Brouwer & Griffiths (2005), Tsitsikamma", source:ageProfileSource, page:220 },
  miss_lucy: { linf:429.85, k:0.113, t0:-3.799, maxAge:48, minCm:20, toGrowth:mm=>0.8735*mm-2.7426, conversion:"FL = 0.8735 × TL − 2.7426", reference:"van Zyl (2013), Agulhas Bank", source:ageProfileSource, page:231 },
  santer: { linf:954, k:0.0654, t0:-2.6177, maxAge:22, minCm:20, toGrowth:mm=>mm, conversion:"TL (no conversion)", reference:"Coetzee & Baird (1981), Eastern Cape", source:ageProfileSource, page:224 },
  dageraad: { linf:654.7, k:0.081, t0:-2.35, maxAge:22, minCm:20, toGrowth:mm=>(mm+3.6024)/1.1432, conversion:"FL = (TL + 3.6024) / 1.1432", reference:"Buxton (1993), Eastern Cape", source:ageProfileSource, page:229 },
});
function estimateFishAge(c) {
  const model=fishAgeModels[c.species_id], cm=c.raw_payload?.length_cm;
  if(!Number.isFinite(cm)||cm<=0)return {years:null,reason:"Length needed"};
  if(!model)return {years:null,reason:"No supported age model"};
  const length=model.toGrowth(cm*10);
  if(cm<model.minCm||!Number.isFinite(length)||length<=0||length>=model.linf)return {years:null,reason:"Outside model range"};
  const years=model.t0-Math.log1p(-length/model.linf)/model.k;
  if(!Number.isFinite(years)||years<0||years>model.maxAge)return {years:null,reason:"Outside model range"};
  return {years,reason:null};
}
function fishAgeLabel(c) {
  const age=estimateFishAge(c);
  return age.years===null ? `Estimated age: unavailable · ${age.reason}`
    : `Estimated age: ${age.years<1?"under 1 year":`about ${Math.round(age.years)} ${Math.round(age.years)===1?"year":"years"}`}`;
}
// END FISH AGE CORE
function fishAgeHTML(c) { return `<span class="fish-age small muted">${esc(fishAgeLabel(c))}</span>`; }
function fishAgeGuideHTML(id) {
  const model=fishAgeModels[id];
  return `<details class="record-details fish-age-guide"><summary>How age is estimated${model?" · size–age guide":""}</summary><p class="small muted">A ballpark from a population growth curve, not the measured age of this fish. Assumes your centimetres are total length (snout to tail tip). Individuals, sexes and regions vary; older fish can differ greatly at the same length. No age is inferred from maximum lifespan. Estimates update when you edit the species or length and are not stored as measured catch data.</p>${model?`<div class="table-wrap"><table><caption>Approximate age by total length</caption><thead><tr><th>Length</th><th>Model estimate</th></tr></thead><tbody>${[20,30,40,50,60,70,80,90,100,110,120].map(cm=>({cm,age:estimateFishAge({species_id:id,raw_payload:{length_cm:cm}})})).filter(row=>row.age.years!==null).map(row=>`<tr><td>${row.cm} cm</td><td>${row.age.years<1?"Under 1 year":`About ${Math.round(row.age.years)} years`}</td></tr>`).join("")}</tbody></table></div><p class="small"><a href="${esc(model.source)}#page=${model.page}" target="_blank" rel="noopener">${esc(model.reference)}</a> · <a href="${ageProfileSource}" target="_blank" rel="noopener">ORI profiles and length conversions</a></p><p class="small muted">Length-to-age model: t = t₀ − ln(1 − L/L∞) / K. L∞ = ${model.linf} mm; K = ${model.k}/year; t₀ = ${model.t0} years. ${esc(model.conversion)} (all lengths in mm). Outside the model limits, age is unavailable.</p>`:'<p class="small muted">A usable species-specific length–age relationship has not been verified here yet.</p>'}</details>`;
}

function showDaySpeciesCatches(day,id) {
  const rows=visible.filter(c=>dayKey(c.caught_at)===day&&c.species_id===id).sort((a,b)=>new Date(a.caught_at)-new Date(b.caught_at));
  if(rows.length===1){showDetail(rows[0]);return;}
  conditionsGeneration++;$("detail-label").textContent="Choose a fish";$("details").dataset.view="day-species";
  $("detail-body").innerHTML=`<h2>${esc(species[id]?.[0]||id)}</h2><p class="small muted">${esc(dateLabel(day+"T00:00:00Z"))} · Select the individual catch to view or edit.</p><div class="day-species-catches">${rows.map((c,i)=>`<button type="button" class="catch-row ${fishRecordStatus(c).complete?"is-complete":"is-incomplete"}" data-day-catch-index="${i}"><span>${esc(timeLabel(c.caught_at))} · ${Number.isInteger(c.raw_payload?.length_cm)?esc(c.raw_payload.length_cm)+" cm":"Length unknown"}</span>${fishAgeHTML(c)}${fishStatusHTML(c)}</button>`).join("")}</div>${fishAgeGuideHTML(id)}`;
  $("detail-body").querySelectorAll("[data-day-catch-index]").forEach(button=>button.onclick=()=>showDetail(rows[Number(button.dataset.dayCatchIndex)]));
  if(!$("details").open)$("details").showModal();$("details").scrollTop=0;
}
function resetFishEditor() {
  fishEditState.generation++;fishEditState.fish=null;fishEditState.request=null;fishEditState.saving=false;
  $("fish-edit").close();$("fish-edit-form").reset();$("fish-edit-fields").disabled=false;$("fish-edit-close").disabled=false;$("fish-edit-status").textContent="";
}
function updateFishEditOptions() {
  const mode=$("fish-edit-mode").value,selected=$("fish-edit-species").value;
  const ids=Object.keys(species).filter(id=>mode==="shore"?shoreOnlySpecies.has(id)||id==="red_roman":!shoreOnlySpecies.has(id));
  $("fish-edit-species").replaceChildren(new Option("Choose a species",""));for(const id of ids)$("fish-edit-species").add(new Option(species[id][0],id));
  if(ids.includes(selected))$("fish-edit-species").value=selected;
  $("fish-edit-position-label").textContent=mode==="shore"?"Rocks / sand":"Boat movement";
  for(const [key,options] of [["position",mode==="shore"?[["rocks","Rocks"],["sand","Sand"]]:[["drifting","Drifting"],["anchored","Anchored / stationary"]]],["tackle",mode==="shore"?[["bait","Bait fishing"],["spinning","Spinning"]]:[["bait","Bait fishing"],["jigging","Jigging"]]]]) {
    const old=$("fish-edit-"+key).value;$("fish-edit-"+key).replaceChildren(new Option("Not recorded",""));for(const [value,label] of options)$("fish-edit-"+key).add(new Option(label,value));
    if(options.some(([value])=>value===old))$("fish-edit-"+key).value=old;
  }
}
function openFishEditor(c) {
  if(!session||!c.archive_id)return;
  resetFishEditor();fishEditState.fish=c;
  $("fish-edit-title").textContent=`Edit ${nameOf(c)}`;$("fish-edit-context").textContent=`${dateLabel(c.caught_at)} · ${timeLabel(c.caught_at)}. Original uploaded values are retained in correction history.`;
  $("fish-edit-mode").value=recordFishingMode(c);updateFishEditOptions();$("fish-edit-species").value=c.species_id;
  $("fish-edit-length").value=Number.isInteger(c.raw_payload?.length_cm)?c.raw_payload.length_cm:"";
  $("fish-edit-position").value=c.position_method??c.raw_payload?.position_method??"";$("fish-edit-tackle").value=c.tackle_method??c.raw_payload?.tackle_method??"";
  const linked=trips.some(t=>t.device_id===c.device_id&&t.watch_trip_id===c.watch_trip_id);
  $("fish-edit-mode").disabled=linked;$("fish-edit-trip-note").hidden=!linked;
  $("details").close();$("fish-edit").showModal();
}
async function saveFishEdit(event) {
  event.preventDefault();if(!session||fishEditState.saving||!$("fish-edit-form").reportValidity())return;
  const c=fishEditState.fish;if(!c)return;
  const length=$("fish-edit-length").value===""?null:Number($("fish-edit-length").value);
  if(length!==null&&(!Number.isInteger(length)||length<1||length>1000)){$("fish-edit-status").textContent="Enter a length from 1 to 1000 cm, or leave it unknown.";return;}
  const payload={p_catch_archive_id:c.archive_id,p_expected_revision:c.journal_revision||0,p_species:$("fish-edit-species").value,p_length_cm:length,p_fishing_mode:$("fish-edit-mode").value,p_position_method:$("fish-edit-position").value||null,p_tackle_method:$("fish-edit-tackle").value||null};
  const signature=JSON.stringify(payload);if(fishEditState.request?.signature!==signature)fishEditState.request={signature,id:crypto.randomUUID()};payload.p_request_id=fishEditState.request.id;
  const owner=session.user.id,generation=fishEditState.generation;
  fishEditState.saving=true;$("fish-edit-fields").disabled=true;$("fish-edit-close").disabled=true;$("fish-edit-status").textContent="Saving correction…";
  try {
    const {data,error}=await client.rpc("correct_fishing_catch",payload);
    if(generation!==fishEditState.generation||session?.user.id!==owner)return;
    if(error)throw error;if(!data?.archive_id)throw Error("Save could not be confirmed.");
    while($("refresh").disabled&&generation===fishEditState.generation&&session?.user.id===owner)await new Promise(resolve=>setTimeout(resolve,100));
    if(generation!==fishEditState.generation||session?.user.id!==owner)return;
    catches=catches.map(row=>row.archive_id===data.archive_id?data:row);
    // Species totals change immediately; affected session products must refresh together.
    trips=trips.map(t=>t.device_id===data.device_id&&t.watch_trip_id===data.watch_trip_id?{...t,fishing_sessions:[]}:t);
    resetFishEditor();render();message("Fish corrected. Original uploaded values are retained.");void refreshJournal();
  }catch(error){
    if(generation!==fishEditState.generation||session?.user.id!==owner)return;
    fishEditState.saving=false;$("fish-edit-fields").disabled=false;$("fish-edit-close").disabled=false;
    $("fish-edit-status").textContent=["22023","40001","23505"].includes(error.code)?error.message:"Save could not be confirmed. Your changes are kept; retry safely when connected.";
  }
}

// Removal is archived on the server, so watch retries cannot recreate a removed fish.
const fishRemovalState={fish:null,request:null,saving:false,generation:0,undo:null};
function resetFishRemoval(clearUndo=true) {
  fishRemovalState.generation++;fishRemovalState.fish=null;fishRemovalState.request=null;fishRemovalState.saving=false;
  $("fish-remove").close();$("fish-remove-confirm").disabled=false;$("fish-remove-cancel").disabled=false;$("fish-remove-undo").disabled=false;$("fish-remove-status").textContent="";
  if(clearUndo){fishRemovalState.undo=null;$("fish-remove-notice").hidden=true;}
}
function openFishRemoval(c) {
  if(!session||!c.archive_id||c.species_id==="no_bite"||fishRemovalState.saving)return;
  resetFishRemoval(false);fishRemovalState.fish=c;fishRemovalState.request=crypto.randomUUID();
  $("fish-remove-context").textContent=`${nameOf(c)} · ${Number.isInteger(c.raw_payload?.length_cm)?c.raw_payload.length_cm+" cm · ":""}${dateLabel(c.caught_at)} · ${timeLabel(c.caught_at)}`;
  $("details").close();$("fish-remove").showModal();$("fish-remove-cancel").focus();
}
async function setFishRemoved(removed) {
  if(!session||fishRemovalState.saving)return;
  const action=removed?{fish:fishRemovalState.fish,request:fishRemovalState.request}:fishRemovalState.undo;
  if(!action?.fish)return;
  const c=action.fish,owner=session.user.id,generation=fishRemovalState.generation;
  fishRemovalState.saving=true;$("fish-remove-confirm").disabled=true;$("fish-remove-cancel").disabled=true;$("fish-remove-undo").disabled=true;
  const status=removed?$("fish-remove-status"):$("fish-remove-notice-text");status.textContent=removed?"Removing fish…":"Restoring fish…";
  try {
    const {data,error}=await client.rpc("set_fishing_catch_removed",{p_request_id:action.request,p_catch_archive_id:c.archive_id,p_expected_revision:c.journal_revision||0,p_removed:removed});
    if(generation!==fishRemovalState.generation||session?.user.id!==owner)return;
    if(error)throw error;
    if(data?.archive_id!==c.archive_id)throw Error("Change could not be confirmed.");
    if(data.record_kind!==(removed?"removed_catch":"catch"))throw Object.assign(Error("This fish changed. Refresh the journal and reopen the fish."),{code:"40001"});
    // Let any older read finish before applying the acknowledged change locally.
    while($("refresh").disabled&&generation===fishRemovalState.generation&&session?.user.id===owner)await new Promise(resolve=>setTimeout(resolve,100));
    if(generation!==fishRemovalState.generation||session?.user.id!==owner)return;
    catches=catches.filter(row=>row.archive_id!==c.archive_id);
    if(!removed)catches=uniqueRecords([data,...catches]);
    trips=trips.map(t=>t.device_id===c.device_id&&t.watch_trip_id===c.watch_trip_id?{...t,fishing_sessions:[]}:t);
    resetFishRemoval();render();
    if(removed){
      fishRemovalState.undo={fish:data,request:crypto.randomUUID()};$("fish-remove-notice-text").textContent="Fish removed from your journal.";$("fish-remove-notice").hidden=false;
    }else message("Fish restored to your journal.");
    void refreshJournal();
  }catch(error){
    if(generation!==fishRemovalState.generation||session?.user.id!==owner)return;
    status.textContent=["22023","40001","23505","42501"].includes(error.code)?error.message:"Change could not be confirmed. Retry safely when connected.";
  }finally{
    if(generation===fishRemovalState.generation&&session?.user.id===owner){fishRemovalState.saving=false;$("fish-remove-confirm").disabled=false;$("fish-remove-cancel").disabled=false;$("fish-remove-undo").disabled=false;}
  }
}

// BEGIN CATCH POINTS CORE
// Personal species preferences, condensed version 2: 15 Red Roman equal one Black Musselcracker.
const catchPointsVersion = "catch-points-v2";
const catchPointWeights = Object.freeze({
  musselcracker:30,
  red_steenbras:28,
  yellowtail:20,
  miss_lucy:17,
  geelbek:16,
  kabeljo:15,
  yellowbelly:14,
  atlantic_bonito:11,
  santer:10,
  carpenter:7,
  mackerel:6,
  scotsman:5,
  dageraad:4,
  hake:3,
  red_roman:2,
  haai:1,
});
function dayCatchPoints(rows,weights=catchPointWeights) {
  const counts=new Map();
  for(const c of rows) {
    if(c.species_id==="no_bite"||(c.record_kind&&c.record_kind!=="catch"))continue;
    counts.set(c.species_id,(counts.get(c.species_id)||0)+1);
  }
  let total=0,scored=0,count=0;
  const breakdown=[...counts].map(([id,n])=>{
    count+=n;
    const weight=Object.hasOwn(weights,id)&&Number.isFinite(weights[id])&&weights[id]>=0?weights[id]:null;
    if(weight!==null){scored+=n;total+=weight*n;}
    return {id,count:n,weight,points:weight===null?null:weight*n};
  }).sort((a,b)=>(b.points??-1)-(a.points??-1)||String(a.id).localeCompare(String(b.id)));
  return {total:count===0||scored>0?total:null,count,scored,unrated:count-scored,complete:count===scored,breakdown,version:catchPointsVersion};
}
// END CATCH POINTS CORE
function catchPointsHTML(score) {
  const points=score.total===null?"—":score.total.toLocaleString("en-ZA");
  return `<span class="day-catch-points" title="Personal species points, summed for the catches shown. ${score.unrated?`${score.unrated} catches have no species weight yet.`:"All shown catches are scored."}"><b>${esc(points)}</b> Catch Points${score.unrated?` <small>(${score.unrated} unweighted)</small>`:""}</span>`;
}
function catchPointsBreakdownHTML(score,key) {
  return `<details class="day-points-breakdown" data-disclosure="day-points:${esc(key)}"><summary>Catch Points breakdown</summary><p class="small muted">${score.scored} of ${score.count} catches scored · ${score.version}. Each fish earns its species points. Size and fishing hours do not change these points. This follows the current filters.</p><div class="table-wrap"><table><caption class="sr-only">Catch Points by species for this day</caption><thead><tr><th scope="col">Species</th><th scope="col">Fish</th><th scope="col">Points each</th><th scope="col">Total</th></tr></thead><tbody>${score.breakdown.map(row=>`<tr><th scope="row">${esc(species[row.id]?.[0]||row.id)}</th><td>${row.count}</td><td>${row.weight===null?"Not rated":row.weight}</td><td>${row.points===null?"—":row.points}</td></tr>`).join("")}</tbody></table></div>${score.unrated?'<p class="small muted">Unweighted species are excluded from the points total, rather than treated as zero-value fish.</p>':""}</details>`;
}
function renderCatchPointsMatrix() {
  $("catch-points-matrix").innerHTML=`<table><caption class="sr-only">Personal Catch Points per fish</caption><thead><tr><th scope="col">Species</th><th scope="col">Points per fish</th></tr></thead><tbody>${Object.entries(catchPointWeights).map(([id,value])=>`<tr><th scope="row">${esc(species[id]?.[0]||id)}</th><td>${value}</td></tr>`).join("")}</tbody></table>`;
}

// BEGIN COMPETITION CORE
// W(g) = a * L^b. Logged lengths are total length (TL), in cm.
// Each conversion below produces the exact length convention/unit of its source.
const fishWeightVersion = "length-weight-v1";
const weightProfileSource = "https://www.oritag.org.za/Content/UserContent/documents/Southern_African_Marine_Linefish_Species_Profiles.pdf";
const fishWeightModels = Object.freeze({
  kabeljo: {a:0.000006,b:3.07,length:cm=>cm*10,page:164},
  red_roman: {a:0.000012,b:3.154,length:cm=>(cm*10+2.855)/1.1144,page:233},
  red_steenbras: {a:0.000027,b:2.9519,length:cm=>(cm*10-2.8579)/1.0935,page:264},
  miss_lucy: {a:0.0000949,b:2.802,length:cm=>0.8735*cm*10-2.7426,page:231},
  geelbek: {a:0.00000842,b:3.01,length:cm=>(cm*10+0.757)/1.06,page:171},
  carpenter: {a:0.00004,b:2.8553,length:cm=>0.8455*Math.pow(cm*10,1.0143),page:220},
  santer: {a:0.00005,b:2.7831,length:cm=>cm*10,page:224},
  yellowbelly: {a:0.0000125,b:3.055,length:cm=>cm*10,page:209},
  musselcracker: {a:0.00002236,b:3.0355,length:cm=>(cm*10+1.2376)/1.1252,page:240},
  hake: {a:0.0057,b:3.073,length:cm=>cm,page:134},
  yellowtail: {a:0.0331,b:2.7566,length:cm=>cm/1.116,page:35},
  scotsman: {a:0.0000589,b:2.81,length:cm=>(cm*10-5.02)/1.14,page:269},
  mackerel: {a:0.0049,b:3.3112,length:cm=>(cm-0.8807)/1.1925,page:185},
  blacktail: {a:0.00016,b:2.613,length:cm=>cm*10,page:242},
  belman: {a:0.000006025,b:3.1,length:cm=>cm*10,page:177},
  galjoen: {a:0.00000903,b:3.12,length:cm=>cm*10,page:73},
  shad: {a:0.000015,b:2.98,length:cm=>(cm*10-30.6)/1.0306,page:155},
  dusky_kob: {a:0.000008,b:3.0397,length:cm=>cm*10,page:166},
  spotted_grunter: {a:0.00002,b:2.891,length:cm=>cm*10,page:90},
  white_steenbras: {a:0.02282,b:2.8562,length:cm=>(cm*10-5.5671)/1.0927/10,page:252},
  garrick: {a:0.00001124,b:3.015,length:cm=>(cm*10+6.762)/1.204,page:29},
  zebra: {a:0.0000127,b:3.141,length:cm=>(cm*10-2.628)/1.1607,page:245},
  white_musselcracker: {a:0.000018,b:3.037,length:cm=>Math.pow(cm*10/1.127,1/0.999),page:287},
  // FishBase's own Bayesian TL models; ORI's Dageraad coefficient is inconsistent.
  dageraad: {a:0.01698,b:2.99,length:cm=>cm,source:"https://www.fishbase.se/summary/Chrysoblephus-cristiceps"},
  atlantic_bonito: {a:0.00851,b:3.06,length:cm=>cm,source:"https://www.fishbase.se/country/CountrySpeciesSummary.php?c_code=620&genusname=Sarda&speciesname=sarda"},
});
function estimateFishWeight(c) {
  const cm=c.raw_payload?.length_cm,model=fishWeightModels[c.species_id];
  if(!Number.isFinite(cm)||cm<=0)return {kg:null,reason:"Length needed"};
  if(!model)return {kg:null,reason:"No verified weight model"};
  const length=model.length(cm),kg=model.a*Math.pow(length,model.b)/1000;
  return Number.isFinite(kg)&&kg>0&&length>0 ? {kg,reason:null} : {kg:null,reason:"Outside model range"};
}
const competitionMinimumWeightKg=1.5;
function dayCompetitionPoints(rows,anglers,sizeOnly=true) {
  const validAnglers=Number.isInteger(anglers)&&anglers>=1&&anglers<=50;
  const groups=new Map();let missing=0,undersized=0,belowMinimumWeight=0;
  for(const c of rows) {
    if(c.species_id==="no_bite"||c.record_kind==="no_bite")continue;
    const length=c.raw_payload?.length_cm;
    if(sizeOnly&&Number.isFinite(length)&&Number.isFinite(oriMinimumLengthsCm[c.species_id])&&length<oriMinimumLengthsCm[c.species_id]){undersized++;continue;}
    const weight=estimateFishWeight(c);
    if(weight.kg===null){missing++;continue;}
    if(weight.kg<competitionMinimumWeightKg){belowMinimumWeight++;continue;}
    if(!groups.has(c.species_id))groups.set(c.species_id,[]);
    groups.get(c.species_id).push({catch:c,kg:weight.kg});
  }
  const breakdown=[...groups].sort(([a],[b])=>a.localeCompare(b)).map(([id,fish])=>{
    fish.sort((a,b)=>b.kg-a.kg || String(a.catch.archive_id||"").localeCompare(String(b.catch.archive_id||"")));
    const chosen=validAnglers?fish.slice(0,2*anglers):[];
    return {id,eligible:fish.length,chosen,kg:chosen.reduce((sum,f)=>sum+f.kg,0)};
  });
  const kg=breakdown.reduce((sum,g)=>sum+g.kg,0),speciesCount=breakdown.filter(g=>g.chosen.length).length;
  return {points:validAnglers?kg*speciesCount/anglers:null,kg,speciesCount,anglers:validAnglers?anglers:null,missing,undersized,belowMinimumWeight,breakdown};
}
// END COMPETITION CORE
const competitionPreferences=new Map();
function competitionDaySettings(date,dayTrips) {
  const key=`competition-v1:${session?.user.id||config.ownerId}:${fishingMode}:${date}`;
  let saved=competitionPreferences.get(key);
  if(!saved){try{saved=JSON.parse(localStorage.getItem(key)||"null");}catch{}}
  const counts=[...new Set(dayTrips.flatMap(({trip})=>(trip.raw_payload?.effort_settings||[]).map(s=>s.anglers)).filter(n=>Number.isInteger(n)&&n>=1&&n<=50))];
  return {key,anglers:saved?.anglers||(counts.length===1?counts[0]:null),override:!!saved?.anglers};
}
function competitionPointsHTML(score) {
  return `<span class="day-competition-points" title="Estimated selected kg × selected species ÷ anglers"><b>${score.points===null?"—":score.points.toFixed(2)}</b> Competition Points${score.missing?' <small>(partial)</small>':""}</span>`;
}
function competitionBreakdownHTML(score,settings,date) {
  return `<details class="day-points-breakdown competition-breakdown" data-disclosure="competition:${esc(date)}"><summary>Competition Points breakdown</summary><p>Biggest ${score.anglers?2*score.anglers:"2 × anglers"} fish per species across the group. Each fish must have an estimated weight of at least ${competitionMinimumWeightKg} kg. Selected weight × represented species ÷ anglers. This follows the current filters.</p><label>Competition anglers <input data-competition-anglers type="number" min="1" max="50" step="1" value="${score.anglers||""}" placeholder="Enter anglers"></label><p class="small muted">${settings.override?"Using your competition count, saved on this browser.":score.anglers?"Using the recorded trip angler count. You can correct it here; changes are saved on this browser.":"Enter the number of anglers; trip effort is missing or varies. Saved on this browser."}</p><p class="small muted">Your two-fish competition cap replaces bag limits for this score. Size benchmarks do not check seasons, areas or whether a fish may legally be kept.</p>${score.points===null?'<p>Set the angler count to calculate points.</p>':`<p><strong>${score.kg.toFixed(2)} kg × ${score.speciesCount} species ÷ ${score.anglers} anglers = ${score.points.toFixed(2)} points</strong></p>`}<div class="table-wrap"><table><thead><tr><th>Species</th><th>Fish selected</th><th>Estimated kg</th></tr></thead><tbody>${score.breakdown.map(g=>`<tr><th scope="row">${esc(species[g.id]?.[0]||g.id)}</th><td>${g.chosen.length} / ${g.eligible}</td><td>${g.kg.toFixed(2)}</td></tr>`).join("")}</tbody></table></div>${score.breakdown.filter(g=>g.chosen.length).map(g=>`<p class="small">${esc(species[g.id]?.[0]||g.id)}: ${g.chosen.map(f=>`${f.catch.raw_payload.length_cm} cm ≈ ${f.kg.toFixed(2)} kg`).join("; ")}</p>`).join("")}<p class="small muted">${score.undersized} undersized fish excluded. ${score.belowMinimumWeight} fish below the ${competitionMinimumWeightKg} kg minimum excluded. ${score.missing} fish lack a length or supported weight estimate${score.missing?"; score is provisional and may change when details are added":""}. Weights assume total length (snout to tail tip), and are estimates, never measured weights.</p><details><summary>Weight estimate sources</summary><p class="small"><a href="${weightProfileSource}" target="_blank" rel="noopener">ORI linefish research profiles</a>; <a href="${fishWeightModels.dageraad.source}" target="_blank" rel="noopener">FishBase Dageraad model</a>; <a href="${esc(fishWeightModels.atlantic_bonito.source)}" target="_blank" rel="noopener">FishBase Atlantic Bonito model</a>. Shark identity and See Baber total-to-fork conversion are insufficient for reliable estimates. ${fishWeightVersion}.</p></details></details>`;
}

// Owner-only, in-browser export: no upload, public link or stored export copy.
const catchDownloadState={date:null};
function catchDownloadRows(date=null) {
  return uniqueRecords(catches).filter(c=>c.species_id!=="no_bite"&&(!c.record_kind||c.record_kind==="catch")&&(!date||dayKey(c.caught_at)===date))
    .slice().sort((a,b)=>nameOf(a).localeCompare(nameOf(b))||Date.parse(a.caught_at)-Date.parse(b.caught_at)||String(a.archive_id||"").localeCompare(String(b.archive_id||"")));
}
function catchCSVCell(value) {
  let text=String(value??"");
  // A recorded label must remain text when opened in a spreadsheet.
  if(typeof value==="string"&&(/^[\s]*[=+@-]/.test(text)||/^[\t\r\n]/.test(text)))text="'"+text;
  return '"'+text.replaceAll('"','""')+'"';
}
function buildCatchDownload(date=null) {
  const rows=catchDownloadRows(date),groups=new Map();
  const total={total:0,size:0,undersize:0,unknown:0};
  const table=[["Row type","Species","Catch date","Catch time","Time zone","Fishing type","Length (cm)","Size status","Size benchmark (cm)","Estimated age (years)","Age estimate notes","Fish count","Size count","Undersized count","Unknown size count"]];
  const clock=new Intl.DateTimeFormat("en-GB",{timeZone:config.timezone,hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});
  for(const c of rows) {
    const status=catchSizeClass(c),age=estimateFishAge(c),cm=c.raw_payload?.length_cm;
    if(!groups.has(c.species_id))groups.set(c.species_id,{name:nameOf(c),total:0,size:0,undersize:0,unknown:0});
    for(const summary of [total,groups.get(c.species_id)]){summary.total++;summary[status]++;}
    table.push(["Catch",nameOf(c),dayKey(c.caught_at),clock.format(new Date(c.caught_at)),config.timezone,recordFishingMode(c)==="shore"?"Shore":"Offshore",Number.isFinite(cm)&&cm>0?cm:"",status==="size"?"Size":status==="undersize"?"Undersized":"Unknown",oriMinimumLengthsCm[c.species_id]??"",age.years===null?"":Number(age.years.toFixed(1)),age.years===null?age.reason:`Approximate, length-based (${fishAgeVersion})`,1,status==="size"?1:0,status==="undersize"?1:0,status==="unknown"?1:0]);
  }
  for(const summary of groups.values())table.push(["Species total",summary.name,"","","","","","","","","",summary.total,summary.size,summary.undersize,summary.unknown]);
  table.push(["Overall total","All species","","","","","","","","","",total.total,total.size,total.undersize,total.unknown]);
  return {csv:"\uFEFF"+table.map(row=>row.map(catchCSVCell).join(",")).join("\r\n")+"\r\n",total};
}
function triggerCatchDownload(csv,filename) {
  const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});
  const url=URL.createObjectURL(blob),link=document.createElement("a");
  link.href=url;link.download=filename;document.body.append(link);link.click();link.remove();
  // Safari needs the blob to remain available while handing off the download.
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function resetCatchDownload() {
  catchDownloadState.date=null;$("catch-download").close();$("catch-download-status").textContent="";
}
function openCatchDownload(date) {
  if(!session)return;
  catchDownloadState.date=date;
  const day=catchDownloadRows(date).length,all=catchDownloadRows().length;
  $("catch-download-day").textContent=`This day (${day} fish)`;
  $("catch-download-all").textContent=`All logged catches (${all} fish)`;
  $("catch-download-day").disabled=!catchesLoaded||!day;
  $("catch-download-all").disabled=!catchesLoaded||!all;
  $("catch-download-date").textContent=dateLabel(date+"T12:00:00Z");
  $("catch-download-status").textContent=catchesLoaded?"":"Wait for catches to finish loading, then reopen Download.";
  $("catch-download").showModal();
}
function downloadLoggedCatches(date=null) {
  if(!session||!catchesLoaded)return;
  try {
    const report=buildCatchDownload(date);
    if(!report.total.total){$("catch-download-status").textContent="No catches to download.";return;}
    const filename=`catch-and-conditions-${date||"all-catches-"+dayKey(new Date())}.csv`;
    triggerCatchDownload(report.csv,filename);
    $("catch-download-status").textContent=`Downloaded ${report.total.total} fish: ${report.total.size} size, ${report.total.undersize} undersized, ${report.total.unknown} unknown size.`;
  } catch(error) {$("catch-download-status").textContent="Download could not be started. Try again.";}
}

function renderDays(tripRows = diaryTripRows()) {
  dayPhotoObserver?.disconnect();
  void loadDayPhotos();
  const expanded = disclosureState($("days"));
  const groups = new Map();
  for (const c of visible) {
    const key = dayKey(c.caught_at);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(c);
  }
  for (const { trip } of tripRows) {
    const key = dayKey(trip.started_at);
    if (!groups.has(key)) groups.set(key, []);
  }
  $("days").replaceChildren();
  for (const [key, rows] of [...groups].sort(([a], [b]) => b.localeCompare(a))) {
    const dayTrips = tripRows.filter(({ trip }) => dayKey(trip.started_at) === key);
    const points=dayCatchPoints(rows);
    const competitionSettings=competitionDaySettings(key,dayTrips);
    const competition=dayCompetitionPoints(rows,competitionSettings.anglers);
    const fishing = dayTrips.reduce((sum, { metrics }) => sum + metrics.fishing, 0);
    const tripCatches = dayTrips.reduce((sum, { metrics }) => sum + metrics.count, 0);
    const productivity = fishing > 0 ? tripCatches * 3600 / fishing : null;
    const reference = rows[0] || { caught_at: dayTrips[0].trip.started_at };
    const section = document.createElement("section");
    section.className = "day-card";
    section.style.setProperty("--day-accent", dayPalette.get(key) || "#607b68");
    const totals = new Map();
    for (const c of rows) {
      totals.set(nameOf(c), (totals.get(nameOf(c)) || 0) + 1);
    }
    section.innerHTML = `<details class="day-record" data-disclosure="day-card:${
      esc(key)
    }"><summary class="day-card-summary"><button type="button" class="day-photo-open" aria-label="View photo from ${esc(dateLabel(reference.caught_at))}" hidden><img class="day-photo-thumb" alt="" width="64" height="64" hidden></button><strong>${esc(dateLabel(reference.caught_at))}${
      dayRatingBadge(key, fishingMode)
    }</strong><span class="record-metrics"><span title="Based on completed trips starting on this date"><b>${
      productivity === null ? "—" : productivity.toFixed(1)
    }</b> catches / fishing hour</span><span><b>${rows.length}</b> catches</span>${catchPointsHTML(points)}${competitionPointsHTML(competition)}</span></summary><div class="day-record-body"><div class="day-summary">${
      [...totals].map(([name, count]) =>
        `<button type="button" class="fish-name-link day-species-summary ${rows.filter(c=>nameOf(c)===name).every(c=>fishRecordStatus(c).complete)?"is-complete":"is-incomplete"}" data-day-species="${
          esc(rows.find((c) => nameOf(c) === name)?.species_id || "")
        }" title="${esc(rows.filter(c=>nameOf(c)===name).every(c=>fishRecordStatus(c).complete)?"All records complete":"Some catches have missing details — select to review")}">${esc(name)} · ${count}<span class="sr-only"> · ${rows.filter(c=>nameOf(c)===name).every(c=>fishRecordStatus(c).complete)?"Records complete":"Missing catch details"}</span></button>`
      )
        .join("")
    }</div></div></details>`;
    section.querySelector(".day-photo-open").onclick = (event) => {
      event.preventDefault();
      event.stopPropagation();
      openDayPhoto(key);
    };
    section.querySelectorAll("[data-day-species]").forEach(button=>button.onclick=()=>showDaySpeciesCatches(key,button.dataset.daySpecies));
    const body = section.querySelector(".day-record-body");
    const photoPanel = createDayPhotoPanel(key);
    section.append(photoPanel);
    const weather = document.createElement("button");
    weather.className = "quiet day-weather";
    weather.textContent = "View day conditions";
    weather.onclick = () => showDayConditions(rows);
    weather.disabled = !rows.length;
    if (!rows.length) weather.title = "Conditions are available with saved catches.";
    const rate = document.createElement("button");
    rate.type = "button";
    rate.className = "quiet day-rate";
    rate.textContent = "Notes & ratings";
    rate.onclick = () => showDayObservations(reference);
    const actions = document.createElement("div");
    actions.className = "day-actions";
    const addFish=document.createElement("button");
    addFish.type="button";addFish.className="quiet day-add-fish";addFish.textContent="Add fish";
    addFish.onclick=()=>openManualCatch(key);
    const download=document.createElement("button");
    download.type="button";download.className="quiet day-download";download.textContent="Download";
    download.setAttribute("aria-label",`Download catches for ${dateLabel(key+"T12:00:00Z")}`);
    download.onclick=()=>openCatchDownload(key);
    const catchActions=document.createElement("div");catchActions.className="day-catch-actions";
    catchActions.append(addFish,download);section.querySelector(".day-summary").append(catchActions);
    const adjust=document.createElement("button");adjust.type="button";adjust.className="quiet day-adjust-trip";adjust.textContent="Adjust trip time";adjust.onclick=()=>openTripEditor(key);actions.append(adjust);
    actions.append(weather);
    photoPanel.querySelector(".day-photo-actions").insertBefore(rate, photoPanel.querySelector(".day-photo-remove"));
    body.append(actions);
    const effort = document.createElement("p");
    effort.className = "small muted";
    effort.textContent = dayTrips.length ? `${dayTrips.length} ${dayTrips.length === 1 ? "trip" : "trips"} · ${
      durationLabel(fishing)
    } fishing · ${totals.size} species` : `Trip recording not synced · fishing time unavailable · ${totals.size} species`;
    body.append(effort);
    const pointDetails=document.createElement("div");pointDetails.innerHTML=catchPointsBreakdownHTML(points,key);body.append(pointDetails.firstElementChild);
    const competitionDetails=document.createElement("div");
    competitionDetails.innerHTML=competitionBreakdownHTML(competition,competitionSettings,key);
    body.append(competitionDetails.firstElementChild);
    const saveCompetitionSettings=()=>{
      const input=body.querySelector("[data-competition-anglers]");
      if(!input.reportValidity())return;
      const value={anglers:input.value?Number(input.value):null,sizeOnly:true};
      competitionPreferences.set(competitionSettings.key,value);
      try{localStorage.setItem(competitionSettings.key,JSON.stringify(value));}catch{}
      renderDays(tripRows);
    };
    body.querySelector("[data-competition-anglers]").onchange=saveCompetitionSettings;
    if (dayTrips.length) {
      const records = document.createElement("div");
      records.className = "diary-trips";
      records.innerHTML = `<table><caption class="sr-only">Trips for this date</caption><tbody>${
        dayTrips.map(({ trip, metrics }) => tripCardHTML(trip, metrics)).join("")
      }</tbody></table>`;
      body.append(records);
    } else {
      const note = document.createElement("p");
      note.className = "small muted";
      note.textContent = "Catches saved without a completed trip. End and sync the trip on your watch before adjusting its times. Fishing effort is unavailable.";
      body.append(note);
    }
    const list = document.createElement("details");
    list.className = "day-catch-list";
    list.dataset.disclosure = "day:" + key;
    list.open = false;
    list.innerHTML = `<summary><span>Catch list</span><span>${rows.length} saved</span></summary>`;
    body.append(list);
    for (const c of rows) {
      const button = document.createElement("button");
      button.className = "catch-row "+(fishRecordStatus(c).complete?"is-complete":"is-incomplete");
      button.innerHTML = `<span>${fishImage(c.species_id)}<i class="dot" style="background:${
        species[c.species_id]?.[1] || "#11543e"
      }"></i>${esc(nameOf(c))}</span><time datetime="${esc(c.caught_at)}">${
        esc(timeLabel(c.caught_at))
      }</time>${fishStatusHTML(c)}`;
      button.onclick = () => showDetail(c);
      list.append(button);
    }
    $("days").append(section);
  }
  if (!groups.size) {
    $("days").innerHTML = '<p class="empty">No fishing records match these filters.</p>';
  }
  restoreDisclosures($("days"), expanded);
  paintDayPhotos();
}
const dayFeelMetrics = [
  {
    key: "enjoyment",
    label: "How was the day?",
    low: "Not much fun",
    high: "An unforgettable day",
    words: ["A tough day", "Could be better", "Enjoyed it", "A great day", "Absolutely brilliant"],
    note: "Your enjoyment, regardless of how many fish you caught.",
  },
  {
    key: "water_clarity",
    label: "Water clarity",
    low: "Very murky",
    high: "Crystal clear",
    words: ["Very murky", "Cloudy", "Mixed clarity", "Clear", "Crystal clear"],
    note: "Overall impression across the water you fished; not measured visibility.",
  },
  {
    key: "sea_comfort",
    label: "Sea comfort",
    low: "Very uncomfortable",
    high: "Glassy & comfortable",
    words: ["Very uncomfortable", "Choppy", "Manageable", "Comfortable", "Glassy & comfortable"],
    note: "How comfortable the sea felt, not a wave-height measurement.",
  },
  {
    key: "current_strength",
    label: "Current strength",
    low: "Still water",
    high: "Ripping current",
    words: ["Still or barely moving", "Weak", "Moderate", "Strong", "Very strong"],
    note: "Perceived water movement, not boat speed or a measured current.",
  },
  {
    key: "bite_activity",
    label: "Bite activity",
    low: "Nothing touching",
    high: "Non-stop bites",
    words: ["No bites", "Very quiet", "Occasional bites", "Regular bites", "Non-stop bites"],
    note: "Include bites that did not result in a landed fish.",
  },
  {
    key: "bait_presence",
    label: "Baitfish activity",
    low: "None seen",
    high: "Bait everywhere",
    words: ["None seen", "A little", "Some bait around", "Plenty of bait", "Bait everywhere"],
    note: "Baitfish you noticed at the surface or on the fish finder. Unseen does not mean absent.",
  },
];
// Keep stored sea_comfort scores consistent (10 = calm) across both styles.
// Shore presents the inverse as roughness (10 = rough).
function dayFeelMetricsForMode(mode) {
  if (mode !== "shore") return dayFeelMetrics;
  return dayFeelMetrics.filter(m => !["current_strength", "bait_presence"].includes(m.key)).map(m =>
    m.key === "sea_comfort" ? {
      ...m,
      label: "Sea roughness",
      low: "Calm water",
      high: "Very rough surf",
      words: ["Calm water", "Gentle movement", "Moderate surf", "Rough surf", "Very rough surf"],
      note: "Wave action and water movement you could see from shore; not a measured current or wave height.",
    } : m
  );
}
function dayFeelScore(mode, key, value) {
  return mode === "shore" && key === "sea_comfort" && Number.isInteger(value) ? 10 - value : value;
}
function journalArt(key) {
  const fish =
    '<path d="M5 12c7-9 18-9 25 0-7 9-18 9-25 0Zm25 0 8-6v12l-8-6Z"/><circle cx="12" cy="10" r="1" fill="currentColor" stroke="none"/>';
  const art = {
    enjoyment:
      '<circle cx="24" cy="24" r="10" fill="#d9bb72" stroke="none"/><circle cx="24" cy="24" r="9"/><path d="M24 5v5m0 28v5M5 24h5m28 0h5M11 11l4 4m18 18 4 4M11 37l4-4m18-18 4-4"/>',
    water_clarity:
      '<path d="M24 5c-5 8-14 17-14 25a14 14 0 0 0 28 0c0-8-9-17-14-25Z" fill="#cbdccf"/><path d="M16 30c0 5 3 8 7 9m5-20 4 6"/>',
    sea_comfort:
      '<path d="M5 29q5-6 10 0t10 0 10 0 10 0M5 38q5-6 10 0t10 0 10 0 10 0M13 16h23l-5 7H19Z"/><path d="M24 7v9m-6-6h12"/>',
    current_strength:
      '<path d="M5 13h31m-6-6 6 6-6 6M12 25h31m-6-6 6 6-6 6M5 37h24m-6-6 6 6-6 6"/>',
    bite_activity:
      '<path d="M29 5v24a9 9 0 0 1-18 0v-7l5 5M25 5h8"/><circle cx="29" cy="10" r="2" fill="#d9bb72" stroke="none"/><path d="m37 20 5-3m-4 11h6"/>',
    pressure:
      '<path d="M10 36a18 18 0 1 1 28 0"/><path d="M14 33h20M24 13v4m-12 5 4 2m20-2-4 2M24 30l8-8"/><circle cx="24" cy="30" r="3" fill="#d9bb72"/>',
    temperature:
      '<path d="M20 29V10a5 5 0 0 1 10 0v19a10 10 0 1 1-10 0Z"/><path d="M25 16v18m11-20h5m-5 8h5"/><circle cx="25" cy="36" r="4" fill="#d9bb72" stroke="none"/>',
    rain:
      '<path d="M12 27a8 8 0 1 1 1-16 11 11 0 0 1 21 2 7 7 0 1 1 3 14Z" fill="#e1e8df"/><path d="m15 33-3 7m13-7-3 7m13-7-3 7"/>',
    refresh: '<path d="M35 13a15 15 0 1 0 4 18M27 13h9V4"/>',
    bait_presence: '<g transform="translate(1 6) scale(.75)">' + fish +
      '</g><g transform="translate(15 20) scale(.7)">' + fish +
      '</g><g transform="translate(1 32) scale(.55)">' + fish + "</g>",
  };
  return `<svg class="rating-art" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${
    art[key] || ""
  }</svg>`;
}
// Completion is based on the latest saved revision for this date and fishing style.
let dayRatingRows = new Map();
let dayRatingLoad = "loading";
let dayRatingEpoch = 0;
let dayRatingVersion = 0;
function dayRatingKey(date, mode) {
  return `${date}:${mode}`;
}
// All fishing is a union of recorded outings, never a third rating scope.
function dayRatingModes(date) {
  const modes = new Set();
  for (const c of catches) if (dayKey(c.caught_at) === date) modes.add(recordFishingMode(c));
  for (const t of trips) if (dayKey(t.started_at) === date) modes.add(recordFishingMode(t));
  return ["offshore", "shore"].filter(mode => modes.has(mode));
}
function dayRatingBadge(date, mode) {
  if (mode === "all") return dayRatingModes(date).map(scope => dayRatingBadge(date, scope)).join(" ");
  const metrics = dayFeelMetricsForMode(mode);
  const cached = dayRatingRows.get(dayRatingKey(date, mode));
  const row = cached?._missing ? null : cached;
  const count = row
    ? metrics.filter((metric) =>
      Number.isInteger(row[metric.key]) && row[metric.key] >= 0 && row[metric.key] <= 10
    ).length
    : 0;
  const complete = count === metrics.length;
  const state = complete
    ? "done"
    : row
    ? "partial"
    : cached?._missing || dayRatingLoad === "ready"
    ? "pending"
    : dayRatingLoad;
  const label = complete
    ? "Rating done"
    : row
    ? `Partly rated · ${count}/${metrics.length}`
    : state === "pending"
    ? "Not rated yet"
    : state === "error"
    ? "Rating unavailable"
    : "Checking rating…";
  const icon = complete ? '<path d="m3 8 3 3 7-8"/>' : '<circle cx="8" cy="8" r="5.5"/>';
  return `<span class="day-rating-status is-${state}" data-rating-date="${
    esc(date)
  }" data-rating-mode="${esc(mode)}" title="${
    esc(fishingModeLabels[mode])
  }: ${count} of ${metrics.length} scores saved"><svg viewBox="0 0 16 16" aria-hidden="true">${icon}</svg>${
    esc((fishingMode === "all" ? fishingModeLabels[mode] + " · " : "") + label)
  }</span>`;
}
function paintDayRatingBadges() {
  if (session && !$("insights-page").hidden) renderInsightsRatings();
  document.querySelectorAll("[data-rating-date]").forEach((badge) => {
    badge.outerHTML = dayRatingBadge(badge.dataset.ratingDate, badge.dataset.ratingMode);
  });
}
function rememberDayRating(row, date, mode) {
  const key = dayRatingKey(date, mode);
  dayRatingRows.set(key, {
    ...(row || {}),
    observation_date: date,
    fishing_mode: mode,
    _localVersion: ++dayRatingVersion,
    _missing: !row,
  });
  paintDayRatingBadges();
}
async function refreshDayRatings(owner, generation) {
  const version = dayRatingVersion;
  dayRatingLoad = "loading";
  paintDayRatingBadges();
  const latest = new Map();
  try {
    for (let offset = 0;; offset += 500) {
      const { data, error } = await client.from("fishing_day_observations").select(
        "id,observation_date,fishing_mode,recorded_at,enjoyment,water_clarity,sea_comfort,current_strength,bite_activity,bait_presence",
      )
        .eq("owner_id", owner).order("recorded_at", { ascending: false }).order("id", {
          ascending: false,
        }).range(offset, offset + 499);
      if (generation !== loadGeneration || session?.user.id !== owner) return;
      if (error) throw error;
      for (const row of data || []) {
        if (!row.observation_date || !Object.hasOwn(fishingModeLabels, row.fishing_mode)) continue;
        const key = dayRatingKey(row.observation_date, row.fishing_mode);
        if (!latest.has(key)) latest.set(key, row);
      }
      if (!data || data.length < 500) break;
    }
    for (const [key, row] of dayRatingRows) if (row._localVersion > version) latest.set(key, row);
    dayRatingRows = latest;
    dayRatingLoad = "ready";
  } catch {
    if (generation !== loadGeneration || session?.user.id !== owner) return;
    dayRatingLoad = "error";
  }
  paintDayRatingBadges();
}
function dayFeelWord(metric, value) {
  return metric.words[Math.min(4, Math.floor(value / 2.5))];
}
function dayObservationFormHTML(c, mode) {
  return `<section class="day-observations"><h2>${
    esc(dateLabel(c.caught_at))
  }</h2><p class="muted">${
    esc(fishingModeLabels[mode])
  }</p><form id="day-observation-form"><fieldset id="day-observation-fields" disabled>${
    dayFeelMetricsForMode(mode).map((m) =>
      `<section class="day-feel-card is-unrated" data-feel-card="${m.key}"><div class="day-feel-heading"><span class="day-feel-icon" aria-hidden="true">${
        journalArt(m.key)
      }</span><label for="day-feel-${m.key}">${m.label}</label><output for="day-feel-${m.key}" id="day-feel-value-${m.key}" aria-live="polite">Not rated</output></div><input type="range" min="0" max="10" step="1" value="5" id="day-feel-${m.key}" name="${m.key}" data-rated="false" aria-describedby="day-feel-note-${m.key}" aria-valuetext="Not rated"><div class="day-feel-ends"><span>${m.low}</span><span>${m.high}</span></div><div class="day-feel-bottom"><p id="day-feel-note-${m.key}" class="sr-only">${m.note}</p><button type="button" class="feel-clear" data-clear-feel="${m.key}" disabled>Clear rating</button></div></section>`
    ).join("")
  }<label class="day-notes-label">Anything else about the day?<textarea name="notes" rows="3" maxlength="1000" placeholder="Water changed after lunch, lots of birds, bait worked better…"></textarea></label><button type="submit" class="primary" id="save-day-observations">Save day ratings</button></fieldset><p id="day-observation-status" class="small muted" role="status">Loading your saved day observations…</p></form></section>`;
}
async function showDayObservations(c, selectedMode) {
  $("detail-label").textContent = "Day notes & ratings";
  $("details").dataset.view = "day-notes";
  const date = dayKey(c.caught_at);
  const modes = dayRatingModes(date);
  const mode = ["offshore", "shore"].includes(selectedMode) ? selectedMode
    : fishingMode === "all" ? (modes[0] || recordFishingMode(c)) : fishingMode;
  const metrics = dayFeelMetricsForMode(mode);
  const generation = ++conditionsGeneration;
  const ratingEpoch = dayRatingEpoch, ratingOwner = session?.user.id;
  $("detail-body").innerHTML = (fishingMode === "all" && modes.length > 1
    ? `<div class="actions" aria-label="Outing rating">${modes.map(scope => `<button type="button" data-rating-scope="${scope}" aria-pressed="${scope === mode}">${fishingModeLabels[scope]}</button>`).join("")}</div>` : "") + dayObservationFormHTML(c, mode);
  document.querySelectorAll("[data-rating-scope]").forEach(button => {
    button.onclick = () => showDayObservations(c, button.dataset.ratingScope);
  });
  if (!$("details").open) $("details").showModal();
  $("details").scrollTop = 0;
  const form = $("day-observation-form"),
    fields = $("day-observation-fields"),
    status = $("day-observation-status");
  const current = () =>
    generation === conditionsGeneration && session && $("details").open && form.isConnected;
  const paint = (metric, value) => {
    const input = form.elements[metric.key], rated = value !== null;
    input.dataset.rated = String(rated);
    input.value = rated ? value : 5;
    const word = rated ? dayFeelWord(metric, value) : "Not rated";
    input.setAttribute("aria-valuetext", rated ? `${value} out of 10 · ${word}` : "Not rated");
    const card = input.closest(".day-feel-card");
    card.classList.toggle("is-unrated", !rated);
    card.style.setProperty("--feel-fill", `${rated ? value * 10 : 0}%`);
    if (metric.key === "water_clarity") {
      card.style.setProperty("--feel-water", rated ? `hsl(${30 + value * 16} 28% 93%)` : "#f6f5ef");
    }
    $("day-feel-value-" + metric.key).textContent = rated ? `${value}/10 · ${word}` : "Not rated";
    form.querySelector(`[data-clear-feel="${metric.key}"]`).disabled = !rated;
  };
  for (const metric of metrics) {
    form.elements[metric.key].oninput = (event) => paint(metric, Number(event.currentTarget.value));
    // Tapping the existing midpoint should record 5 even without moving the thumb.
    form.elements[metric.key].onclick = (event) => paint(metric, Number(event.currentTarget.value));
    form.querySelector(`[data-clear-feel="${metric.key}"]`).onclick = () => paint(metric, null);
  }
  let writeId = null, lastSignature = null;
  const readPayload = () => {
    const payload = {
      observation_date: date,
      timezone: config.timezone,
      fishing_mode: mode,
      scale_version: "day-feel-v1",
      notes: form.elements.notes.value.trim() || null,
    };
    for (const m of metrics) {
      payload[m.key] = form.elements[m.key].dataset.rated === "true"
        ? dayFeelScore(mode, m.key, Number(form.elements[m.key].value))
        : null;
    }
    return payload;
  };
  form.onsubmit = async (event) => {
    event.preventDefault();
    if (!current() || fields.disabled) return;
    const payload = readPayload();
    if (!metrics.some((m) => payload[m.key] !== null) && !payload.notes) {
      status.textContent = "Move at least one slider or add a note before saving.";
      return;
    }
    if (!form.reportValidity()) return;
    const signature = JSON.stringify(payload);
    if (signature !== lastSignature || !writeId) {
      writeId = crypto.randomUUID();
      lastSignature = signature;
    }
    fields.disabled = true;
    status.textContent = "Saving your day observations…";
    try {
      let { error } = await client.from("fishing_day_observations").insert({
        id: writeId,
        ...payload,
      });
      if (error?.code === "23505") {
        const existing = await client.from("fishing_day_observations").select("id").eq(
          "id",
          writeId,
        ).limit(1);
        if (!existing.error && existing.data?.some((row) => row.id === writeId)) error = null;
      }
      if (error) throw error;
      if (dayRatingEpoch === ratingEpoch && session?.user.id === ratingOwner) {
        rememberDayRating({ id: writeId, ...payload }, date, mode);
      }
      if (current()) {
        status.textContent = "Saved for this day. Earlier versions are kept in your history.";
      }
    } catch {
      if (current()) {
        status.textContent =
          "Could not save. Your ratings are still here; reconnect and try again.";
      }
    } finally {
      if (current()) fields.disabled = false;
    }
  };
  try {
    const { data, error } = await client.from("fishing_day_observations").select("*").eq(
      "observation_date",
      date,
    ).eq("fishing_mode", mode).order("recorded_at", { ascending: false }).order("id", {
      ascending: false,
    }).limit(1);
    if (!current()) return;
    if (error) throw error;
    const saved = data?.[0];
    rememberDayRating(saved, date, mode);
    for (const m of metrics) {
      paint(m, Number.isInteger(saved?.[m.key]) ? dayFeelScore(mode, m.key, saved[m.key]) : null);
    }
    form.elements.notes.value = saved?.notes || "";
    if (saved) {
      writeId = saved.id;
      lastSignature = JSON.stringify(readPayload());
    }
    status.textContent = saved
      ? "Your saved ratings are loaded. Change any slider to add a new version."
      : "No ratings saved yet. Only sliders you use will be recorded.";
    fields.disabled = false;
  } catch {
    if (current()) {
      status.innerHTML =
        'Saved ratings could not be loaded. <button type="button" id="retry-day-observations" class="quiet">Try again</button>';
    }
    if (current()) $("retry-day-observations").onclick = () => showDayObservations(c, mode);
  }
}
// Saved setup is explicit; never infer it from GPS or other nearby catches.
const catchSetupLabels = {
  position_method: { anchored: "Anchored", drifting: "Drifting", rocks: "Rocks", sand: "Sand" },
  tackle_method: { bait: "Bait", jigging: "Jigging", spinning: "Spinning" },
};
function catchSetup(c) {
  const raw = c.raw_payload || {};
  const method = (key) => {
    const value = c[key] ?? raw[key];
    if (value != null) {
      return Object.hasOwn(catchSetupLabels[key], value)
        ? catchSetupLabels[key][value]
        : "Unrecognised setting";
    }
    return Object.hasOwn(raw, key) && raw.capture_source!=="journal_manual" ? "Not set on watch" : "Not recorded";
  };
  const mode = c.fishing_mode ?? raw.fishing_mode;
  const legacy = mode == null || (mode === "offshore" && c.raw_payload && !raw.fishing_mode);
  return {
    style: legacy ? "Offshore (legacy default)" : fishingModeLabels[mode] || "Unrecognised setting",
    position: method("position_method"),
    tackle: method("tackle_method"),
  };
}
function field(label, value) {
  return `<div><dt>${esc(label)}</dt><dd>${esc(value ?? "Not recorded")}</dd></div>`;
}
const conditionLabels = {
  sea_surface_temperature: "Sea surface temperature",
  temperature_2m: "Air temperature",
  wind_speed_10m: "Wind speed",
  wind_direction_10m: "Wind direction",
  wind_gusts_10m: "Wind gusts",
  pressure_msl: "Barometric pressure (sea level)",
  pressure_change_3h: "Pressure change over 3 hours",
  cloud_cover: "Cloud cover",
  precipitation: "Rain",
  relative_humidity_2m: "Humidity",
  visibility: "Visibility",
  ocean_current_velocity: "Current speed",
  ocean_current_direction: "Current direction",
  wave_height: "Significant wave height",
  wave_direction: "Wave direction",
  wave_period: "Wave period",
  wave_peak_period: "Wave peak period",
  swell_wave_height: "Swell height",
  swell_wave_direction: "Swell direction",
  swell_wave_period: "Swell period",
  swell_wave_peak_period: "Swell peak period",
  estimated_depth_m: "Estimated seabed depth (GEBCO; metres)",
  depth_source: "Estimated depth source",
  depth_resolution_arc_seconds: "Bathymetry grid spacing (arc seconds)",
  sea_level_height_msl: "Sea level including tides",
  tidal_stage: "Tidal stage",
  lunar_tidal_cycle: "Lunar tidal cycle",
  water_clarity: "Water clarity",
  water_temperature: "Measured water temperature",
  current_strength: "Observed current",
  notes: "Notes",
};
function moonGraphic(phase, southern = false) {
  const fraction = ((phase % 1) + 1) % 1;
  const edge = [], terminator = [], direction = fraction <= .5 ? 1 : -1;
  for (let step = 0; step <= 48; step++) {
    const y = -1 + step / 24, radius = Math.sqrt(Math.max(0, 1 - y * y));
    edge.push(`${(60 + direction * radius * 44).toFixed(2)},${(60 + y * 44).toFixed(2)}`);
    terminator.unshift(
      `${(60 + direction * Math.cos(fraction * 2 * Math.PI) * radius * 44).toFixed(2)},${
        (60 + y * 44).toFixed(2)
      }`,
    );
  }
  return `<svg class="moon-art" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="53" fill="#ffffff08"/><g${
    southern ? ' transform="rotate(180 60 60)"' : ""
  }><circle cx="60" cy="60" r="44" fill="#293b4c"/><polygon points="${
    edge.concat(terminator).join(" ")
  }" fill="#f6edce"/><circle cx="60" cy="60" r="44" fill="none" stroke="#fff" stroke-opacity=".18"/></g><circle cx="12" cy="25" r="1.5" fill="#f6edce"/><circle cx="106" cy="91" r="2" fill="#f6edce"/><path d="M101 18v8m-4-4h8" stroke="#f6edce" stroke-width="1.5"/></svg>`;
}
function skyFor(p) {
  if (typeof p.precipitation === "number" && p.precipitation > 0) {
    return { kind: "rain", label: "Raining", note: `${p.precipitation} mm precipitation` };
  }
  if (typeof p.visibility === "number" && p.visibility < 1000) {
    return { kind: "mist", label: "Foggy", note: "Visibility below 1 km" };
  }
  if (typeof p.visibility === "number" && p.visibility < 5000 && p.relative_humidity_2m >= 90) {
    return { kind: "mist", label: "Misty", note: "Low visibility and high humidity" };
  }
  if (typeof p.cloud_cover !== "number") return null;
  const night = p.sources?.weather?.values?.is_day === 0 || p.is_day === 0;
  return {
    kind: p.cloud_cover >= 80 ? "cloud" : p.cloud_cover >= 20 ? "partly" : night ? "night" : "sun",
    label: p.cloud_cover >= 80
      ? "Overcast"
      : p.cloud_cover >= 20
      ? "Partly cloudy"
      : night
      ? "Clear night"
      : "Clear sky",
    note: `${p.cloud_cover}% cloud cover`,
  };
}
function weatherGraphic(kind) {
  const sun =
    '<circle cx="46" cy="43" r="18" fill="#efbd55"/><g stroke="#efbd55" stroke-width="3.5" stroke-linecap="round"><path d="M46 12v-5m0 72v-5M15 43h-5m72 0h-5M24 21l-4-4m48 48 4 4M24 65l-4 4m48-48 4-4"/></g>';
  const cloud =
    '<path d="M29 76c-14 0-19-18-8-26 1-18 27-24 36-9 14-8 29 1 29 13 22 0 25 31 3 31H34" fill="#c7d9df"/><path d="M29 76h60" stroke="#b3cbd3" stroke-width="3" stroke-linecap="round"/>';
  const rain =
    '<g stroke="#5793b4" stroke-width="4" stroke-linecap="round"><path d="m37 94-4 9m25-9-4 9m25-9-4 9"/></g>';
  const mist =
    '<g stroke="#8ca9b2" stroke-width="4" stroke-linecap="round"><path d="M20 90h66M32 101h69M14 110h60"/></g>';
  return `<svg class="weather-art" viewBox="0 0 120 120" aria-hidden="true">${
    kind === "night"
      ? '<path d="M73 23a32 32 0 1 0 22 51A34 34 0 0 1 73 23" fill="#7c92b9"/>'
      : kind === "sun"
      ? sun
      : kind === "partly"
      ? sun + cloud
      : cloud
  }${kind === "rain" ? rain : kind === "mist" ? mist : ""}</svg>`;
}
function temperatureCard(p, units, key = "temperature_2m") {
  const value = p[key], unit = units?.[key];
  if (typeof value !== "number" || !Number.isFinite(value)) return "";
  const water = key !== "temperature_2m";
  const label = {
    temperature_2m: "Air temperature",
    water_temperature: "Water temperature · measured",
    sea_surface_temperature: "Water temperature · sea surface",
  }[key];
  const note = key === "sea_surface_temperature"
    ? "Model estimate at the surface, not fishing depth"
    : key === "water_temperature"
    ? "Your recorded measurement"
    : "";
  const celsius = unit === "°C" || unit === "C";
  const position = Math.max(0, Math.min(100, (value + 10) / 50 * 100));
  return `<div class="temperature-card${
    water ? " water-temperature-card" : ""
  }"><span class="visual-label">${label}</span><strong class="temperature-value">${
    esc(value)
  }<small>${esc(unit || "")}</small></strong>${
    celsius
      ? `<div class="temperature-scale" aria-label="${esc(label)} ${
        esc(value)
      } degrees Celsius"><span style="left:${position}%"></span></div><div class="temperature-range"><span>−10°</span><span>15°</span><span>40°</span></div>`
      : ""
  }${note ? `<p class="small muted">${note}</p>` : ""}</div>`;
}
function waterTemperatureCard(p, units) {
  const finite = (value) => typeof value === "number" && Number.isFinite(value);
  const key = finite(p.water_temperature) ? "water_temperature" : "sea_surface_temperature";
  if (finite(p[key])) return temperatureCard(p, units, key);
  return '<div class="temperature-card water-temperature-card"><span class="visual-label">Water temperature</span><strong class="temperature-value">—</strong><p class="small muted">Unavailable</p></div>';
}
function windDirectionCard(p) {
  const valid = typeof p.wind_direction_10m === "number" && Number.isFinite(p.wind_direction_10m);
  const degrees = valid ? ((p.wind_direction_10m % 360) + 360) % 360 : null;
  const compass = valid ? compassPoint(degrees) : "";
  return `<div class="pressure-card wind-direction-card"><span class="visual-label">Wind direction</span><strong class="temperature-value">${
    valid ? `${compass}<small>${Math.round(degrees) % 360}°</small>` : "—"
  }</strong><p class="small muted">${
    valid ? "Direction the wind is blowing from" : "Unavailable"
  }</p></div>`;
}
function pressureCard(p, units) {
  const valid = (value) => typeof value === "number" && Number.isFinite(value);
  const value = valid(p.pressure_msl)
    ? `${esc(p.pressure_msl)}<small>${esc(units?.pressure_msl || "hPa")}</small>`
    : "—";
  const change = valid(p.pressure_change_3h)
    ? ` · ${p.pressure_change_3h > 0 ? "+" : ""}${esc(p.pressure_change_3h)} ${
      esc(units?.pressure_change_3h || "hPa")
    } over 3 hours`
    : "";
  return `<div class="pressure-card"><span class="visual-label">Barometric pressure</span><strong class="temperature-value">${value}</strong><p class="small muted">${
    valid(p.pressure_msl) ? `Sea-level pressure${change}` : "Unavailable"
  }</p></div>`;
}
function conditionVisuals(p, units) {
  const phase = p.moon_phase_fraction, sky = skyFor(p);
  const moon = typeof phase === "number" && Number.isFinite(phase)
    ? `<div class="moon-card">${
      moonGraphic(phase, p.catch_location?.latitude < 0)
    }<span class="visual-label">${esc(p.moon_phase)}</span><strong>${
      esc(p.moon_illumination)
    }% illuminated</strong><small>Calculated moon phase</small></div>`
    : "";
  const weather = sky
    ? `<div class="weather-card">${
      weatherGraphic(sky.kind)
    }<span class="visual-label">Weather at catch</span><strong>${sky.label}</strong><small>${
      esc(sky.note)
    } · estimated</small></div>`
    : "";
  const temperature = temperatureCard(p, units) + waterTemperatureCard(p, units) +
    pressureCard(p, units) + windDirectionCard(p);
  return moon || weather || temperature
    ? `<div class="condition-visuals">${moon}${weather}${temperature}</div>`
    : "";
}

function fishingScore(p) {
  // Normalize the existing four-component model from its original saved inputs.
  // This is a conditions index, not a calibrated probability of a bite.
  if (
    ![p.moon_phase_fraction, p.wind_speed_10m, p.cloud_cover, p.pressure_change_3h].every((value) =>
      typeof value === "number" && Number.isFinite(value)
    )
  ) return null;
  const total = Math.abs(Math.cos(p.moon_phase_fraction * 2 * Math.PI)) +
    (p.wind_speed_10m < 25 ? 1 : 0) +
    (p.cloud_cover >= 40 ? 1 : 0) +
    (Math.abs(p.pressure_change_3h) <= 2 ? 1 : 0);
  return Math.round(total / 4 * 100);
}
function fishingRating(score) {
  return score === null ? null : Math.min(3, Math.floor(score / 25));
}
function fishingScoreCard(p) {
  if (!p.bite_estimate) return "";
  const score = fishingScore(p);
  const rating = fishingRating(score);
  const fish =
    `<svg class="score-fish-art" viewBox="0 0 140 90" aria-hidden="true"><path d="M100 44 131 23 125 46 131 68 100 52" fill="#537e70"/><path d="m48 33 22-22 17 25M48 59l22 17 10-15" fill="#789c87"/><path d="M11 46C34 16 82 15 112 46 82 77 34 76 11 46Z" fill="#245c48"/><path d="M13 47c33 6 64 7 94 0-24 25-69 29-94 0" fill="#89af94"/><path d="M44 29c10 11 10 23 0 34" fill="none" stroke="#d7e4cd" stroke-width="2"/><path d="m59 46 19-5-9 14" fill="#bdd0ad"/><circle cx="29" cy="40" r="4" fill="#ecdcab"/><circle cx="29" cy="40" r="2" fill="#123a2c"/><path d="m14 48 9 2M84 32l9 6m-17-9 9 6" stroke="#c4d7bd" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  return `<section class="fishing-score" aria-label="Fishing conditions score"><div class="score-school" aria-label="${
    rating === null ? "Fish rating unavailable" : rating + " out of 3 fish"
  }"><div class="score-fish-icons" aria-hidden="true">${
    [1, 2, 3].map((n) =>
      `<span class="score-fish-slot${
        rating === null || n > rating ? " is-inactive" : ""
      }">${fish}</span>`
    ).join("")
  }</div><span class="score-rating">${
    rating === null ? "— / 3" : rating + " / 3"
  }</span></div><div class="score-content"><div class="score-heading"><span class="score-caption">Fishing conditions</span><strong class="score-value">${
    score === null ? "—" : score + "<small>%</small>"
  }</strong></div><span class="score-verdict">${
    esc(p.bite_estimate.label || "Conditions estimate")
  }</span>${
    score === null
      ? '<p class="small muted">Score unavailable: missing saved inputs.</p>'
      : `<div class="score-track" role="meter" aria-label="Conditions score" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${score}"><span style="width:${score}%"></span></div>`
  }</div></section><p class="score-note">Estimated conditions</p>`;
}

function waterClarityCard(data) {
  const observation = data?.find((snapshot) =>
    snapshot.provider === "Angler observation" &&
    ["Clear", "Slightly cloudy", "Murky"].includes(snapshot.raw_payload?.water_clarity)
  );
  return `<div class="pressure-card water-clarity-card"><span class="visual-label">Water clarity</span><strong class="temperature-value">${
    observation ? esc(observation.raw_payload.water_clarity) : "Not recorded"
  }</strong><p class="small muted">${observation ? "Observed" : ""}</p></div>`;
}
function measurementCards(p, units = {}) {
  const groups = [
    ["Weather", [
      "temperature_2m",
      "wind_speed_10m",
      "wind_direction_10m",
      "wind_gusts_10m",
      "pressure_msl",
      "pressure_change_3h",
      "cloud_cover",
      "precipitation",
      "relative_humidity_2m",
      "visibility",
    ]],
    ["Ocean", [
      "sea_surface_temperature",
      "ocean_current_velocity",
      "ocean_current_direction",
      "wave_height",
      "wave_direction",
      "wave_period",
      "wave_peak_period",
      "swell_wave_height",
      "swell_wave_direction",
      "swell_wave_period",
      "swell_wave_peak_period",
      "sea_level_height_msl",
      "tidal_stage",
      "lunar_tidal_cycle",
      "estimated_depth_m",
      "depth_source",
      "depth_resolution_arc_seconds",
    ]],
    ["Your observations", ["water_clarity", "water_temperature", "current_strength", "notes"]],
  ];
  return groups.map(([title, keys]) => {
    const fields = keys.filter((key) => typeof p[key] === "string" || Number.isFinite(p[key]));
    if (!fields.length) return "";
    return `<section class="measurement-group"><h4>${title}</h4><dl class="measurement-cards">${
      fields.map((key) =>
        field(
          conditionLabels[key],
          typeof p[key] === "number"
            ? `${Math.round(p[key] * 100) / 100}${units[key] ? " " + units[key] : ""}`
            : p[key],
        )
      ).join("")
    }</dl></section>`;
  }).join("") || '<p class="muted">No measurements were supplied for this snapshot.</p>';
}
function conditionsHTML(data) {
  if (!data?.length) {
    return waterClarityCard(data) +
      '<p class="muted">Conditions are awaiting collection. Use Refresh catch weather to try now.</p>';
  }
  const displayed = data.some((s) => s.model_version === "fishing-history-v2")
    ? data.filter((s) => s.model_version !== "fishing-context-v1")
    : data;
  return waterClarityCard(data) + displayed.map((snapshot) => {
    const p = snapshot.raw_payload || {};
    const visuals = conditionVisuals(p, snapshot.units);
    const fish = fishingScoreCard(p);
    const missing = snapshot.model_version === "fishing-context-v1"
      ? ["sea_surface_temperature", "ocean_current_velocity", "tidal_stage"].filter((key) =>
        !(key in p)
      ).map((key) => field(conditionLabels[key], "Unavailable at this location / time")).join("")
      : "";
    if (snapshot.provider === "Angler observation") {
      return `<section class="saved-observation"><h4>Your saved observations</h4>${
        measurementCards(p, snapshot.units)
      }${p.tidal_stage ? `<p>${esc(p.tidal_stage)}</p>` : ""}</section>`;
    }
    return `<p class="small muted">${esc(snapshot.provider)}${
      snapshot.sample_at
        ? " · " + esc(dateLabel(snapshot.sample_at)) + " " + esc(timeLabel(snapshot.sample_at))
        : ""
    }</p>${visuals}${fish}<details class="condition-measurements"><summary>All measurements</summary>${
      measurementCards(p, snapshot.units)
    }${missing ? `<dl class="detail-grid">${missing}</dl>` : ""}</details>${
      p.status === "partial"
        ? '<p class="small muted">Some provider data is unavailable. Collection will retry automatically.</p>'
        : ""
    }`;
  }).join("") +
    '<details class="reference-notes"><summary>Data sources</summary><p>Model estimates for the catch time and location. Sea temperature is at the surface; currents and tides may differ locally. <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo &amp; contributing models ↗</a></p></details>';
}
function compassPoint(degrees) {
  return [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW",
  ][Math.round(((degrees % 360) + 360) % 360 / 22.5) % 16];
}
function historyContextHTML(context) {
  if (!context?.features?.windows) {
    return '<section class="condition-history" aria-label="Previous 72 hours"><p class="muted">History is not available yet. Use Refresh catch weather below to check for saved history.</p></section>';
  }
  const number = (value) => Number.isFinite(value) ? esc(Math.round(value * 10) / 10) : "—";
  const periods = [3, 6, 12, 24, 48, 72];
  const panels = periods.map((hours) => {
    const w = context.features.windows[hours] || {};
    const metric = (label, value, unit, symbol, note) =>
      `<div class="history-metric"><span class="history-symbol" aria-hidden="true">${
        journalArt(
          { "≋": "current_strength", "☂": "rain", "↕": "pressure", "≈": "temperature" }[symbol],
        )
      }</span><span>${label}</span><strong>${number(value)}<small>${
        Number.isFinite(value) ? " " + unit : ""
      }</small></strong><small>${note}</small></div>`;
    const change = (value) =>
      !Number.isFinite(value)
        ? "No change estimate"
        : value > 0
        ? "↑ Rising"
        : value < 0
        ? "↓ Falling"
        : "→ Steady";
    const direction = Number.isFinite(w.wind_direction_10m?.mean_degrees)
      ? ` · ${compassPoint(w.wind_direction_10m.mean_degrees)}`
      : "";
    return `<div class="history-period" data-history-panel="${hours}"${
      hours === 24 ? "" : " hidden"
    }><p class="history-window-label">The ${hours} hours leading up to this catch</p><div class="history-metrics">${
      metric("Average wind", w.wind_speed_10m?.mean, "km/h", "≋", "Modelled wind" + direction)
    }${
      metric(
        "Total rain",
        w.precipitation?.total_mm,
        "mm",
        "☂",
        w.precipitation?.total_is_partial
          ? "Partial rainfall coverage *"
          : "Accumulated over this window",
      )
    }${
      metric("Pressure change", w.pressure_msl?.change, "hPa", "↕", change(w.pressure_msl?.change))
    }${
      metric(
        "Sea temperature change",
        w.sea_surface_temperature?.change,
        "°C",
        "≈",
        change(w.sea_surface_temperature?.change),
      )
    }</div></div>`;
  }).join("");
  const rows = periods.map((h) => {
    const w = context.features.windows[h] || {};
    return `<tr><th>${h} h</th><td>${number(w.wind_speed_10m?.mean)}</td><td>${
      number(w.precipitation?.total_mm)
    }${w.precipitation?.total_is_partial ? "*" : ""}</td><td>${
      number(w.pressure_msl?.change)
    }</td><td>${number(w.sea_surface_temperature?.change)}</td></tr>`;
  }).join("");
  return `<section class="condition-history" aria-label="Previous 72 hours"><div class="history-periods" role="group" aria-label="Hours before catch">${
    periods.map((h) =>
      `<button type="button" data-history-hours="${h}" aria-pressed="${h === 24}">${h}h</button>`
    ).join("")
  }</div><div class="history-results" aria-live="polite">${panels}</div><details class="history-table"><summary>Compare all periods</summary><div class="history-table-scroll"><table><thead><tr><th>Before catch</th><th>Wind km/h</th><th>Rain mm</th><th>Pressure Δ hPa</th><th>Sea temp Δ °C</th></tr></thead><tbody>${rows}</tbody></table></div></details>${
    context.status === "partial"
      ? '<p class="small muted">Some historical measurements are missing.</p>'
      : ""
  }</section>`;
}
function addConditionActions(c, generation) {
  const container = $("conditions");
  container.insertAdjacentHTML(
    "beforeend",
    '<div class="condition-actions"><button type="button" id="collect-conditions" class="condition-action"><span aria-hidden="true">' +
      journalArt("refresh") +
      '</span><span><strong>Refresh catch weather</strong><small>For this catch’s time and location</small></span></button></div><p id="condition-status" role="status" class="small muted"></p><details class="history-disclosure"><summary>Weather before the catch <span class="small muted">Up to 72 hours</span></summary><div id="condition-history-slot"><p class="small muted">Checking previous 72 hours…</p></div></details>',
  );
  $("collect-conditions").onclick = async () => {
    const button = $("collect-conditions");
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    $("condition-status").textContent = "Checking weather and 72-hour history for this catch…";
    try {
      const { data, error } = await client.functions.invoke("fishing-conditions", {
        body: { catch_archive_id: c.archive_id },
      });
      if (error || !data?.stored) throw error || Error("Collection unavailable");
      if (generation === conditionsGeneration && session && $("details").open) {
        const scroll = $("details").scrollTop;
        await showDetail(c);
        if (generation + 1 === conditionsGeneration && $("condition-status")) {
          $("condition-status").textContent = data.cached
            ? "Saved conditions are up to date. No new measurements were added."
            : "Weather and history updated for this catch.";
          $("details").scrollTop = scroll;
        }
      }
    } catch (error) {
      if (generation === conditionsGeneration && $("condition-status")) {
        const status = error?.context?.status;
        $("condition-status").textContent = status === 401
          ? "Your sign-in has expired. Sign in again to update weather."
          : !navigator.onLine
          ? "You are offline. Reconnect and try Refresh catch weather again."
          : "Weather could not be updated. Your saved conditions are still available; try again shortly.";
      }
    } finally {
      if (button.isConnected) {
        button.disabled = false;
        button.removeAttribute("aria-busy");
      }
    }
  };
}
async function showDayConditions(rows) {
  $("detail-label").textContent = "Day conditions";
  $("details").dataset.view = "day-conditions";
  const generation = ++conditionsGeneration;
  $("detail-body").innerHTML = `<h2>${
    esc(dateLabel(rows[0].caught_at))
  }</h2><p class="muted">Conditions at each catch location and time.</p><div id="day-conditions">Loading saved conditions…</div>`;
  if (!$("details").open) $("details").showModal();
  try {
    const snapshots = [];
    // Bound requests for long days; preserve each catch's location and timestamp.
    for (let start = 0; start < rows.length; start += 50) {
      const { data, error } = await client.from("fishing_condition_snapshots").select(
        "catch_archive_id,provider,model_version,sample_at,retrieved_at,units,raw_payload",
      ).in("catch_archive_id", rows.slice(start, start + 50).map((c) => c.archive_id)).order(
        "retrieved_at",
        { ascending: false },
      );
      if (error) throw error;
      snapshots.push(...data);
    }
    if (generation !== conditionsGeneration || !session || !$("details").open) return;
    $("day-conditions").replaceChildren();
    for (const c of rows) {
      const entry = document.createElement("section");
      entry.className = "day-condition-entry";
      entry.innerHTML = `<h3>${
        esc(timeLabel(c.caught_at))
      } · <button type="button" class="fish-name-link" data-profile="${esc(c.species_id)}">${
        esc(nameOf(c))
      }</button></h3>${
        conditionsHTML(snapshots.filter((s) => s.catch_archive_id === c.archive_id))
      }`;
      const button = document.createElement("button");
      button.className = "quiet";
      button.textContent = "Open catch / record conditions";
      button.onclick = () => showDetail(c);
      entry.append(button);
      $("day-conditions").append(entry);
    }
  } catch {
    if (generation === conditionsGeneration && $("day-conditions")) {
      $("day-conditions").textContent = "Day conditions could not be loaded. Try again.";
    }
  }
}

async function showDetail(c) {
  $("detail-label").textContent = "Catch details";
  $("details").dataset.view = "catch";
  const generation = ++conditionsGeneration;
  const setup = catchSetup(c);
  const gpsDelay = Math.round(
    (new Date(c.gps_at) - new Date(c.caught_at)) / 1000,
  );
  $("detail-body").innerHTML = `${fishImage(c.species_id, true)}<h2>${esc(nameOf(c))}</h2>${
    scientificCaption(c.species_id)
  }<p class="muted">${esc(dateLabel(c.caught_at))} · ${
    esc(timeLabel(c.caught_at))
  }</p><div class="catch-edit-toolbar">${fishStatusHTML(c)}<span class="catch-actions"><button type="button" id="edit-current-fish" class="quiet">Edit fish</button><button type="button" id="remove-current-fish" class="quiet danger">Remove fish</button></span></div><dl class="detail-grid catch-primary">${
    field(
      "Fish length",
      Number.isInteger(c.raw_payload?.length_cm) ? `${c.raw_payload.length_cm} cm` : null,
    )
  }${field("Estimated weight", estimateFishWeight(c).kg===null?estimateFishWeight(c).reason:`About ${estimateFishWeight(c).kg.toFixed(2)} kg`)}${field("Estimated age", fishAgeLabel(c).replace("Estimated age: ",""))}${field("Fishing style", setup.style)}${field(recordFishingMode(c)==="shore"?"Shore terrain":"Boat movement", setup.position)}${
    field("Tackle", setup.tackle)
  }</dl>${fishAgeGuideHTML(c.species_id)}<details class="record-details"><summary>Location &amp; GPS record</summary><dl class="detail-grid">${
    field("Latitude", c.latitude.toFixed(6))
  }${field("Longitude", c.longitude.toFixed(6))}${
    field("Location source", c.raw_payload?.capture_source==="journal_manual"?"Added afterward · map-selected location":c.gps_quality===4?"Watch GPS · good":"Watch GPS · usable")
  }${field("Fix relative to catch", c.gps_at ? `${gpsDelay}s` : "No GPS fix recorded")}</dl><p class="record-id muted">Catch ID: ${
    esc(c.catch_id)
  }</p>${c.journal_revision?`<p class="small muted">Corrected in journal · revision ${esc(c.journal_revision)}. Original uploaded values retained.</p>`:""}</details><div id="conditions" class="condition"><h3>Conditions</h3><p class="muted">Checking saved conditions…</p></div>`;
  $("edit-current-fish").onclick=()=>openFishEditor(c);
  $("remove-current-fish").onclick=()=>openFishRemoval(c);
  upgradeFishPortrait(c.species_id);
  if (!$("details").open) $("details").showModal();
  $("details").scrollTop = 0;
  $("detail-body").scrollTop = 0;
  try {
    const { data, error } = await client.from("fishing_condition_snapshots")
      .select("provider,model_version,sample_at,retrieved_at,units,raw_payload").eq(
        "catch_archive_id",
        c.archive_id,
      ).order("retrieved_at", { ascending: false }).limit(10);
    if (generation !== conditionsGeneration || !session || !$("details").open) {
      return;
    }
    if (error) throw error;
    $("conditions").innerHTML = "<h3>Conditions</h3>" + conditionsHTML(data);
    addConditionActions(c, generation);
    try {
      const history = await client.from("fishing_environment_features").select(
        "features,astronomy,quality,status",
      ).eq("catch_archive_id", c.archive_id).eq("feature_version", "fishing-history-v2").limit(1);
      if (generation === conditionsGeneration && session && $("details").open) {
        $("condition-history-slot").innerHTML = history.error
          ? '<p class="muted">History could not be loaded. Try Refresh catch weather again.</p>'
          : historyContextHTML(history.data?.[0]);
      }
    } catch {
      if (generation === conditionsGeneration && $("condition-history-slot")) {
        $("condition-history-slot").textContent =
          "History could not be loaded. Try Refresh catch weather again.";
      }
    }
  } catch {
    if (generation === conditionsGeneration && $("conditions")) {
      $("conditions").innerHTML =
        '<h3>Conditions</h3><p class="muted">Conditions could not be loaded. Your catch is still saved.</p>';
      addConditionActions(c, generation);
      $("condition-history-slot").innerHTML = historyContextHTML(null);
    }
  }
}
document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  $("main-content").focus();
  $("main-content").scrollIntoView({ block: "start", behavior: "instant" });
});
const viewKeys = ["home", "map", "totals", "diary", "spots", "insights"];
const viewNames = {
  home: "Home",
  map: "Map",
  totals: "Species",
  diary: "Days",
  spots: "Spots",
  insights: "Insights",
};
function insightsAvailable() {
  return document.documentElement.dataset.insights !== "off";
}
function selectedPages() {
  const pages = [
    ...new Set(
      location.hash.slice(1).split(",").map((key) =>
        key === "days" || key === "trips" ? "diary" : key
      ).filter((key) => viewKeys.includes(key) && (key !== "insights" || insightsAvailable())),
    ),
  ];
  return [pages.at(-1) || "home"];
}
function route() {
  const pages = selectedPages();
  const page = pages[0];
  document.body.classList.toggle("home-only", pages.length === 1 && pages[0] === "home");
  for (const key of viewKeys) {
    const section = $(`${key}-page`);
    section.hidden = !pages.includes(key);
    section.dataset.viewLabel = viewNames[key];
    section.style.order = "";
    const tab = document.querySelector(`.tabs [data-page="${key}"]`);
    tab.dataset.selected = String(pages.includes(key));
    tab.setAttribute("aria-current", page === key ? "page" : "false");
  }
  document.body.dataset.page = page;
  $("page-title").textContent = pages.map((key) => viewNames[key]).join(" + ");
  $("empty").hidden =
    !catchesLoaded || !pages.some((key) => (key === "totals" || (key === "map" && mapViewMode === "catches"))) ||
    visible.length > 0;
  document.title = $("page-title").textContent + " · Catch and Conditions";
  if (page === "totals") { renderTotals(); warmSpeciesThumbnails(); }
  if ((page === "diary" || page === "spots") && session && !$("journal").hidden) renderTrips();
  if (pages.includes("insights") && session && !$("journal").hidden) renderInsights();
  if (pages.includes("map") && session && !$("journal").hidden) {
    renderMap();
    requestAnimationFrame(() => map?.invalidateSize({ pan: false }));
  }
}
// Reserve the measured account bar height so the pinned page tabs never cover it.
const accountBar = document.querySelector(".masthead");
const accountBarSize = new ResizeObserver(() => {
  document.documentElement.style.setProperty(
    "--account-bar-height",
    `${accountBar.getBoundingClientRect().height}px`,
  );
});
accountBarSize.observe(accountBar);
document.querySelectorAll(".tabs [data-page]").forEach((tab) => {
  tab.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    location.hash = tab.dataset.page;
    route();
  });
});
document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-map-lat]");
  if (!target) return;
  openSpotOnMap(
    Number(target.dataset.mapLat),
    Number(target.dataset.mapLon),
    target.dataset.mapLabel,
  );
});
updateModeControls();
document.querySelectorAll("button[data-fishing-mode]").forEach((button) => {
  button.addEventListener("click", () => setFishingMode(button.dataset.fishingMode));
});
for (const id of ["species", "from", "to"]) {
  $(id).addEventListener("change", render);
}
$("filter-species-info").onclick = () => {
  if ($("species").value) showSpeciesProfile($("species").value);
};
$("spot-search").addEventListener("input", filterSpotCards);
$("clear").onclick = () => {
  for (const id of ["species", "from", "to"]) $(id).value = "";
  render();
};
$("fit").onclick = fitMap;
$("refresh").onclick = refreshJournal;
document.addEventListener("click", (event) => {
  const period = event.target.closest("[data-history-hours]");
  if (period) {
    const section = period.closest(".condition-history");
    section.querySelectorAll("[data-history-hours]").forEach((button) =>
      button.setAttribute("aria-pressed", String(button === period))
    );
    section.querySelectorAll("[data-history-panel]").forEach((panel) =>
      panel.hidden = panel.dataset.historyPanel !== period.dataset.historyHours
    );
    return;
  }
  const button = event.target.closest("[data-profile]");
  if (button) showSpeciesProfile(button.dataset.profile);
});
$("close-detail").onclick = () => $("details").close();
$("details").addEventListener("close", () => {
  // A queued close event from an earlier view must not invalidate a reopened catch.
  if (!$("details").open) conditionsGeneration++;
});
window.addEventListener("hashchange", () => {
  route();
  window.scrollTo({ top: 0, behavior: "instant" });
});
// Keep the displayed journal stable. Refresh is explicit, or follows a saved edit.
// Focus, network changes and timers must not rebuild the page beneath the reader.
$("signout").onclick = async () => {
  $("signout").disabled = true;
  try {
    const { error } = await client.auth.signOut({ scope: "local" });
    if (error) throw error;
    session = null;
    resetPrivateView();
    loginMessage("Signed out.");
  } catch {
    message("Could not sign out. Please try again.", true);
  } finally {
    $("signout").disabled = false;
  }
};
$("login-password-toggle").onclick = () => {
  const show = $("password").type === "password";
  $("password").type = show ? "text" : "password";
  $("login-password-toggle").textContent = show ? "Hide" : "Show";
  $("login-password-toggle").setAttribute("aria-pressed", String(show));
};
$("email").addEventListener("keydown", (event) => {
  if (event.key === "Enter") { event.preventDefault(); $("password").focus(); }
});
$("login-form").onsubmit = async (event) => {
  event.preventDefault();
  if (!client || $("login-button").disabled) return;
  $("login-button").disabled = true;
  $("login-button").textContent = "Signing in…";
  $("login-password-toggle").disabled = true;
  $("email").readOnly = $("password").readOnly = true;
  $("login-form").setAttribute("aria-busy", "true");
  loginMessage("Signing in…");
  try {
    const { data, error } = await authDeadline(client.auth.signInWithPassword({
      email: $("email").value.trim(), password: $("password").value,
    }));
    if (error) throw error;
    if (!data?.session) throw new Error("No session returned");
    $("login-button").textContent = "Opening journal…";
    document.activeElement?.blur();
    applyJournalSession(data.session);
  } catch (error) {
    const text = error?.code === "invalid_credentials"
      ? "That email or password didn’t match. Please try again."
      : error?.code === "email_not_confirmed"
      ? "Please confirm your email before signing in."
      : error?.status === 429
      ? "Too many sign-in attempts. Wait a moment, then try again."
      : /fetch|network|timeout|abort/i.test((error?.name || "") + " " + (error?.message || ""))
      ? "The connection was interrupted. Your password is still here—try again."
      : "Could not sign in. Please try again.";
    loginMessage(text, true);
  } finally {
    $("login-button").disabled = false;
    $("login-button").textContent = "Sign in";
    $("login-password-toggle").disabled = false;
    $("email").readOnly = $("password").readOnly = false;
    $("login-form").removeAttribute("aria-busy");
    hideLoginPassword();
  }
};
const journalAuth={epoch:0,request:null,latestRequest:null,subscription:null,sessionSeen:false,pendingPositive:false};
function authDeadline(promise,timeout=10000) {
  let timer;
  return Promise.race([Promise.resolve(promise),new Promise((_,reject)=>{
    timer=setTimeout(()=>{const error=new Error("Sign-in connection timed out");error.name="TimeoutError";reject(error);},timeout);
  })]).finally(()=>clearTimeout(timer));
}
function showLoginRecovery() {
  finishLoginRestore();
  loginMessage("Couldn't reconnect yet. Try again or sign in below.");
  const retry=document.createElement("button");retry.type="button";retry.className="quiet";
  retry.textContent="Try again";retry.onclick=()=>void restoreJournalSession();
  $("login-status").append(" ",retry);
}
function applyJournalSession(next) {
  // Never await data or another auth operation inside an auth-state callback.
  void setSession(next).catch(()=>{
    if(!session||$("journal").hidden)showLoginRecovery();
    else message("Your journal is open. Tap Refresh to retry loading catches.",true);
  });
}
function restoreJournalSession(timeout=10000) {
  const authClient=client;
  if(!authClient?.auth?.getSession)return Promise.resolve();
  if(journalAuth.request?.client===authClient)return journalAuth.request.promise;
  const request={client:authClient,epoch:journalAuth.epoch,promise:null};
  journalAuth.request=journalAuth.latestRequest=request;
  const current=()=>client===authClient&&journalAuth.epoch===request.epoch&&journalAuth.latestRequest===request;
  const reading=Promise.resolve().then(()=>authClient.auth.getSession()).then(({data,error})=>{
    if(!current())return;
    if(error)throw error;
    const next=data?.session||null;
    if(!next&&journalAuth.pendingPositive)return;
    journalAuth.sessionSeen=!!next;applyJournalSession(next);
  });
  request.promise=authDeadline(reading,timeout).catch(()=>{
    if(current()&&(!session||$("journal").hidden))showLoginRecovery();
  }).finally(()=>{if(journalAuth.request===request)journalAuth.request=null;});
  return request.promise;
}
function handleJournalAuthEvent(authClient,event,next) {
  if(client!==authClient||!["SIGNED_IN","SIGNED_OUT","INITIAL_SESSION","TOKEN_REFRESHED"].includes(event))return;
  // A late empty initial notification must not undo a successful sign-in/refresh.
  if(event==="INITIAL_SESSION"&&!next&&journalAuth.sessionSeen)return;
  journalAuth.sessionSeen=!!next;journalAuth.pendingPositive=!!next;
  const epoch=++journalAuth.epoch;
  setTimeout(()=>{
    if(client!==authClient||epoch!==journalAuth.epoch)return;
    journalAuth.pendingPositive=false;applyJournalSession(next);
  },0);
}
function setupJournalAuth(authClient,restoreTimeout=10000) {
  journalAuth.subscription?.unsubscribe();
  journalAuth.epoch++;journalAuth.request=null;journalAuth.latestRequest=null;
  journalAuth.sessionSeen=false;journalAuth.pendingPositive=false;
  const result=authClient.auth.onAuthStateChange((event,next)=>handleJournalAuthEvent(authClient,event,next));
  journalAuth.subscription=result?.data?.subscription||null;
  void restoreJournalSession(restoreTimeout);
}
function recoverJournalOnReturn() {
  if(!document.hidden&&(!session||$("journal").hidden))void restoreJournalSession();
}
window.addEventListener("pageshow",recoverJournalOnReturn);
window.addEventListener("focus",recoverJournalOnReturn);
window.addEventListener("online",recoverJournalOnReturn);
document.addEventListener("visibilitychange",recoverJournalOnReturn);

async function start() {
  $("filter-panel").open = false;
  if (!window.supabase) {
    loginMessage(
      "The sign-in library could not load. Refresh and try again.",
      true,
    );
    $("login-button").disabled = true;
    return;
  }
  const key = config.publishableKey;
  let allowed = typeof key === "string" && key.startsWith("sb_publishable_");
  if (!allowed && typeof key === "string" && key.split(".").length === 3) {
    try {
      allowed = JSON.parse(
        atob(key.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")),
      ).role === "anon";
    } catch {
      allowed = false;
    }
  }
  if (!allowed) {
    loginMessage(
      "One setup step remains: add your Supabase publishable key to config.js.",
    );
    $("login-button").disabled = true;
    return;
  }
  // Supabase restores this browser’s saved session and refreshes expired tokens.
  client = window.supabase.createClient(config.supabaseUrl, key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
    },
    global: {
      fetch: async (url, options = {}) => {
        const controller = new AbortController();
        const abort = () => controller.abort();
        if (options.signal?.aborted) controller.abort();
        else options.signal?.addEventListener("abort", abort, { once: true });
        const timeout = setTimeout(abort, 20000);
        try {
          return await fetch(url, { ...options, signal: controller.signal });
        } finally {
          clearTimeout(timeout);
          options.signal?.removeEventListener("abort", abort);
        }
      },
    },
  });
  setupJournalAuth(client);
}

function setupHomeAlbum() {
  const book = $("home-album");
  if (!book) return;
  const pages = [...book.querySelectorAll("[data-album-page]")];
  let index = 0, gesture = null, timer = null, visible = false;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  function schedule() {
    clearTimeout(timer);
    $("album-position").setAttribute("aria-live", "off");
    if (visible && !document.hidden) {
      timer = setTimeout(() => {
        turn((index + 1) % pages.length);
        schedule();
      }, 5000);
    }
  }
  function manual(next) {
    turn(next);
    schedule();
  }
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    schedule();
  }, { threshold: .25 }).observe(book);
  document.addEventListener("visibilitychange", schedule);
  function turn(next) {
    const target = Math.max(0, Math.min(pages.length - 1, next));
    book.querySelector(".album-ghost")?.remove();
    if (target !== index && !motion.matches) {
      const outgoing = pages[index].cloneNode(true);
      outgoing.removeAttribute("data-album-page");
      outgoing.removeAttribute("role");
      outgoing.removeAttribute("aria-label");
      outgoing.setAttribute("aria-hidden", "true");
      outgoing.classList.add("album-ghost");
      outgoing.inert = true;
      book.querySelector(".album-pages").append(outgoing);
      setTimeout(() => outgoing.remove(), 1200);
    }
    index = target;
    pages.forEach((page, i) => {
      page.hidden = i !== index;
      page.setAttribute("role", "group");
      page.setAttribute("aria-roledescription", "slide");
      page.setAttribute("aria-label", `${i + 1} of ${pages.length}`);
    });
    pages[index].querySelector("img").loading = "eager";
    $("album-prev").disabled = index === 0;
    $("album-next").disabled = index === pages.length - 1;
    $("album-position").textContent = `Photo ${index + 1} of ${pages.length}`;
  }
  $("album-prev").onclick = () => manual(index - 1);
  $("album-next").onclick = () => manual(index + 1);
  book.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const next =
      { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: pages.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    manual(next);
  });
  book.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch" || event.pointerType === "pen") {
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }
  });
  book.addEventListener("pointerup", (event) => {
    if (!gesture || gesture.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x, dy = event.clientY - gesture.y;
    gesture = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) manual(index + (dx < 0 ? 1 : -1));
  });
  book.addEventListener("pointercancel", () => {
    gesture = null;
  });
  book.querySelectorAll("img").forEach((img) => img.draggable = false);
  turn(0);
  schedule();
}
if (insightsAvailable()) setupInsights();
setupHomeAlbum();
start();
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  // Updates apply on the next opening; never interrupt a login or unsaved form.
  navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
    .then((registration) => registration.update()).catch(() => {});
}

$("manual-close").onclick=$("manual-cancel").onclick=()=>resetManualCatch();
$("manual-catch").addEventListener("cancel",event=>{event.preventDefault();if(!manualCatchState.saving)resetManualCatch();});
$("manual-catch-form").addEventListener("submit",saveManualCatch);
$("manual-mode").onchange=()=>{updateManualCatchOptions();restoreManualCatchDefaults();};
$("manual-date").onchange=()=>{
  if(manualCatchState.fixedDate)$("manual-date").value=manualCatchState.fixedDate;
  else {
    if(manualCatchState.marker){manualCatchState.map.removeLayer(manualCatchState.marker);manualCatchState.marker=null;}
    for(const axis of ["latitude","longitude"]) {$("manual-"+axis).value="";$("manual-"+axis+"-entry").value="";$("manual-"+axis+"-entry").setCustomValidity("");}
    $("manual-nearby").replaceChildren();
    if($("manual-time").value===manualCatchState.suggestedTime)$("manual-time").value="";
    manualCatchState.suggestedTime=null;$("manual-time-hint").textContent="";
  }
  updateManualCatchContext();
};
$("manual-time").onchange=()=>{manualCatchState.suggestedTime=null;$("manual-time-hint").textContent="";updateManualCatchTrips();};
$("manual-spot-day").onchange=updateManualCatchContext;
$("manual-spot").onchange=()=>{const value=$("manual-spot").value;if(value){const [lat,lon]=value.split(",").map(Number);setManualCatchLocation(lat,lon);}};
for(const axis of ["latitude","longitude"])$("manual-"+axis+"-entry").onchange=updateManualCoordinateEntry;
for(const id of ["manual-latitude","manual-longitude"])$(id).onchange=()=>{if($("manual-latitude").value!==""&&$("manual-longitude").value!=="")setManualCatchLocation(+$("manual-latitude").value,+$("manual-longitude").value);};

$("manual-confirm-setup").onclick=()=>{manualCatchState.confirmedSetup=manualSetupSignature();$("manual-catch-form").requestSubmit();};
$("manual-skip-setup").onclick=()=>{manualCatchState.skipSetup=true;$("manual-catch-form").requestSubmit();};
$("trip-edit-picker").onchange=loadTripEditor;
$("trip-edit-close").onclick=resetTripEditor;
$("trip-edit").addEventListener("cancel",event=>{event.preventDefault();if(!tripEditState.saving)resetTripEditor();});
$("trip-edit-form").addEventListener("submit",saveTripAdjustment);
$("trip-edit-skip-setup").onclick=()=>{tripEditState.skipSetup=true;$("trip-edit-form").requestSubmit();};
for(const id of ["trip-edit-start","trip-edit-end"])$(id).onchange=previewTripAdjustment;

$("trip-edit-check-sync").onclick=async()=>{
  const day=tripEditState.day,owner=session?.user.id,generation=tripEditState.generation;
  if(!owner)return;$("trip-edit-check-sync").disabled=true;
  try {
    while($("refresh").disabled&&session?.user.id===owner)await new Promise(resolve=>setTimeout(resolve,100));
    if(session?.user.id!==owner)return;
    await refreshJournal();
    if(session?.user.id!==owner||tripEditState.generation!==generation||!$("trip-edit").open)return;
    openTripEditor(day);
    if(!tripEditState.trip)$("trip-edit-missing-text").textContent="No completed trip has arrived for this day yet. End and sync the watch trip, then check again. Your saved catches are unchanged.";
  } finally {$("trip-edit-check-sync").disabled=false;}
};

$("fish-remove-confirm").onclick=()=>void setFishRemoved(true);
$("fish-remove-cancel").onclick=()=>{if(!fishRemovalState.saving)resetFishRemoval(false);};
$("fish-remove-undo").onclick=()=>void setFishRemoved(false);
$("fish-remove").addEventListener("cancel",event=>{event.preventDefault();if(!fishRemovalState.saving)resetFishRemoval(false);});
$("fish-edit-form").addEventListener("submit",saveFishEdit);
$("fish-edit-close").onclick=resetFishEditor;
$("fish-edit").addEventListener("cancel",event=>{event.preventDefault();if(!fishEditState.saving)resetFishEditor();});
$("fish-edit-mode").onchange=updateFishEditOptions;

renderCatchPointsMatrix();

$("manual-trip-form").onsubmit=saveManualTrip;
for(const id of ["manual-trip-mode","manual-trip-start","manual-trip-end","manual-trip-next-day","manual-trip-anglers","manual-trip-lines","manual-trip-activity","manual-trip-link"])$(id).addEventListener("change",previewManualTrip);

// Keep phone page gestures steady; Leaflet retains its own pinch and zoom controls.
function preventPhonePageZoom(event) {
  if(!window.matchMedia("(max-width: 600px)").matches || event.target.closest?.(".leaflet-container"))return;
  if(event.type.startsWith("gesture") || event.touches?.length>1)event.preventDefault();
}
document.addEventListener("touchmove",preventPhonePageZoom,{passive:false});
document.addEventListener("gesturestart",preventPhonePageZoom,{passive:false});
document.addEventListener("gesturechange",preventPhonePageZoom,{passive:false});

$("catch-download-close").onclick=resetCatchDownload;
$("catch-download").addEventListener("cancel",event=>{event.preventDefault();resetCatchDownload();});
$("catch-download-day").onclick=()=>{if(catchDownloadState.date)downloadLoggedCatches(catchDownloadState.date);};
$("catch-download-all").onclick=()=>downloadLoggedCatches();
