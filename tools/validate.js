var fs = require('fs');
var path = require('path');
var vm = require('vm');

var root = path.resolve(__dirname, '..');
var dataFiles = [
  'js/data/core.js',
  'js/data/regions.js',
  'js/data/events-world.js',
  'js/data/events-africa.js',
  'js/data/events-westasia.js',
  'js/data/events-europe.js',
  'js/data/events-steppe-southasia.js',
  'js/data/events-china.js',
  'js/data/events-eastasia.js',
  'js/data/events-sea-oceania.js',
  'js/data/events-americas.js',
  'js/data/links.js'
];

var context = {
  console: console,
  Math: Math,
  Set: Set,
  Object: Object,
  Array: Array
};
context.window = context;
vm.createContext(context);

for (var i = 0; i < dataFiles.length; i++) {
  var filePath = path.join(root, dataFiles[i]);
  var code = fs.readFileSync(filePath, 'utf8');
  vm.runInContext(code, context, { filename: dataFiles[i] });
}

var HT = context.HT;
var errors = [];
var warnings = [];

function err(msg) {
  errors.push(msg);
}

function inEra(year, era) {
  if (era.end === 2025) return year >= era.start && year <= era.end;
  return year >= era.start && year < era.end;
}

// 1. Regions check
var regionIds = {};
var allIds = {};
var childrenCount = {};

for (var rIdx = 0; rIdx < HT.regions.length; rIdx++) {
  var r = HT.regions[rIdx];
  if (regionIds[r.id]) err('Duplicate region id: ' + r.id);
  regionIds[r.id] = r;
  allIds[r.id] = 'region';
  childrenCount[r.id] = 0;
}

for (var rIdx2 = 0; rIdx2 < HT.regions.length; rIdx2++) {
  var reg = HT.regions[rIdx2];
  if (reg.parent) {
    if (!regionIds[reg.parent]) err('Region ' + reg.id + ' unknown parent: ' + reg.parent);
    else childrenCount[reg.parent]++;
  }
  if (reg.branchFrom && !regionIds[reg.branchFrom]) {
    err('Region ' + reg.id + ' unknown branchFrom: ' + reg.branchFrom);
  }
  if (reg.splitYear === 0 || reg.splitYear < -300000 || reg.splitYear > 2025) {
    err('Region ' + reg.id + ' invalid splitYear: ' + reg.splitYear);
  }
}

// 2. Events check
var eventsPerRegion = {};
var eventsByRegionEra = {};
var milestoneSeen = {};
var impCounts = { 1: 0, 2: 0, 3: 0 };

for (var rInit = 0; rInit < HT.regions.length; rInit++) {
  eventsByRegionEra[HT.regions[rInit].id] = {};
  for (var eInit = 0; eInit < HT.eras.length; eInit++) {
    eventsByRegionEra[HT.regions[rInit].id][HT.eras[eInit].id] = 0;
  }
}

for (var eIdx = 0; eIdx < HT.events.length; eIdx++) {
  var ev = HT.events[eIdx];
  if (!ev.id) err('Event missing id at index ' + eIdx);
  if (allIds[ev.id]) err('Duplicate id: ' + ev.id + ' (existing: ' + allIds[ev.id] + ')');
  allIds[ev.id] = 'event';

  if (!regionIds[ev.region]) err('Event ' + ev.id + ' unknown region: ' + ev.region);
  eventsPerRegion[ev.region] = (eventsPerRegion[ev.region] || 0) + 1;

  if (typeof ev.year !== 'number' || ev.year === 0 || ev.year < -300000 || ev.year > 2025) {
    err('Event ' + ev.id + ' invalid year: ' + ev.year);
  }
  if (ev.end !== undefined) {
    if (typeof ev.end !== 'number' || ev.end === 0 || ev.end < ev.year || ev.end > 2025) {
      err('Event ' + ev.id + ' invalid end: ' + ev.end + ' (year=' + ev.year + ')');
    }
  }
  if (!HT.categories[ev.category]) {
    err('Event ' + ev.id + ' invalid category: ' + ev.category);
  }
  if ([1, 2, 3].indexOf(ev.importance) === -1) {
    err('Event ' + ev.id + ' invalid importance: ' + ev.importance);
  } else {
    impCounts[ev.importance]++;
  }

  if (!ev.desc || String(ev.desc).trim().length < 6) {
    err('Event ' + ev.id + ' missing or too short desc');
  }

  if (ev.milestone) {
    if (!HT.milestones[ev.milestone]) {
      err('Event ' + ev.id + ' invalid milestone: ' + ev.milestone);
    }
    var mKey = ev.region + '::' + ev.milestone;
    if (milestoneSeen[mKey]) {
      err('Duplicate milestone ' + ev.milestone + ' in region ' + ev.region + ': ' + milestoneSeen[mKey] + ' and ' + ev.id);
    }
    milestoneSeen[mKey] = ev.id;
  }

  if (regionIds[ev.region] && ev.year < regionIds[ev.region].splitYear) {
    err('Event ' + ev.id + ' year (' + ev.year + ') < region splitYear (' + regionIds[ev.region].splitYear + ')');
  }

  if (eventsByRegionEra[ev.region]) {
    for (var erIdx = 0; erIdx < HT.eras.length; erIdx++) {
      var era = HT.eras[erIdx];
      if (inEra(ev.year, era)) {
        eventsByRegionEra[ev.region][era.id]++;
      }
    }
  }
}

