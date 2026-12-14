import { PORTFOLIO, FILTERS } from "./portfolio-data.js";
import { isLive, getBlockedDates, submitInquiry } from "./firebase-config.js";

const $ = (s, r = document) => r.querySelector(s);
const MESSENGER = "https://m.me/YOUR_PAGE_NAME"; // replace with your Facebook page
const PKGS = [
  { name: "Signature Wedding Photo + SDE", price: 65000, type: "Wedding / Prenup", tag: "Most booked", items: ["10 hours photo + video coverage", "400+ edited photos", "Same-Day Edit, 3–5 min", "Cinematic highlight, 5–7 min", "Delivery in 30 days"] },
  { name: "Pageant & Festival Pro Coverage", price: 38000, type: "Pageant", tag: "", items: ["8 hours multi-angle coverage", "300+ edited photos", "Highlight reel, 3–4 min", "Backstage + stage coverage", "Delivery in 14 days"] },
  { name: "Custom & Other Events (Debuts, Birthdays, Corporate)", price: 28000, type: "Other (Debut, Birthday, Corporate, etc.)", tag: "", items: ["6 hours coverage", "200+ edited photos", "Highlight reel, 2–3 min", "Same-Day Edit add-on available", "Delivery in 14 days"] },
  { name: "Post-Production / Video Editing Only", price: 12000, type: "", tag: "Bring your footage", items: ["Up to 4 hours of raw footage", "Color grade + sound mix", "Highlight reel, up to 5 min", "2 rounds of revisions", "Delivery in 7 days"] }
];
const peso = n => "₱" + n.toLocaleString("en-PH");
const icons = () => window.lucide && lucide.createIcons();

// Nav drawer
const drawer = $("#drawer"), burger = $("#burger");
const setDrawer = o => { drawer.classList.toggle("open", o); document.body.classList.toggle("lock", o); burger.setAttribute("aria-expanded", o); };
burger.onclick = () => setDrawer(!drawer.classList.contains("open"));
drawer.addEventListener("click", e => e.target.closest("a") && setDrawer(false));
$("#yr").textContent = new Date().getFullYear();

// Portfolio
const filters = $("#filters"), grid = $("#grid");
filters.innerHTML = FILTERS.map((f, i) => `<button class="chip${i ? "" : " on"}" role="tab" data-f="${f.id}">${f.label}</button>`).join("");
function renderGrid(f) {
  grid.innerHTML = PORTFOLIO.filter(p => f === "all" || p.cat === f).map(p => `
    <button class="tile" data-id="${p.id}" aria-label="Open ${p.title}">
      <img src="${p.thumb}" alt="${p.title}, ${p.venue}" loading="lazy">
      <span class="bdg"><i data-lucide="${p.type === "video" ? "play" : "images"}"></i></span>
      <div class="ov"><h3>${p.title}</h3><p>${p.venue}</p><small>${p.deliverable}</small></div>
    </button>`).join("");
  icons();
}
filters.onclick = e => {
  const b = e.target.closest(".chip"); if (!b) return;
  filters.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === b));
  renderGrid(b.dataset.f);
};
grid.onclick = e => { const t = e.target.closest(".tile"); if (t) openLB(PORTFOLIO.find(p => p.id == t.dataset.id)); };
renderGrid("all");

