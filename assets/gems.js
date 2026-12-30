(function () {
"use strict";
var root = document.getElementById("gems");
if (!root || !window.WLMAP) return;
/* Checked 30 December 2026. at: [lat, lng]. near: the easiest base on the main map. */
var G = [
{ id: "toro", n: "Bajos del Toro waterfalls", at: [10.25, -84.28], t: ["water"], near: "La Fortuna or San Jos\u00e9", w: "Catarata del Toro drops about 90 metres (300 feet) into an old volcano crater. A few minutes away, the Blue Falls really are that blue.", c: "Closed on Sundays. You can't swim under the big one, and you need the reserve's own guide for the Blue Falls. Expect steps." },
{ id: "finca", n: "The stone spheres at Finca 6", at: [8.91, -83.48], t: ["history"], near: "Uvita, or on the way to Drake Bay", w: "Hundreds of years ago people here carved near-perfect stone balls, some taller than you. This is where you can still see them lying where they were left. It's a World Heritage Site and most people drive straight past.", c: "Closed on Mondays. Open 8am to 4pm. It's hot and flat, so go early.", l: ["https://www.museocostarica.go.cr/", "National Museum of Costa Rica"] },
{ id: "guay", n: "Guayabo, the lost town", at: [9.97, -83.69], t: ["history", "walk"], near: "Turrialba", w: "Stone roads, mounds and water channels that still work, left by a town that emptied out before the Spanish arrived. Good birds in the trees too.", c: "Open every day, 8am to 3:30pm. Cards only at the entrance. It shut for a week after heavy rain in August 2026, so check first in the wet months." },
{ id: "orosi", n: "The Orosi Valley", at: [9.8, -83.85], t: ["walk", "history"], near: "San Jos\u00e9", w: "Coffee hillsides, a small colonial church and warm pools, with Tapant\u00ed's rainforest at the far end. A softer first or last stop than a city hotel.", c: "Tapant\u00ed is one of the wettest corners of the country, so take a proper raincoat. Its tickets are sold on the park ticket site.", l: ["https://serviciosenlinea.sinac.go.cr", "Park tickets (SINAC)"] },
{ id: "pac", n: "Rafting the Pacuare", at: [9.93, -83.55], t: ["water"], near: "Turrialba, or a transfer from San Jos\u00e9", w: "A day through a rainforest gorge that no road reaches. Some companies pick you up in San Jos\u00e9 and drop you by the Caribbean, so it doubles as a transfer.", c: "Proper rapids, so check the age limits. Water levels change trips at short notice. Pick a company on its safety record, not its price." },
{ id: "cano", n: "Ca\u00f1o Negro by boat", at: [10.89, -84.79], t: ["wildlife", "water"], near: "Bijagua or La Fortuna", w: "A slow boat through wetlands full of caiman, monkeys, sloths and more water birds than you'll be able to name.", c: "Many tours sold as Ca\u00f1o Negro never go into the refuge itself. The river outside is still good, but ask before you pay. It's a long day from La Fortuna." },
{ id: "ost", n: "The turtles at Ostional", at: [9.99, -85.7], t: ["wildlife", "beach"], near: "Nosara", w: "On a few nights each month, thousands of olive ridley turtles come up one beach together to lay their eggs.", c: "Only with a certified local guide. It tends to happen in the days before a new moon, mostly in the second half of the year, and nobody can promise you a date. Ask locally before you travel for it." },
{ id: "barra", n: "Barra Honda caves", at: [10.17, -85.35], t: ["walk"], near: "S\u00e1mara", w: "Climb down a ladder into limestone caves with a guide, then walk up to a viewpoint over the Gulf of Nicoya.", c: "Caves are for the dry season, and the main one isn't for under-12s or anyone who hates heights or tight spaces. Call ahead to check they're running." },
{ id: "curu", n: "Cur\u00fa Wildlife Refuge", at: [9.79, -84.92], t: ["wildlife", "beach"], near: "Santa Teresa or Montezuma", w: "A small private refuge with easy trails, a quiet bay and monkeys who live there year round. A good first wildlife stop with kids.", c: "It sells its own tickets, so it isn't on the park site. Check opening times before you drive over." },
{ id: "luc", n: "San Lucas, the prison island", at: [9.94, -84.9], t: ["history"], near: "Puntarenas", w: "An island prison until 1991, with drawings still on the cell walls. It became a national park in 2020.", c: "Boat only, usually as a tour from Puntarenas. Entry is sold on the park ticket site, so ask whether your tour includes it.", l: ["https://serviciosenlinea.sinac.go.cr", "Park tickets (SINAC)"] },
{ id: "zar", n: "Zarcero's clipped hedges", at: [10.185, -84.39], t: ["history"], near: "Between San Jos\u00e9 and La Fortuna", w: "Tunnels of hedge arches and odd green creatures in front of a pretty village church. Twenty minutes, free, and a good leg stretch.", c: "It's a stop, not a destination. The mountain road can be foggy in the afternoon, so go through in the morning." },
{ id: "sar", n: "Sarch\u00ed and its painted oxcarts", at: [10.06, -84.31], t: ["history"], near: "Between San Jos\u00e9 and La Fortuna", w: "The town that kept painted oxcarts going. There's a giant one in the square, and workshops where you can watch them being painted.", c: "Plenty of the shops are just shops. Look for a working workshop." },
{ id: "man", n: "Gandoca-Manzanillo", at: [9.63, -82.64], t: ["beach", "walk", "wildlife"], near: "Puerto Viejo", w: "The road runs out and the jungle walks down to little beaches. The headland path at Manzanillo is one of the prettiest short walks in the country.", c: "Muddy, with no lifeguards. A local guide finds far more wildlife than you will. Don't leave anything on the beach while you swim." },
{ id: "cah", n: "Cahuita's flat jungle trail", at: [9.73, -82.83], t: ["beach", "wildlife", "walk"], near: "Puerto Viejo", w: "A level path between the forest and the sea, with sloths and monkeys above you. One of the easiest wildlife walks for small kids or bad knees.", c: "The village entrance runs on donations, so bring cash. Snorkelling is only with a guide." },
{ id: "sie", n: "The Sierpe mangroves", at: [8.77, -83.6], t: ["water", "wildlife"], near: "On the way to Drake Bay", w: "One of the biggest mangrove wetlands in Central America. The boat to Drake Bay goes through it, so you might get it as part of the journey.", c: "The river mouth can be rough. Go on a morning boat and wear the life jacket." },
{ id: "gol", n: "Golfo Dulce", at: [8.62, -83.3], t: ["water", "wildlife", "beach"], near: "Puerto Jim\u00e9nez or Golfito", w: "A deep, calm gulf with rainforest down to the water. Dolphins live here, and humpbacks come in to rest with their calves, roughly August to October.", c: "It's a long way from anywhere. Give it three nights or leave it for next time." },
{ id: "wil", n: "Wilson Botanical Garden", at: [8.785, -82.96], t: ["walk", "wildlife"], near: "San Vito", w: "A huge collection of palms, orchids and tropical plants on a cool hillside, run by scientists. A dream for gardeners and birders.", c: "Far south, near Panama. Best with a night at the research station, which you book ahead.", l: ["https://tropicalstudies.org/", "Organization for Tropical Studies"] },
{ id: "pal", n: "Palo Verde wetlands", at: [10.35, -85.35], t: ["wildlife", "water"], near: "Liberia", w: "Dry forest and marsh by the Tempisque River. In the dry months, ducks, storks and spoonbills crowd into what water's left.", c: "Hot, with plenty of mosquitoes. Boat trips are the easy way to see it." },
{ id: "ros", n: "Santa Rosa and La Casona", at: [10.84, -85.62], t: ["history", "walk", "beach"], near: "Liberia or Playas del Coco", w: "The old ranch house where Costa Ricans beat back an invading army in 1856, set in rare tropical dry forest.", c: "The road down to the beaches is very rough and often closed. Go for the house and the trails unless you have a serious 4x4." },
{ id: "dot", n: "San Gerardo de Dota", at: [9.55, -83.81], t: ["wildlife", "walk"], near: "San Jos\u00e9", w: "A cold green valley with a trout river and quetzals, high above the heat. Even people who don't care about birds love it.", c: "Mornings are properly cold, and the last road down is steep. Two nights is about right." }
];
var KIND = { water: "Waterfalls and boats", wildlife: "Wildlife", beach: "Quiet beaches", history: "History", walk: "Walks and gardens" };
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function by(id) { return G.filter(function (g) { return g.id === id; })[0]; }
function xy(g) { return [299 + (g.at[1] + 84.209) * 167, 220 - (g.at[0] - 9.994) * 167]; }
var saved = [], sel = "toro", kind = "", fromLink = false;
var q = (window.location.search.match(/[?&]g=([a-z.]+)/) || [])[1];
if (q) { saved = q.split(".").filter(by); fromLink = saved.length > 0; if (saved.length) sel = saved[0]; }
else try { saved = JSON.parse(window.localStorage.getItem("wl-gems") || "[]").filter(by); } catch (e) { saved = []; }
function keep() { try { window.localStorage.setItem("wl-gems", JSON.stringify(saved)); } catch (e) { /* private mode */ } }
root.innerHTML = '<div class="gm-kinds" role="group" aria-label="Show">' + [["", "Everything"]].concat(Object.keys(KIND).map(function (k) { return [k, KIND[k]]; })).map(function (k) {
return '<button type="button" data-kind="' + k[0] + '">' + k[1] + "</button>"; }).join("") + "</div>" +
'<div class="ex-grid"><div class="ex-map"><svg viewBox="-20 -5 640 575" role="group" aria-label="Map of lesser-known places in Costa Rica"><path class="x-land" d="' + window.WLMAP + '"/>' +
G.map(function (g) { var p = xy(g); return '<g class="gm-pin" data-id="' + g.id + '" transform="translate(' + p[0].toFixed(0) + "," + p[1].toFixed(0) + ')"><circle r="21" class="pin-hit"/><circle r="9" class="gm-dot"/><title>' + esc(g.n) + "</title></g>"; }).join("") +
'</svg><label class="ex-pick">Pick from a list <select aria-label="Place">' + G.map(function (g) { return '<option value="' + g.id + '">' + esc(g.n) + "</option>"; }).join("") + "</select></label></div>" +
'<div class="ex-panel gm-panel" data-panel aria-live="polite"></div></div><div class="ex-trip" data-list></div>';
var panel = root.querySelector("[data-panel]"), list = root.querySelector("[data-list]"), pick = root.querySelector("select");
function shown(g) { return !kind || g.t.indexOf(kind) > -1; }
function draw() {
root.querySelectorAll("[data-kind]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-kind") === kind ? "true" : "false"); });
root.querySelectorAll(".gm-pin").forEach(function (el) {
var id = el.getAttribute("data-id");
el.setAttribute("class", "gm-pin" + (id === sel ? " on" : "") + (saved.indexOf(id) > -1 ? " in" : "") + (shown(by(id)) ? "" : " off"));
});
pick.value = sel;
var g = by(sel), has = saved.indexOf(sel) > -1;
panel.innerHTML = "<h2>" + esc(g.n) + "</h2><p>" + esc(g.w) + '</p><p class="bk-warn"><b>Good to know:</b> ' + esc(g.c) + "</p><dl><div><dt>Easiest from</dt><dd>" + esc(g.near) + "</dd></div></dl>" +
(g.l ? '<p><a href="' + g.l[0] + '" target="_blank" rel="noopener">' + g.l[1] + "</a></p>" : "") +
'<button type="button" class="btn" data-save>' + (has ? "Take off my list" : "Add to my list") + "</button>";
if (!saved.length) { list.innerHTML = '<p class="ex-empty">Add the places you like the sound of, and they\'ll build into your own list here.</p>'; return; }
var names = saved.map(function (id) { return by(id).n; });
var note = "Places I like from the hidden gems map: " + names.join(", ") + ". Which of these fit my trip?";
list.innerHTML = "<h2>" + (fromLink ? "This list" : "My list") + "</h2><ol>" + saved.map(function (id) { return "<li><b>" + esc(by(id).n) + '</b><button type="button" class="x" data-drop="' + id + '">Remove</button></li>'; }).join("") + "</ol>" +
'<div class="ex-sum"><p>' + (saved.length > 4 ? "Lovely list, and probably too many for one trip. Pick your favourites, or ask me which ones fit." : "Want to know how these fit around the rest of your trip?") + '</p><div class="btn-row"><a class="btn" href="plan.html?plan=trip&note=' + encodeURIComponent(note) + '#form">Ask me, free</a><button type="button" class="gm-share" data-share>Copy a link to this list</button></div></div><p class="ex-empty" role="status" data-said></p>';
}
root.addEventListener("click", function (ev) {
var t = ev.target, el;
if ((el = t.closest("[data-kind]"))) { kind = el.getAttribute("data-kind"); if (!shown(by(sel))) sel = G.filter(shown)[0].id; draw(); return; }
if ((el = t.closest(".gm-pin"))) { sel = el.getAttribute("data-id"); draw(); return; }
if (t.closest("[data-save]")) { var i = saved.indexOf(sel); if (i > -1) saved.splice(i, 1); else saved.push(sel); keep(); draw(); return; }
if ((el = t.closest("[data-drop]"))) { saved.splice(saved.indexOf(el.getAttribute("data-drop")), 1); keep(); draw(); return; }
if (t.closest("[data-share]")) {
var url = "https://www.wanderlatam.com/gems.html?g=" + saved.join("."), said = list.querySelector("[data-said]");
var no = function () { said.textContent = "Copy this: " + url; };
if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { said.textContent = "Copied. Send it to whoever you're going with."; }, no); else no();
}
});
pick.addEventListener("change", function () { sel = pick.value; kind = ""; draw(); });
draw();
})();