// 3. Periods check
var periodsPerRegion = {};
for (var pIdx = 0; pIdx < HT.periods.length; pIdx++) {
  var p = HT.periods[pIdx];
  if (!p.id) err('Period missing id at index ' + pIdx);
  if (allIds[p.id]) err('Duplicate id: ' + p.id);
  allIds[p.id] = 'period';

  if (!regionIds[p.region]) err('Period ' + p.id + ' unknown region: ' + p.region);
  periodsPerRegion[p.region] = (periodsPerRegion[p.region] || 0) + 1;

  if (typeof p.start !== 'number' || p.start === 0 || p.start < -300000 || p.start > 2025) {
    err('Period ' + p.id + ' invalid start: ' + p.start);
  }
  if (typeof p.end !== 'number' || p.end === 0 || p.end <= p.start || p.end > 2025) {
    err('Period ' + p.id + ' invalid end: ' + p.end + ' (start=' + p.start + ')');
  }
  if (!p.desc || String(p.desc).trim().length < 4) {
    err('Period ' + p.id + ' missing desc');
  }
}

// 4. Links check
for (var lIdx = 0; lIdx < HT.links.length; lIdx++) {
  var lk = HT.links[lIdx];
  if (!lk.id) err('Link missing id at index ' + lIdx);
  if (allIds[lk.id]) err('Duplicate id: ' + lk.id);
  allIds[lk.id] = 'link';

  if (!lk.from || !regionIds[lk.from.region]) err('Link ' + lk.id + ' invalid from.region');
  if (!lk.to || !regionIds[lk.to.region]) err('Link ' + lk.id + ' invalid to.region');
  if (!lk.from || lk.from.year === 0 || lk.from.year < -300000 || lk.from.year > 2025) err('Link ' + lk.id + ' invalid from.year');
  if (!lk.to || lk.to.year === 0 || lk.to.year < -300000 || lk.to.year > 2025) err('Link ' + lk.id + ' invalid to.year');
}

// 5. Coverage matrix checks
var holoceneEras = ['neolithic', 'ancient', 'classical', 'medieval', 'early_modern', 'modern'];

for (var lrIdx = 0; lrIdx < HT.regions.length; lrIdx++) {
  var lr = HT.regions[lrIdx];
  if (lr.id === 'world') {
    for (var we = 0; we < HT.eras.length; we++) {
      var wEra = HT.eras[we];
      var wCnt = eventsByRegionEra.world[wEra.id] || 0;
      if (wCnt < 2) err('world missing coverage in era ' + wEra.id + ' (' + wCnt + ' < 2)');
    }
  } else if (childrenCount[lr.id] > 0) {
    // Parent continent
    var pCnt = eventsByRegionEra[lr.id].paleolithic || 0;
    if (pCnt < 2) err('Continent ' + lr.id + ' has only ' + pCnt + ' paleolithic events (< 2)');
  } else {
    // Leaf region (26 subregions + steppe)
    var ec = eventsPerRegion[lr.id] || 0;
    var pc = periodsPerRegion[lr.id] || 0;
    if (ec < 12) err('Leaf region ' + lr.id + ' has only ' + ec + ' events (< 12)');
    if (pc < 5) err('Leaf region ' + lr.id + ' has only ' + pc + ' periods (< 5)');
    for (var he = 0; he < holoceneEras.length; he++) {
      var hEraId = holoceneEras[he];
      var cnt = eventsByRegionEra[lr.id][hEraId] || 0;
      if (cnt < 2) {
        err('Region ' + lr.id + ' in era ' + hEraId + ' has only ' + cnt + ' events (< 2)');
      }
    }
  }
}

if ((eventsPerRegion.china || 0) < 115) err('China events ' + (eventsPerRegion.china || 0) + ' < 115');
if ((periodsPerRegion.china || 0) < 25) err('China periods ' + (periodsPerRegion.china || 0) + ' < 25');
if (HT.events.length < 700) err('Total events ' + HT.events.length + ' < 700');
if (HT.periods.length < 220) err('Total periods ' + HT.periods.length + ' < 220');
if (HT.links.length < 36) err('Total links ' + HT.links.length + ' < 36');

console.log('=== World History Tree Data Stats ===');
console.log('Regions:', HT.regions.length);
console.log(
  'Events:', HT.events.length,
  '(imp1:', impCounts[1] + ' [' + ((impCounts[1] / HT.events.length) * 100).toFixed(1) + '%], imp2:', impCounts[2] + ', imp3:', impCounts[3] + ')'
);
console.log('Periods:', HT.periods.length);
console.log('Links:', HT.links.length);

console.log('\n=== Region × Era Matrix (Events | Periods) ===');
var header = 'Region'.padEnd(17) + HT.eras.map(function (e) { return e.name.padStart(5); }).join('') + '  | Evs | Per';
console.log(header);
for (var mi = 0; mi < HT.regions.length; mi++) {
  var mr = HT.regions[mi];
  var rowStr = mr.id.padEnd(17);
  for (var ei = 0; ei < HT.eras.length; ei++) {
    var c = eventsByRegionEra[mr.id][HT.eras[ei].id] || 0;
    rowStr += String(c).padStart(7);
  }
  rowStr += '  | ' + String(eventsPerRegion[mr.id] || 0).padStart(3) + ' | ' + String(periodsPerRegion[mr.id] || 0).padStart(3);
  console.log(rowStr);
}

if (warnings.length > 0) {
  console.log('\nWarnings (' + warnings.length + '):');
  for (var wi = 0; wi < warnings.length; wi++) console.log('  - ' + warnings[wi]);
}

if (errors.length > 0) {
  console.error('\nValidation FAILED with ' + errors.length + ' errors:');
  for (var eOut = 0; eOut < errors.length; eOut++) console.error('  ✗ ' + errors[eOut]);
  process.exit(1);
} else {
  console.log('\nValidation PASSED!');
}