// Lightbox
const lb = $("#lb"), stage = $("#stage");
let cur = null, idx = 0, lastFocus = null;
function drawStage() {
  if (cur.type === "video") {
    stage.innerHTML = `<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${cur.yt}?autoplay=1&rel=0&modestbranding=1" title="${cur.title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
  } else {
    stage.innerHTML = `<img src="${cur.images[idx]}" alt="${cur.title}, photo ${idx + 1}">
      <button class="nv p" aria-label="Previous photo"><i data-lucide="chevron-left"></i></button>
      <button class="nv n" aria-label="Next photo"><i data-lucide="chevron-right"></i></button>
      <span class="cnt">${idx + 1} / ${cur.images.length}</span>`;
    icons();
  }
}
const step = d => { if (cur?.type === "gallery") { idx = (idx + d + cur.images.length) % cur.images.length; drawStage(); } };
function openLB(item) {
  cur = item; idx = 0; lastFocus = document.activeElement;
  $("#lbT").textContent = item.title; $("#lbS").textContent = `${item.venue} · ${item.deliverable}`;
  drawStage(); lb.classList.add("open"); document.body.classList.add("lock");
  requestAnimationFrame(() => lb.classList.add("show")); $("#lbX").focus();
}
function closeLB() {
  lb.classList.remove("show"); stage.innerHTML = "";
  setTimeout(() => lb.classList.remove("open"), 300);
  document.body.classList.remove("lock"); cur = null; lastFocus?.focus();
}
$("#lbX").onclick = closeLB;
lb.addEventListener("click", e => { if (e.target === lb || e.target === stage) closeLB(); });
stage.addEventListener("click", e => { if (e.target.closest(".nv.p")) step(-1); if (e.target.closest(".nv.n")) step(1); });
let tx = 0;
stage.addEventListener("touchstart", e => tx = e.touches[0].clientX, { passive: true });
stage.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); });
document.addEventListener("keydown", e => {
  if (!cur) return;
  if (e.key === "Escape") closeLB(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1);
});
$("#lbC").onclick = () => { const t = cur.eventType; closeLB(); setType(t); goBook(); };
$("#reel").onclick = () => openLB(PORTFOLIO.find(p => p.type === "video"));

// Packages
const pkSel = $("#selectedPackage"), typeSel = $("#eventType");
$("#pk").innerHTML = PKGS.map((p, i) => `
  <article class="pk${i === 0 ? " hot" : ""}"><span class="tag">${p.tag}</span><h3>${p.name}</h3>
  <div class="price">${peso(p.price)}<small>starting rate, final quote after your brief</small></div>
  <ul>${p.items.map(x => `<li><i data-lucide="check"></i>${x}</li>`).join("")}</ul>
  <button class="btn ${i === 0 ? "btn-p" : "btn-g"}" data-i="${i}">Select Package</button></article>`).join("");
pkSel.innerHTML = `<option value="">Select package</option>` + PKGS.map(p => `<option>${p.name}</option>`).join("") + `<option>Not sure yet, advise me</option>`;
$("#pk").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  const p = PKGS[b.dataset.i]; pkSel.value = p.name; if (p.type) setType(p.type); goBook();
};
function setType(t) { if ([...typeSel.options].some(o => o.value === t)) typeSel.value = t; }
function goBook() { $("#book").scrollIntoView({ behavior: "smooth" }); setTimeout(() => $("#clientName").focus({ preventScroll: true }), 700); }

// Date check + form
const dateIn = $("#eventDate"), warn = $("#warn"), ok = $("#ok"), submit = $("#submit"), form = $("#form");
let blocked = new Set();
$("#demo").hidden = isLive;
const today = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
dateIn.min = today;
getBlockedDates().then(d => { blocked = new Set(d); checkDate(); });
function checkDate() {
  const taken = blocked.has(dateIn.value);
  warn.classList.toggle("show", taken); ok.classList.toggle("show", !!dateIn.value && !taken);
  submit.disabled = taken; dateIn.setAttribute("aria-invalid", taken);
}
dateIn.addEventListener("input", checkDate);

const fmt = v => new Date(v + "T00:00").toLocaleDateString("en-PH", { dateStyle: "long" });
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (blocked.has(dateIn.value)) return checkDate();
  if (!form.checkValidity()) return form.reportValidity();
  const d = Object.fromEntries(new FormData(form)); Object.keys(d).forEach(k => d[k] = d[k].trim());
  d.refId = "REF-" + Math.floor(1000 + Math.random() * 9000);
  submit.disabled = true; submit.textContent = "Sending…";
  try { await submitInquiry(d); receipt(d); }
  catch (err) { console.error(err); submit.disabled = false; submit.textContent = "Send Inquiry"; alert("We couldn't send your inquiry. Check your connection and try again, or message us on Messenger."); }
});

function receipt(d) {
  const msg = `Hi! I just sent an inquiry on your website.\nReference: ${d.refId}\nName: ${d.clientName}\nContact: ${d.contactInfo}\nDate: ${fmt(d.eventDate)}\nEvent: ${d.eventType}\nVenue: ${d.venue}\nPackage: ${d.selectedPackage}${d.notes ? "\nNotes: " + d.notes : ""}`;
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  $("#card").innerHTML = `<div class="rcpt"><div class="chk"><i data-lucide="check" style="width:32px;height:32px"></i></div>
    <h3 style="font-size:1.7rem">Inquiry received</h3><div class="ref">${d.refId}</div>
    <dl><dt>Name</dt><dd>${esc(d.clientName)}</dd><dt>Date</dt><dd>${fmt(d.eventDate)}</dd><dt>Event</dt><dd>${esc(d.eventType)}</dd><dt>Venue</dt><dd>${esc(d.venue)}</dd><dt>Package</dt><dd>${esc(d.selectedPackage)}</dd></dl>
    <button class="btn btn-p" id="copy"><i data-lucide="copy"></i>Copy Details for Messenger</button>
    <a class="btn btn-g" style="width:100%;margin-top:10px" href="${MESSENGER}" target="_blank" rel="noopener">Open Messenger</a>
    <p class="note">Send the copied details to us on Messenger so we can confirm your date faster.</p></div>`;
  icons(); $("#card").scrollIntoView({ behavior: "smooth", block: "center" });
  $("#copy").onclick = async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(msg); }
    catch { const t = document.createElement("textarea"); t.value = msg; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
    b.lastChild.textContent = "Copied!"; setTimeout(() => b.lastChild.textContent = "Copy Details for Messenger", 2000);
  };
}
icons();
