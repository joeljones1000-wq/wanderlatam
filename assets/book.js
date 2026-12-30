(function () {
"use strict";
var root = document.getElementById("book-tool");
if (!root) return;
var SINAC = ["https://serviciosenlinea.sinac.go.cr", "Official park ticket site (SINAC)"];
/* Facts checked 30 December 2026. need: 1 = online only, 2 = check first, 3 = pay when you get there. closed: 0 = Sunday. */
var P = [
{ id: "ma", name: "Manuel Antonio National Park", need: 1, closed: [2], link: SINAC, text: "Tickets are online only, with a daily cap. Up to 6 in one purchase, and one purchase a day per account, so buy for your whole group together.", extra: "The Punta Catedral trail was closed when I last checked." },
{ id: "mv", name: "Monteverde Cloud Forest Preserve", need: 1, link: ["https://cloudforestmonteverde.com/", "Official Monteverde Preserve site"], text: "Tickets are online only, each with a set time. By day you check in at the Visitor Center, about a mile below the entrance, and take the free shuttle up." },
{ id: "po", name: "Po\u00e1s Volcano", need: 1, link: SINAC, text: "Online only, with a timed entry. Go for the earliest slot, because clouds often cover the crater later on.", extra: "Numbers were cut in August 2026 because of volcanic activity. You get about 20 minutes at the viewpoint and have to wear a helmet." },
{ id: "ir", name: "Iraz\u00fa Volcano", need: 1, link: SINAC, text: "Online only, bought before you go. The crater and the Prusia forest are separate tickets, so pick the right one." },
{ id: "co", name: "Corcovado", need: 1, text: "You can't go in without a certified guide, and there's a daily limit for each area. Book the guide or tour first and they'll sort the permits. For Sirena in high season, do it months ahead.", month: { 10: "The Sirena area normally closes for all of October. Ask your guide what's open." } },
{ id: "to", name: "Tortuguero", need: 1, link: SINAC, text: "Park entry is sold online. If a tour's taking you, ask whether they buy it for you.", month: { 7: "T", 8: "T", 9: "T", 10: "T" } },
{ id: "ch", name: "Cerro Chirrip\u00f3", need: 1, link: SINAC, text: "By advance booking only, and it fills up a long way ahead. Up to 4 tickets in one purchase. Get your permit before you book anything else around it." },
{ id: "lq", name: "Los Quetzales National Park", need: 1, link: SINAC, text: "Buy it before you set off. There are no tickets at the entrance and hardly any phone signal." },
{ id: "ca", name: "Carara", need: 1, link: SINAC, text: "Sold through the online system. It's usually much quieter than Manuel Antonio." },
{ id: "ri", name: "Rinc\u00f3n de la Vieja", need: 1, closed: [1], link: SINAC, text: "Sold online. This is for the main Las Pailas area. Santa Mar\u00eda is separate and keeps different days.", extra: "The trail to the active crater was closed when I last checked." },
{ id: "te", name: "R\u00edo Celeste (Tenorio Volcano)", need: 2, link: SINAC, text: "Check how it's being sold before you drive there. Most guides say online, but it wasn't in the official site's park list when I last looked. There's a daily limit, and last entry is 2pm." },
{ id: "ar", name: "Arenal Volcano National Park", need: 3, text: "Pay at the entrance, by card. The hanging bridges nearby are private and sell their own tickets." },
{ id: "cu", name: "Cahuita", need: 3, text: "Pay when you get there. The entrance in the village works on donations, so take some cash." },
{ id: "ba", name: "Marino Ballena (the Whale's Tail)", need: 3, text: "Pay at the entrance. Check the tide times, because the Whale's Tail only shows at low tide.", extra: "The Pi\u00f1uela entrance closed in November 2026 for about six months. The others are open." }
];
var HEAD = { 1: "Book before you go", 2: "Check first", 3: "Pay when you get there" };
var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
root.querySelector("[data-places]").innerHTML = P.map(function (p) {
return '<label class="bk-pick"><input type="checkbox" value="' + p.id + '"><span>' + esc(p.name) + "</span></label>";
}).join("");
var from = root.querySelector("#bk-from"), to = root.querySelector("#bk-to"), err = root.querySelector("[data-error]"), out = document.getElementById("book-result");
function parse(v) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
function day(d) { return DAYS[d.getDay()] + " " + d.getDate() + " " + MON[d.getMonth()]; }
from.addEventListener("change", function () { to.min = from.value; });
var plain = "";
function build(show) {
var ids = [].map.call(root.querySelectorAll("[data-places] input:checked"), function (i) { return i.value; });
var a = parse(from.value), b = parse(to.value);
err.textContent = "";
if (!ids.length) { err.textContent = "Tick at least one place."; return; }
if ((from.value || to.value) && !(a && b)) { err.textContent = "Add both dates, or leave both empty."; return; }
if (a && b && (b < a || b - a > 120 * 864e5)) { err.textContent = "Check your dates. The last day needs to be after the first, and within four months."; return; }
var trip = [];
if (a && b) for (var d = new Date(a); d <= b; d.setDate(d.getDate() + 1)) trip.push(new Date(d));
var months = {};
trip.forEach(function (d) { months[d.getMonth() + 1] = 1; });
var chosen = P.filter(function (p) { return ids.indexOf(p.id) > -1; });
var lines = [], html = "";
[1, 2, 3].forEach(function (n) {
var group = chosen.filter(function (p) { return p.need === n; });
if (!group.length) return;
html += "<h3>" + HEAD[n] + "</h3><ul class=\"bk-list\">";
lines.push(HEAD[n].toUpperCase());
group.forEach(function (p) {
var warn = [];
if (p.closed) {
var name = DAYS[p.closed[0]] + "s", hit = trip.filter(function (d) { return p.closed.indexOf(d.getDay()) > -1; });
warn.push(hit.length ? "Closed on " + name + ". On your trip that's " + hit.slice(0, 4).map(day).join(", ") + (hit.length > 4 ? " and more" : "") + "." : "Closed on " + name + ".");
}
if (p.month) Object.keys(p.month).some(function (m) {
if (trip.length && !months[m]) return false;
if (!trip.length) return false;
warn.push(p.month[m] === "T" ? "You'll be there in turtle season. You can only be on the beach at night with a licensed guide, so book that too." : p.month[m]);
return true;
});
if (p.extra) warn.push(p.extra);
html += "<li><b>" + esc(p.name) + "</b><p>" + esc(p.text) + "</p>" +
(warn.length ? '<p class="bk-warn">' + warn.map(esc).join(" ") + "</p>" : "") +
(p.link ? '<p><a href="' + p.link[0] + '" target="_blank" rel="noopener">' + p.link[1] + "</a></p>" : "") + "</li>";
lines.push("- " + p.name + ": " + p.text + (warn.length ? " " + warn.join(" ") : "") + (p.link ? " " + p.link[0] : ""));
});
html += "</ul>";
lines.push("");
});
if (chosen.some(function (p) { return p.link === SINAC; })) {
var tip = "For the park ticket site: make a free account first, and have everyone's full name, passport number, nationality and age ready. Tickets aren't refunded for bad weather and names can't be changed. Take the same passports to the gate. Fake ticket sites have been going round, so only use the address above.";
html += '<div class="callout"><h3>Before you buy park tickets</h3><p>' + tip + "</p></div>";
lines.push(tip, "");
}
lines.push("Made with the free booking list at https://www.wanderlatam.com/book.html. Checked 30 December 2026, so confirm on the official sites.");
plain = lines.join("\n");
out.innerHTML = '<div class="bk-out"><h2>Your booking list</h2>' + html +
'<div class="btn-row bk-tools"><button type="button" class="btn" data-copy>Copy my list</button><button type="button" class="chooser-back" data-print>Print or save as PDF</button></div>' +
'<p class="price-note" role="status" data-copied></p>' +
'<div class="callout"><h3>That\'s the tickets. What about the rest?</h3><p>If you\'re planning it yourself, <a href="kit.html">the trip kit</a> gives you four routes, drive times and how to choose hotels. Rather hand it over? <a href="plan.html?plan=trip#form">Get my first thoughts free</a>.</p></div>' +
'<p class="price-note">Checked 30 December 2026. Rules and closures change, so confirm on the official site before you pay.</p></div>';
out.hidden = false;
if (show) out.scrollIntoView({ behavior: "smooth", block: "start" });
}
root.querySelector("[data-build]").addEventListener("click", function () { build(true); });
root.addEventListener("change", function () { if (!out.hidden) build(false); });
out.addEventListener("click", function (ev) {
if (ev.target.closest("[data-print]")) return window.print();
if (!ev.target.closest("[data-copy]")) return;
var said = out.querySelector("[data-copied]");
function ok() { said.textContent = "Copied. Paste it into your notes or send it to whoever you're travelling with."; }
function no() { said.textContent = "Your browser wouldn't copy it. Use Print or save as PDF instead."; }
if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(plain).then(ok, no); else no();
});
})();
