(function () {
"use strict";
/* LAUNCH SETTINGS
   CONTACT_EMAIL: shown in the footer once it is filled in.
   PAYMENTS_ON: true shows the pay buttons after someone sends the form.
   Set to false and people get their payment link by email instead. */
var CONTACT_EMAIL = "";
var PAYMENTS_ON = true;
var PAY_BASE = "https://wanderlatam.wixsite.com/wander-latam-3/_paylink/";
var PAY = {
deposit: "Iu3ch7VzVAVa",
full: {
"Trip plan, up to 7 nights": "O5gNHlzNuGiT",
"Trip plan, 8 to 14 nights": "aVek8KI7FDAl",
"Trip plan, 15 nights or more": "5cpjfT-rY33r",
"Birding plan, up to 7 nights": "Fl9c2SyOOvEh",
"Birding plan, 8 to 14 nights": "HROyarv1UoKL",
"Birding plan, 15 nights or more": "pXgNvvGJHpiM"
}
};
/* Checkouts that open in the visitor's own currency. PAY above is the backup if one can't open. */
var CHECKOUT = {
deposit: "58d6ea34-28c0-4ee2-90f5-be316a637797",
full: {
"Trip plan, up to 7 nights": "a8e64996-925d-471b-9178-54a16b6b4599",
"Trip plan, 8 to 14 nights": "fd9d1c30-6df0-4fe7-a149-491a33d0cedc",
"Trip plan, 15 nights or more": "ecd84957-1079-4dad-826f-6379b30a30a8",
"Birding plan, up to 7 nights": "8e2894a0-6056-4ce7-aabe-5dd0a244634d",
"Birding plan, 8 to 14 nights": "3874c7ff-9651-4106-b357-7f712f28b2e5",
"Birding plan, 15 nights or more": "655cfc25-540b-4e32-8d84-ba0075b32c74"
}
};
var WIX_SITE = "db8e09d8-49f3-4cdd-a4c4-9b4aa79842f4";
var CLIENT_ID = "e5f2f25a-19f1-4bb8-9c32-933839f622ee";
function wixToken() {
return fetch("https://www.wixapis.com/oauth2/token", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ clientId: CLIENT_ID, grantType: "anonymous" })
})
.then(function (r) { if (!r.ok) throw new Error("token"); return r.json(); })
.then(function (t) { return t.access_token; });
}
var page = (window.location.pathname.split("/").pop() || "index.html");
var footEl = document.getElementById("site-foot");
var ctaHref = (footEl && footEl.getAttribute("data-cta")) || "plan.html#form";
var ctaLabel = (footEl && footEl.getAttribute("data-cta-label")) || "Start my trip plan";
var links = [
["plan.html", "Trip plans"],
["birding.html", "Birding trips"],
["explore.html", "Map"],
["check.html", "Route checker"],
["gems.html", "Hidden gems"],
["guides.html", "Guides"],
["about.html", "About"]
];
var navItems = links.map(function (l) {
var cur = l[0] === page ? ' aria-current="page"' : "";
return '<li><a href="' + l[0] + '"' + cur + ">" + l[1] + "</a></li>";
}).join("") + '<li><a class="nav-cta" href="' + ctaHref + '">' + ctaLabel + "</a></li>";
var headSlot = document.getElementById("site-head");
if (headSlot) {
headSlot.outerHTML =
'<a class="visually-hidden" href="#main">Skip to content</a>' +
'<header class="site-head"><div class="wrap head-row">' +
'<a class="brand" href="index.html"><svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true">' +
'<circle cx="21" cy="11" r="6" fill="#f5b800"/><path d="M2 28 L13 9 L19 19 L22 15 L30 28 Z" fill="#123d2e"/></svg>' +
"<span>Wander Latam<small>Costa Rica trip planning</small></span></a>" +
'<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>' +
'<nav class="site-nav" id="site-nav" aria-label="Main"><ul>' + navItems + "</ul></nav>" +
"</div></header>";
}
var footSlot = document.getElementById("site-foot");
if (footSlot) {
var noSticky = footSlot.hasAttribute("data-no-sticky");
if (noSticky) document.body.classList.add("no-sticky");
footSlot.outerHTML =
'<footer class="site-foot"><div class="wrap"><div class="foot-grid">' +
"<div><h2>Wander Latam</h2><p>Trip plans and guides for people who only get one shot at this trip. " +
'Questions? Send them through the <a href="plan.html#form">trip form</a> and I\'ll reply within 48 hours.' + (CONTACT_EMAIL ? ' Or email <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + "</a>." : "") + "</p></div>" +
'<div><h2>Plan</h2><ul><li><a href="plan.html">Trip plans</a></li><li><a href="birding.html">Birding trips</a></li>' +
'<li><a href="explore.html">Map and best months</a></li><li><a href="sample-plan.html">Sample plan</a></li><li><a href="route.html">Free 10-day route</a></li><li><a href="check.html">Route checker</a></li><li><a href="book.html">Booking list</a></li><li><a href="gems.html">Hidden gems map</a></li><li><a href="kit.html">The trip kit</a></li><li><a href="guides.html">Guides</a></li></ul></div>' +
'<div><h2>The small print</h2><ul><li><a href="how-i-choose.html">How I choose</a></li><li><a href="refunds.html">Refund policy</a></li><li><a href="terms.html">Terms</a></li>' +
'<li><a href="privacy.html">Privacy</a></li><li><a href="faq.html">FAQ</a></li><li><a href="photos.html">Photo credits</a></li></ul></div></div>' +
'<p class="small">I plan and recommend. You book everything yourself, direct with the hotels and tour companies. ' +
"Prices and opening times change, so always check before you book.</p>" +
'<p class="small foot-currency"><label class="currency-pick">Show prices in <select data-currency aria-label="Currency"></select></label> ' +
'<a href="https://www.exchangerate-api.com" rel="noopener">Rates by Exchange Rate API</a></p></div></footer>' +
(noSticky ? "" : '<a class="btn sticky-cta" href="' + ctaHref + '">' + ctaLabel + "</a>");
}
var toggle = document.querySelector(".nav-toggle");
var nav = document.querySelector(".site-nav");
if (toggle && nav) {
toggle.addEventListener("click", function () {
var open = nav.classList.toggle("open");
toggle.setAttribute("aria-expanded", open ? "true" : "false");
toggle.textContent = open ? "Close" : "Menu";
});
}
var sticky = document.querySelector(".sticky-cta");
if (sticky) {
var onScroll = function () {
var f = document.getElementById("form"), r = f && f.getBoundingClientRect();
var atForm = r && r.top < window.innerHeight && r.bottom > 0;
sticky.classList.toggle("show", window.scrollY > 520 && !atForm);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
}
/* CURRENCY
   Picked from the visitor's time zone (where they are), then their browser's region.
   No location lookup or permission is needed. A choice they make themselves always wins. */
var FALLBACK_RATES = { GBP: 1, USD: 1.33, CAD: 1.84, EUR: 1.16, AUD: 2.03 };
var CURRENCIES = {
USD: ["$", "US dollars"], CAD: ["C$", "Canadian dollars"], GBP: ["£", "British pounds"], EUR: ["€", "Euros"],
AUD: ["A$", "Australian dollars"], NZD: ["NZ$", "New Zealand dollars"], CHF: ["CHF ", "Swiss francs"],
SEK: ["SEK ", "Swedish kronor"], NOK: ["NOK ", "Norwegian kroner"], DKK: ["DKK ", "Danish kroner"],
ISK: ["ISK ", "Icelandic kronur"], PLN: ["PLN ", "Polish zloty"], CZK: ["CZK ", "Czech koruna"],
HUF: ["HUF ", "Hungarian forint"], RON: ["RON ", "Romanian lei"], ILS: ["\u20aa", "Israeli shekels"],
ZAR: ["R", "South African rand"], AED: ["AED ", "UAE dirhams"], INR: ["\u20b9", "Indian rupees"],
SGD: ["S$", "Singapore dollars"], HKD: ["HK$", "Hong Kong dollars"], JPY: ["\u00a5", "Japanese yen"],
KRW: ["\u20a9", "South Korean won"], MXN: ["MX$", "Mexican pesos"], BRL: ["R$", "Brazilian reais"],
COP: ["COP ", "Colombian pesos"], CLP: ["CLP ", "Chilean pesos"], PEN: ["S/ ", "Peruvian soles"]
};
var SUPPORTED = Object.keys(CURRENCIES);
/* What Wix can charge a card in. Anyone else sees a guide price and pays in US dollars. */
var CHARGE = ["USD", "CAD", "GBP", "EUR", "AUD", "NZD", "CHF", "SEK", "NOK", "DKK", "ISK", "PLN", "CZK", "HUF", "RON", "ILS", "ZAR", "AED", "SGD", "HKD", "JPY", "MXN"];
function paysLocal(base) { return (base || "USD") === "USD" && CHARGE.indexOf(current) > -1; }
var ZONES = [
["CAD", /^Canada\/|^America\/(St_Johns|Halifax|Glace_Bay|Moncton|Goose_Bay|Blanc-Sablon|Toronto|Montreal|Nipigon|Thunder_Bay|Iqaluit|Pangnirtung|Atikokan|Winnipeg|Rainy_River|Resolute|Rankin_Inlet|Regina|Swift_Current|Edmonton|Cambridge_Bay|Yellowknife|Inuvik|Vancouver|Creston|Dawson_Creek|Fort_Nelson|Whitehorse|Dawson)$/],
["AUD", /^Australia\//],
["NZD", /^Pacific\/(Auckland|Chatham)$/],
["GBP", /^Europe\/(London|Belfast|Jersey|Guernsey|Isle_of_Man)$/],
["CHF", /^Europe\/(Zurich|Vaduz)$/],
["SEK", /^Europe\/Stockholm$/],
["NOK", /^Europe\/Oslo$/],
["DKK", /^(Europe\/Copenhagen|Atlantic\/Faroe)$/],
["ISK", /^Atlantic\/Reykjavik$/],
["PLN", /^Europe\/Warsaw$/],
["CZK", /^Europe\/Prague$/],
["HUF", /^Europe\/Budapest$/],
["RON", /^Europe\/Bucharest$/],
["EUR", /^Europe\/|^Atlantic\/(Canary|Madeira|Azores)$|^Africa\/Ceuta$|^Asia\/(Nicosia|Famagusta)$/],
["ILS", /^Asia\/(Jerusalem|Tel_Aviv)$/],
["ZAR", /^Africa\/Johannesburg$/],
["AED", /^Asia\/Dubai$/],
["INR", /^Asia\/(Kolkata|Calcutta)$/],
["SGD", /^Asia\/Singapore$/],
["HKD", /^Asia\/Hong_Kong$/],
["JPY", /^Asia\/Tokyo$/],
["KRW", /^Asia\/Seoul$/],
["MXN", /^America\/(Mexico_City|Cancun|Merida|Monterrey|Matamoros|Chihuahua|Ciudad_Juarez|Ojinaga|Mazatlan|Bahia_Banderas|Hermosillo|Tijuana)$/],
["BRL", /^America\/(Noronha|Belem|Fortaleza|Recife|Araguaina|Maceio|Bahia|Sao_Paulo|Campo_Grande|Cuiaba|Santarem|Porto_Velho|Boa_Vista|Manaus|Eirunepe|Rio_Branco)$/],
["COP", /^America\/Bogota$/],
["CLP", /^America\/(Santiago|Coyhaique|Punta_Arenas)$|^Pacific\/Easter$/],
["PEN", /^America\/Lima$/]
];
var REGIONS = { US: "USD", CA: "CAD", GB: "GBP", AU: "AUD", NZ: "NZD", IE: "EUR", DE: "EUR", FR: "EUR", ES: "EUR", IT: "EUR", NL: "EUR" };
var RATE_KEY = "wl-rates";
var rates = FALLBACK_RATES;
function readStore(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
function writeStore(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
function useRates(all) {
if (!all || !(all.USD > 0) || all.GBP !== 1) return false;
rates = {};
SUPPORTED.forEach(function (c) { if (all[c] > 0) rates[c] = all[c]; });
return true;
}
var ratesFresh = false;
try {
var kept = JSON.parse(readStore(RATE_KEY) || "null");
if (kept && Date.now() - kept.t < 7 * 864e5 && useRates(kept.r)) ratesFresh = Date.now() - kept.t < 432e5;
} catch (e) { /* bad copy, fetch again */ }
function guessCurrency() {
var saved = readStore("nwd-currency");
if (saved && CURRENCIES[saved]) return saved;
var tz = "";
try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { tz = ""; }
for (var z = 0; z < ZONES.length; z++) if (ZONES[z][1].test(tz)) return ZONES[z][0];
if (!tz || /^(Etc\/|UTC|GMT)/.test(tz)) {
var region = (navigator.language || "").toUpperCase().split("-").pop();
return REGIONS[region] || "USD";
}
return "USD";
}
var wanted = guessCurrency();
/* Until live rates arrive, a currency without a stored rate shows US dollars. */
var current = rates[wanted] ? wanted : "USD";
function money(value, code, pence) {
return CURRENCIES[code][0] + value.toLocaleString("en-US", { minimumFractionDigits: pence ? 2 : 0, maximumFractionDigits: pence ? 2 : 0 });
}
function format(amount, base) {
base = base || "USD";
if (current === base) return money(amount, base, amount % 1 !== 0);
var value = amount / rates[base] * rates[current];
var step = value >= 100000 ? 1000 : value >= 10000 ? 100 : value >= 1000 ? 10 : 1;
return (paysLocal(base) ? "" : "about ") + money(Math.round(value / step) * step, current, false);
}
var afterPrices = [];
function renderPrices() {
[["data-gbp", "GBP"], ["data-usd", "USD"]].forEach(function (pair) {
var els = document.querySelectorAll("[" + pair[0] + "]");
for (var i = 0; i < els.length; i++) {
var amount = parseFloat(els[i].getAttribute(pair[0]));
els[i].textContent = format(amount, pair[1]);
if (current !== pair[1] && !paysLocal(pair[1]) && (els[i].classList.contains("amt") || els[i].classList.contains("price-big"))) {
var real = document.createElement("small");
real.className = "real-price";
real.textContent = "You pay " + (pair[1] === "USD" ? "US" : "") + money(amount, pair[1], amount % 1 !== 0);
els[i].appendChild(real);
}
}
});
var rows = document.querySelectorAll("a[data-pick]");
for (var r = 0; r < rows.length; r++) {
var cell = rows[r].closest("tr") && rows[r].closest("tr").querySelector("[data-usd]");
if (cell) rows[r].setAttribute("aria-label", "Choose this plan, " + format(parseFloat(cell.getAttribute("data-usd")), "USD"));
}
var notes = document.querySelectorAll("[data-currency-note]");
for (var j = 0; j < notes.length; j++) {
var noteBase = notes[j].getAttribute("data-currency-note") || "GBP";
notes[j].hidden = current === noteBase;
notes[j].textContent = paysLocal(noteBase) ?
"You see and pay in " + CURRENCIES[current][1] + ". The exact amount is set at checkout by that day's exchange rate." :
"Shown in your currency as a guide. You pay in " + CURRENCIES[noteBase][1] + " and your bank converts it.";
}
var picks = document.querySelectorAll("select[data-currency]");
for (var k = 0; k < picks.length; k++) picks[k].value = current;
for (var h = 0; h < afterPrices.length; h++) afterPrices[h]();
}
window.NWD = { format: function (a, b) { return format(a, b); }, refresh: function () { renderPrices(); } };
var pickers = document.querySelectorAll("select[data-currency]");
function fillPickers() {
var html = SUPPORTED.filter(function (c) { return rates[c]; }).map(function (c) {
return '<option value="' + c + '">' + CURRENCIES[c][1] + " (" + c + ")</option>";
}).join("");
for (var p = 0; p < pickers.length; p++) pickers[p].innerHTML = html;
}
for (var p = 0; p < pickers.length; p++) {
pickers[p].addEventListener("change", function (ev) {
wanted = current = ev.target.value;
writeStore("nwd-currency", current);
renderPrices();
});
}
fillPickers();
renderPrices();
if (!ratesFresh && window.fetch) {
fetch("https://open.er-api.com/v6/latest/GBP")
.then(function (r) { return r.ok ? r.json() : null; })
.then(function (d) {
if (d && useRates(d.rates)) {
writeStore(RATE_KEY, JSON.stringify({ t: Date.now(), r: rates }));
current = rates[wanted] ? wanted : "USD";
fillPickers();
renderPrices();
}
})
.catch(function () { /* keep the rates we have */ });
}
/* Open the checkout in the visitor's currency. If anything fails, the link itself still works, in US dollars. */
document.addEventListener("click", function (ev) {
var a = ev.target.closest && ev.target.closest("a[data-checkout]");
if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey || !window.fetch) return;
ev.preventDefault();
if (a.getAttribute("aria-busy")) return;
var words = a.textContent;
a.setAttribute("aria-busy", "true");
a.textContent = "Opening secure checkout...";
var done = false;
function go(url) {
if (done) return;
done = true;
window.setTimeout(function () { a.textContent = words; a.removeAttribute("aria-busy"); }, 4000);
window.location.href = url;
}
window.setTimeout(function () { go(a.href); }, 9000);
wixToken()
.then(function (tok) {
return fetch("https://www.wixapis.com/ecom/v1/checkout-templates/" + a.getAttribute("data-checkout") + "/create-checkout-from-template", {
method: "POST",
headers: { "Content-Type": "application/json", "Authorization": tok },
body: JSON.stringify({ siteId: WIX_SITE })
});
})
.then(function (r) { if (!r.ok) throw new Error("checkout"); return r.json(); })
.then(function (d) {
var u = new URL(d.checkoutUrl);
u.searchParams.set("currency", paysLocal("USD") ? current : "USD");
go(u.toString());
})
.catch(function () { go(a.href); });
});
var form = document.getElementById("trip-form");
if (!form) return;
var FORM_ID = "02221390-7fd2-4bb5-8b16-dd3e8300cdb8";
var steps = form.querySelectorAll(".form-step");
var bars = form.querySelectorAll(".progress span");
var errorBox = form.querySelector(".form-error");
var stepIndex = 0;
var params = new URLSearchParams(window.location.search);
var preset = params.get("plan");
if (preset) {
var map = {
trip: "A full trip plan, built around us",
check: "A check of the plan I already have",
birding: "A birding trip plan, built around the birds I want"
};
var want = map[preset];
if (want) {
var radios = form.querySelectorAll('input[name="plan_type_c1a7"]');
for (var r = 0; r < radios.length; r++) if (radios[r].value === want) radios[r].checked = true;
}
}
var lenMap = { "7": "Up to 7 nights", "14": "8 to 14 nights", "15": "15 nights or more", "unsure": "Not sure yet" };
var lenWant = lenMap[params.get("len")];
if (lenWant) form.querySelector('[name="trip_length_9b3f"]').value = lenWant;
var noteWant = params.get("note");
if (noteWant) form.querySelector('[name="perfect_trip_b2d4"]').value = noteWant.slice(0, 900) + "\n\n";
var whenWant = params.get("when");
if (whenWant) form.querySelector('[name="travel_dates_d4e2"]').value = whenWant.slice(0, 40);
if (noteWant) {
var got = document.createElement("p");
got.className = "got-route";
got.textContent = "I've got your route. It's saved in the form, so there's no need to type it again.";
form.insertBefore(got, form.firstChild);
}
/* Keep answers if someone wanders off and comes back in the same tab. Name and email are never kept. */
var DRAFT = "nwd-draft-" + page;
var KEEP = ["plan_type_c1a7", "travel_dates_d4e2", "trip_length_9b3f", "travellers_5a81", "budget_pp_2c6d", "pace_7e90", "perfect_trip_b2d4"];
try {
var saved = JSON.parse(window.sessionStorage.getItem(DRAFT) || "{}");
KEEP.forEach(function (n) {
if (!saved[n]) return;
var els = form.querySelectorAll('[name="' + n + '"]');
if (els[0].type === "radio") {
if (preset && n === "plan_type_c1a7") return;
for (var i = 0; i < els.length; i++) els[i].checked = els[i].value === saved[n];
} else if (!els[0].value) els[0].value = saved[n];
});
} catch (e) { /* private mode */ }
function saveDraft() {
var d = {};
KEEP.forEach(function (n) { d[n] = value(n); });
try { window.sessionStorage.setItem(DRAFT, JSON.stringify(d)); } catch (e) { /* private mode */ }
}
form.addEventListener("input", saveDraft);
form.addEventListener("change", saveDraft);
/* Tap to answer */
var bird = page === "birding.html";
var CHIPS = {
travel_dates_d4e2: ["Not booked yet"].concat(nextMonths()),
travellers_5a81: bird ? ["Just me", "2 of us, both birders", "2 of us, one birder", "A small group"] : ["Just me", "2 adults", "Family with kids", "A group of friends"],
perfect_trip_b2d4: bird ? ["Resplendent Quetzal", "Hummingbirds", "Toucans", "Macaws", "Three-wattled Bellbird", "Photography", "A non-birding partner", "Easy walking only"] : ["Wildlife", "Beaches", "Volcano and hot springs", "Waterfalls", "Good food", "A bit of adventure", "Short drives", "Not driving ourselves", "Honeymoon", "Kid-friendly"]
};
function nextMonths() {
var out = [], d = new Date();
d.setDate(1);
for (var i = 0; i < 6; i++) {
d.setMonth(d.getMonth() + 1);
out.push(d.toLocaleDateString("en-GB", { month: "long", year: "numeric" }));
}
return out;
}
Object.keys(CHIPS).forEach(function (n) {
var el = form.querySelector('[name="' + n + '"]');
var multi = el.tagName === "TEXTAREA";
var box = document.createElement("div");
box.className = "chips";
box.setAttribute("role", "group");
box.setAttribute("aria-label", multi ? "Tap any that fit" : "Tap to answer");
CHIPS[n].forEach(function (t) {
var b = document.createElement("button");
b.type = "button";
b.textContent = t;
box.appendChild(b);
});
function parts() { return el.value.split(/[,\n]+/).map(function (x) { return x.trim(); }).filter(Boolean); }
function mark() {
var on = multi ? parts() : [el.value.trim()];
box.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", on.indexOf(b.textContent) > -1 ? "true" : "false"); });
}
box.addEventListener("click", function (ev) {
var b = ev.target.closest("button");
if (!b) return;
var t = b.textContent;
if (!multi) el.value = el.value.trim() === t ? "" : t;
else if (b.getAttribute("aria-pressed") === "true") {
el.value = el.value.split("\n").map(function (l) {
return l.split(",").map(function (x) { return x.trim() === t ? null : x; }).filter(function (x) { return x !== null; }).join(",").trim();
}).join("\n");
} else el.value = el.value + (!el.value || /\n$/.test(el.value) ? "" : ", ") + t;
mark();
saveDraft();
});
el.addEventListener("input", mark);
el.parentNode.insertBefore(box, el);
mark();
});
/* Price rows fill in the form */
document.addEventListener("click", function (ev) {
var a = ev.target.closest("[data-pick]");
if (!a) return;
var want = a.getAttribute("data-pick"), len = lenMap[a.getAttribute("data-len")];
form.querySelectorAll('input[name="plan_type_c1a7"]').forEach(function (r) {
r.checked = want === "check" ? r.value.indexOf("check") > -1 : want === "birding" ? r.value.indexOf("birding") > -1 : r.value.indexOf("full trip") > -1;
});
if (len) form.querySelector('[name="trip_length_9b3f"]').value = len;
showStep(0);
renderQuote();
saveDraft();
});
function showStep(i) {
for (var s = 0; s < steps.length; s++) steps[s].hidden = s !== i;
for (var b = 0; b < bars.length; b++) bars[b].className = b <= i ? "done" : "";
errorBox.textContent = "";
stepIndex = i;
}
function stepValid(i) {
var fields = steps[i].querySelectorAll("[required]");
var seen = {};
for (var f = 0; f < fields.length; f++) {
var el = fields[f];
if (el.type === "radio") {
if (seen[el.name]) continue;
seen[el.name] = true;
if (!form.querySelector('input[name="' + el.name + '"]:checked')) {
errorBox.textContent = "Please choose an option for: " + el.getAttribute("data-label");
return false;
}
} else if (!el.value.trim()) {
errorBox.textContent = "Please fill in: " + el.getAttribute("data-label");
el.focus();
return false;
} else if (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())) {
errorBox.textContent = "That email address doesn't look right. Please check it.";
el.focus();
return false;
}
}
return true;
}
form.addEventListener("click", function (ev) {
var t = ev.target;
if (t.matches("[data-next]")) {
ev.preventDefault();
if (stepValid(stepIndex)) {
showStep(stepIndex + 1);
form.scrollIntoView({ behavior: "smooth", block: "start" });
}
}
if (t.matches("[data-back]")) {
ev.preventDefault();
showStep(stepIndex - 1);
}
});
function value(name) {
var el = form.querySelector('[name="' + name + '"]');
if (!el) return "";
if (el.type === "radio") {
var c = form.querySelector('[name="' + name + '"]:checked');
return c ? c.value : "";
}
if (el.type === "checkbox") return el.checked;
return el.value.trim();
}
var DEPOSIT = 49;
var BANDS = { "Up to 7 nights": 169, "8 to 14 nights": 209, "15 nights or more": 259 };
function both(usd) {
if (paysLocal("USD")) return format(usd, "USD");
return "$" + usd + " (" + format(usd, "USD") + ")";
}
function getQuote() {
var type = value("plan_type_c1a7");
var len = value("trip_length_9b3f");
if (!type) return null;
if (type.indexOf("check") > -1) return { label: "Itinerary check", total: 59, check: true };
var bird = type.indexOf("birding") > -1;
var base = BANDS[len];
var label = bird ? "Birding plan" : "Trip plan";
if (!base) return { label: label, total: null, from: 169 + (bird ? 60 : 0) };
return { label: label + ", " + len.toLowerCase(), total: base + (bird ? 60 : 0) };
}
function quoteHtml(q) {
if (!q) return "";
if (q.total === null) {
return '<p class="q-small">' + q.label + "</p>" +
'<p class="q-price">From ' + both(q.from) + "</p>" +
'<p class="q-small">The exact price depends on how many nights. I\'ll confirm it when I reply.</p>';
}
if (q.check) {
return '<p class="q-small">Your price</p><p class="q-price">' + both(q.total) + "</p>" +
'<p class="q-small">Itinerary check, paid upfront once I\'ve confirmed I can help.</p>';
}
var full = Math.round(q.total * 0.9);
return '<p class="q-small">Your price: ' + q.label + "</p>" +
'<p class="q-price">' + both(q.total) + "</p>" +
'<p class="q-small">A ' + both(DEPOSIT) + " deposit locks it in, and the rest is due when you're happy with the draft. " +
"Or pay in full and it's " + both(full) + ".</p>";
}
function renderQuote() {
var html = quoteHtml(getQuote());
var boxes = form.querySelectorAll("[data-quote]");
for (var qb = 0; qb < boxes.length; qb++) {
boxes[qb].innerHTML = html;
boxes[qb].hidden = !html;
}
}
form.addEventListener("change", renderQuote);
afterPrices.push(renderQuote);
function renderBudgets() {
var unitName = document.querySelector("[data-currency-name]");
if (unitName) unitName.textContent = CURRENCIES[current][1];
var opts = form.querySelectorAll('[name="budget_pp_2c6d"] option');
for (var o = 0; o < opts.length; o++) {
var v = opts[o].getAttribute("value");
if (!v || v.indexOf("$") < 0) continue;
var words = v.replace(/\$[\d,]+/g, function (m) {
if (current === "USD") return m;
var v2 = parseInt(m.replace(/\D/g, ""), 10) / rates.USD * rates[current], unit = Math.pow(10, Math.floor(Math.log(v2) / Math.LN10) - 1);
return money(Math.round(v2 / unit) * unit, current, false);
});
opts[o].textContent = words;
}
}
afterPrices.push(renderBudgets);
renderBudgets();
form.addEventListener("submit", function (ev) {
ev.preventDefault();
if (!stepValid(stepIndex)) return;
var button = form.querySelector('button[type="submit"]');
button.disabled = true;
button.textContent = "Sending...";
var answers = {
plan_type_c1a7: value("plan_type_c1a7"),
travel_dates_d4e2: value("travel_dates_d4e2"),
trip_length_9b3f: value("trip_length_9b3f"),
travellers_5a81: value("travellers_5a81"),
pace_7e90: value("pace_7e90"),
perfect_trip_b2d4: value("perfect_trip_b2d4"),
first_name_4f1c: value("first_name_4f1c"),
email_8d27: value("email_8d27"),
subscribe_e63a: value("subscribe_e63a") === true
};
var budget = value("budget_pp_2c6d");
if (budget) answers.budget_pp_2c6d = budget;
wixToken()
.then(function (tok) {
return fetch("https://www.wixapis.com/form-submission-service/v4/submissions", {
method: "POST",
headers: { "Content-Type": "application/json", "Authorization": tok },
body: JSON.stringify({ submission: { formId: FORM_ID, submissions: answers } })
});
})
.then(function (r) { if (!r.ok) throw new Error("submit"); return r.json(); })
.then(function () {
try { window.sessionStorage.removeItem(DRAFT); } catch (e) { /* private mode */ }
var name = answers.first_name_4f1c ? ", " + answers.first_name_4f1c : "";
var q = getQuote();
var next = q && q.check ?
"<p>I'll read through your plan properly and email you within 48 hours to confirm I can help, with a secure link to pay.</p>" :
"<p>I'll read through your trip properly and email you within 48 hours with my first thoughts and a secure link to pay your deposit. That locks in your plan and I start on your draft.</p>";
var canPay = PAYMENTS_ON && q && !q.check;
if (canPay) next = "<p>Pay your deposit now and your slot's reserved. Rather wait? I'll email you within 48 hours with my first thoughts and a link to pay.</p>";
var fullCode = canPay && q.total !== null ? PAY.full[q.label] : "";
var depositText = paysLocal("USD") ? format(DEPOSIT, "USD") : "$" + DEPOSIT;
var fullText = q && q.total !== null ? (paysLocal("USD") ? format(Math.round(q.total * 0.9), "USD") : "$" + Math.round(q.total * 0.9)) : "";
var pay = canPay ?
'<div class="btn-row"><a class="btn" data-checkout="' + CHECKOUT.deposit + '" href="' + PAY_BASE + PAY.deposit + '">Pay my ' + depositText + " deposit</a>" +
(fullCode ? '<a class="quiet-link" data-checkout="' + CHECKOUT.full[q.label] + '" href="' + PAY_BASE + fullCode + '">Or pay in full, ' + fullText + "</a>" : "") + "</div>" +
(current === "USD" ? "" : '<p class="q-small">' + (paysLocal("USD") ?
"You pay in " + CURRENCIES[current][1] + ". The exact amount is set at checkout by today's rate." :
"Checkout is in US dollars, and your bank converts it.") + "</p>") : "";
form.innerHTML =
'<div class="form-done" role="status">' +
"<h3>Got it" + name.replace(/[<>&"]/g, "") + ". Thank you.</h3>" +
next +
(q ? '<div class="quote">' + quoteHtml(q) + "</div>" : "") +
pay +
"<p style=\"margin-top:1rem\">Keep an eye on your inbox, and your spam folder just in case.</p>" +
"</div>";
})
.catch(function () {
button.disabled = false;
button.textContent = "Get my free first thoughts";
errorBox.textContent = "Your details didn't send. Please press Send again in a moment. Nothing you typed has been lost.";
});
});
showStep(0);
renderQuote();
if (window.location.hash === "#form") window.addEventListener("load", function () {
if (stepIndex === 0) document.getElementById("form").scrollIntoView({ behavior: "instant" });
});
})();
