/* Each language has its own page: index.html (Greek) and en/index.html (English). */
const lang = document.documentElement.lang === "en" ? "en" : "el";

/* Booking requests by email go through Web3Forms (free). Paste the access key
   you get at web3forms.com here; until then requests go to WhatsApp only. */
const FORM_KEY = "5d16b493-4cb4-4d51-8775-84a10c36323d";

document.querySelectorAll(".lang").forEach((a) => a.addEventListener("click", () => {
  try { localStorage.setItem("lang", a.dataset.lang); } catch (e) { /* ignore */ }
  a.href = a.getAttribute("href").split("#")[0] + location.hash;
}));

const moreBtn = document.getElementById("moreBtn");
const grid = document.getElementById("grid");
const shots = grid ? [...grid.querySelectorAll("a")] : [];
const extraShots = [...document.querySelectorAll(".hut-shot")];

function moreLabel() {
  if (grid.classList.contains("open")) return lang === "el" ? "Λιγότερες φωτογραφίες" : "Show fewer photos";
  return (lang === "el" ? "Όλες οι φωτογραφίες" : "Show all photos") + ` (${shots.length})`;
}

{
  const waText = lang === "el"
    ? "Γεια σας! Ενδιαφέρομαι για διαμονή στο Nomad Glamping.\nΗμερομηνίες: \nΆτομα: "
    : "Hello! I am interested in staying at Nomad Glamping.\nDates: \nGuests: ";
  const giftText = lang === "el"
    ? "Γεια σας! Θα ήθελα μια δωροκάρτα για διαμονή στο Nomad Glamping.\nΔιανυκτερεύσεις: \nΆτομα: "
    : "Hello! I would like a gift card for a stay at Nomad Glamping.\nNights: \nGuests: ";
  document.querySelectorAll("a[data-wa]").forEach((a) => {
    const text = a.dataset.wa === "gift" ? giftText : waText;
    a.href = "https://wa.me/306974046224?text=" + encodeURIComponent(text);
  });
  if (moreBtn) moreBtn.textContent = moreLabel();
}

/* ---------- Header & full-screen menu ---------- */
const nav = document.getElementById("nav");
const menu = document.getElementById("menu");
const toggle = document.getElementById("navToggle");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
  if (open) {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add("open"));
  } else {
    menu.classList.remove("open");
    setTimeout(() => { if (!menu.classList.contains("open")) menu.hidden = true; }, 350);
  }
}
toggle.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.querySelector(".nav .book").addEventListener("click", () => setMenu(false));

/* ---------- Gallery: show 12, expand to all ---------- */
if (moreBtn) moreBtn.addEventListener("click", () => {
  const opening = !grid.classList.contains("open");
  grid.classList.toggle("open", opening);
  moreBtn.textContent = moreLabel();
  if (!opening) document.getElementById("gallery").scrollIntoView();
});

/* ---------- Lightbox: the photos move on by themselves; arrows, swipe, a tap on either side of the photo or the keys also change them ---------- */
const box = document.getElementById("lightbox");
const boxImg = document.getElementById("lbImg");
const boxCap = document.getElementById("lbCap");
const boxPlay = document.getElementById("lbPlay");
const SLIDE_MS = 2500; // how long each photo stays
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
let current = 0;
let playing = false;
let slideTimer = 0;

function queueNext() {
  clearTimeout(slideTimer);
  if (playing && box.open && !document.hidden) slideTimer = setTimeout(() => show(current + 1), SLIDE_MS);
}
function setPlaying(on) {
  playing = on;
  box.classList.toggle("playing", on);
  boxPlay.textContent = on ? (lang === "el" ? "Παύση" : "Pause") : (lang === "el" ? "Αυτόματα" : "Play");
  queueNext();
}
function show(i) {
  clearTimeout(slideTimer);
  const n = current = (i + shots.length) % shots.length;
  const thumb = shots[n].querySelector("img");
  const put = () => {
    if (n !== current) return; // another photo was chosen while this one was loading
    boxImg.src = shots[n].href;
    boxImg.alt = thumb.alt;
    boxCap.textContent = `${thumb.alt} · ${n + 1} / ${shots.length}`;
    if (!calm.matches && boxImg.animate) boxImg.animate([{ opacity: 0.15 }, { opacity: 1 }], { duration: 300, easing: "ease-out" });
    new Image().src = shots[(n + 1) % shots.length].href; // have the next one ready
    queueNext();
  };
  const ready = new Image();
  ready.onload = ready.onerror = put;
  ready.src = shots[n].href;
}
function openBox(i) {
  boxImg.removeAttribute("src");
  boxCap.textContent = "";
  box.showModal();
  setPlaying(!calm.matches);
  show(i);
}
shots.forEach((a, i) => a.addEventListener("click", (e) => { e.preventDefault(); openBox(i); }));
extraShots.forEach((a) => a.addEventListener("click", (e) => {
  const i = shots.findIndex((s) => s.getAttribute("href") === a.getAttribute("href"));
  if (i < 0 || !box) return;
  e.preventDefault();
  openBox(i);
}));
document.getElementById("lbPrev")?.addEventListener("click", () => show(current - 1));
document.getElementById("lbNext")?.addEventListener("click", () => show(current + 1));
document.getElementById("lbClose")?.addEventListener("click", () => box.close());
boxPlay?.addEventListener("click", () => setPlaying(!playing));
box?.addEventListener("close", () => clearTimeout(slideTimer));
if (box) document.addEventListener("visibilitychange", queueNext);

let touchX = null;
let swiped = false;
box?.addEventListener("touchstart", (e) => { touchX = e.touches.length === 1 ? e.touches[0].clientX : null; swiped = false; }, { passive: true });
box?.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 35) { swiped = true; show(current + (dx < 0 ? 1 : -1)); }
  touchX = null;
});
box?.addEventListener("click", (e) => {
  if (swiped) { swiped = false; return; }
  if (e.target === boxImg) show(current + (e.clientX < window.innerWidth / 2 ? -1 : 1));
  else if (e.target === box) box.close();
});

document.addEventListener("keydown", (e) => {
  if (box && box.open) {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  } else if (e.key === "Escape" && !menu.hidden) {
    setMenu(false);
  }
});

/* ---------- Reveal on scroll ---------- */
const revealEls = document.querySelectorAll(".sec-head, .room, .hut-copy, .hut-photos, .band-copy, .info-grid, .gift-grid, .contact-grid, .area-head, .place, .area-cta");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}

/* ---------- Availability calendar (dates only, synced from Airbnb) ---------- */
(function () {
  const cal = document.getElementById("cal");
  if (!cal) return;
  const monthsEl = document.getElementById("calMonths");
  const prev = document.getElementById("calPrev");
  const next = document.getElementById("calNext");
  const empty = document.getElementById("calEmpty");
  const WD = { el: ["Δε", "Τρ", "Τε", "Πε", "Πα", "Σα", "Κυ"], en: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] };
  const MONTHS = {
    el: ["Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", "Μάιος", "Ιούνιος", "Ιούλιος", "Αύγουστος", "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  };
  const pad = (n) => String(n).padStart(2, "0");
  const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const first = new Date(today.getFullYear(), today.getMonth(), 1);
  let minAhead = 0; // first month with a free night, so visitors never land on closed months
  let lastAhead = 11;
  const oneMonth = window.matchMedia("(max-width: 760px)"); // phones show one month at a time
  const maxAhead = () => Math.max(minAhead, oneMonth.matches ? lastAhead : lastAhead - 1);
  // Season: first and last night guests can request. Keep in step with Airbnb and Booking.com.
  const OPEN_FROM = "2027-03-15";
  const OPEN_UNTIL = "2027-12-07";
  let limit = null; // day after OPEN_UNTIL; from here on everything shows as closed
  let offset = 0;
  let booked = null;
  let selIn = null;
  let selOut = null;
  const MIN_NIGHTS = 2;
  const parseKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const freeNight = (d) => d >= today && !booked.has(key(d)) && !(limit && d >= limit);
  const nightsBetween = (a, b) => Math.round((b - a) / 86400000);
  function canCheckout(d) {
    if (!selIn || d <= selIn || nightsBetween(selIn, d) < MIN_NIGHTS) return false;
    for (let x = new Date(selIn); x < d; x.setDate(x.getDate() + 1)) if (!freeNight(x)) return false;
    return true;
  }

  function month(y, m) {
    const start = new Date(y, m, 1);
    const lead = (start.getDay() + 6) % 7;
    const days = new Date(y, m + 1, 0).getDate();
    let html = `<div class="cal-month"><h3>${MONTHS[lang][m]} ${y}</h3><div class="cal-grid">`;
    html += WD[lang].map((w) => `<span class="wd">${w}</span>`).join("");
    for (let i = 0; i < lead; i++) html += "<span></span>";
    for (let d = 1; d <= days; d++) {
      const date = new Date(y, m, d);
      const k = key(date);
      const cls = date < today ? "past" : (booked.has(k) || (limit && date >= limit)) ? "booked" : "free";
      const label = cls === "booked" ? (lang === "el" ? "μη διαθέσιμο" : "not available") : cls === "free" ? (lang === "el" ? "διαθέσιμο" : "available") : "";
      let extra = k === key(today) ? " today" : "";
      const t = date.getTime();
      if (selIn && t === selIn.getTime()) extra += " sel-in";
      else if (selOut && t === selOut.getTime()) extra += " sel-out";
      else if (selIn && selOut && date > selIn && date < selOut) extra += " sel-mid";
      const clickable = cls === "free" || (selIn && !selOut && canCheckout(date));
      if (clickable && cls !== "free") extra += " co";
      html += `<span class="d ${cls}${extra}"${clickable ? ` data-k="${k}" role="button" tabindex="0"` : ""}${label ? ` aria-label="${d} ${MONTHS[lang][m]}: ${label}"` : ""}>${d}</span>`;
    }
    return html + "</div></div>";
  }

  function render() {
    if (!booked) return;
    const a = new Date(first.getFullYear(), first.getMonth() + offset, 1);
    const b = new Date(a.getFullYear(), a.getMonth() + 1, 1);
    monthsEl.innerHTML = month(a.getFullYear(), a.getMonth()) + month(b.getFullYear(), b.getMonth());
    prev.disabled = offset <= minAhead;
    next.disabled = offset >= maxAhead();
    prev.setAttribute("aria-label", lang === "el" ? "Προηγούμενος μήνας" : "Previous month");
    next.setAttribute("aria-label", lang === "el" ? "Επόμενος μήνας" : "Next month");
    updateForm();
  }

  /* ---- date selection ---- */
  const hint = document.getElementById("calHint");
  const T = {
    el: { pickIn: "Πατήστε την ημερομηνία άφιξης.", pickOut: "Τώρα πατήστε την ημερομηνία αναχώρησης (τουλάχιστον 2 βράδια).", done: "Οι ημερομηνίες σας επιλέχθηκαν. Συμπληρώστε τα στοιχεία σας παρακάτω.", min: "Η ελάχιστη διαμονή είναι 2 βράδια.", gap: "Κάποιες από αυτές τις μέρες δεν είναι διαθέσιμες. Διαλέξτε άλλη ημερομηνία." },
    en: { pickIn: "Tap your arrival date.", pickOut: "Now tap your departure date (at least 2 nights).", done: "Your dates are selected. Fill in your details below.", min: "The minimum stay is 2 nights.", gap: "Some of those days are not available. Please choose another date." },
  };
  let hintKey = "pickIn";
  const setHint = (k) => { hintKey = k; if (hint) hint.textContent = T[lang][k]; };

  function pick(k) {
    const d = parseKey(k);
    if (!selIn || selOut) { selIn = d; selOut = null; setHint("pickOut"); }
    else if (canCheckout(d)) { selOut = d; setHint("done"); }
    else if (d > selIn && nightsBetween(selIn, d) < MIN_NIGHTS) { setHint("min"); return; }
    else if (freeNight(d)) { if (d > selIn) { selIn = d; setHint("pickOut"); } else { selIn = d; setHint("pickOut"); } }
    else { setHint("gap"); return; }
    render();
  }
  monthsEl.addEventListener("click", (e) => { const c = e.target.closest("[data-k]"); if (c) pick(c.dataset.k); });
  monthsEl.addEventListener("keydown", (e) => { const c = e.target.closest("[data-k]"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(c.dataset.k); } });

  /* ---- request form ---- */
  const form = document.getElementById("req");
  const $ = (id) => document.getElementById(id);
  const WDAY = { el: ["Κυρ", "Δευ", "Τρι", "Τετ", "Πεμ", "Παρ", "Σαβ"], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] };
  const fmt = (d) => `${WDAY[lang][d.getDay()]} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;

  function updateForm() {
    if (!form) return;
    $("reqIn").textContent = selIn ? fmt(selIn) : "—";
    $("reqOut").textContent = selOut ? fmt(selOut) : "—";
    $("reqNights").textContent = selIn && selOut ? String(nightsBetween(selIn, selOut)) : "—";
    if (hint) hint.textContent = T[lang][hintKey];
  }

  if (form) {
    ["reqName", "reqPhone", "reqEmail"].forEach((id) => $(id).addEventListener("input", (e) => e.target.classList.remove("invalid")));
    $("reqClear").addEventListener("click", () => { selIn = selOut = null; setHint("pickIn"); render(); });
    const showError = (msg) => { const el = $("reqError"); el.textContent = msg; el.hidden = !msg; };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      showError("");
      if (!selIn || !selOut) {
        showError(lang === "el" ? "Διαλέξτε πρώτα ημερομηνία άφιξης και αναχώρησης στο ημερολόγιο." : "Please pick your arrival and departure dates on the calendar first.");
        cal.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      const fields = ["reqName", "reqPhone", "reqEmail"].map($);
      let bad = null;
      fields.forEach((f) => { const ok = f.value.trim() && f.checkValidity(); f.classList.toggle("invalid", !ok); if (!ok && !bad) bad = f; });
      if (bad) { showError(lang === "el" ? "Συμπληρώστε όνομα, τηλέφωνο και ένα σωστό email." : "Please fill in your name, phone and a valid email."); bad.focus(); return; }
      if (form.botcheck.checked) return;

      const nights = nightsBetween(selIn, selOut);
      const d = {
        name: $("reqName").value.trim(), phone: $("reqPhone").value.trim(), email: $("reqEmail").value.trim(),
        guests: $("reqGuests").value, message: $("reqMsg").value.trim(),
        checkin: fmt(selIn), checkout: fmt(selOut), nights: String(nights),
      };
      const L = lang === "el"
        ? ["Αίτημα κράτησης – Nomad Glamping", "Άφιξη", "Αναχώρηση", "Βράδια", "Άτομα", "Όνομα", "Τηλέφωνο", "Email", "Μήνυμα"]
        : ["Booking request – Nomad Glamping", "Arrival", "Departure", "Nights", "Guests", "Name", "Phone", "Email", "Message"];
      const text = [L[0], "", `${L[1]}: ${d.checkin}`, `${L[2]}: ${d.checkout}`, `${L[3]}: ${d.nights}`, `${L[4]}: ${d.guests}`, `${L[5]}: ${d.name}`, `${L[6]}: ${d.phone}`, `${L[7]}: ${d.email}`]
        .concat(d.message ? [`${L[8]}: ${d.message}`] : []).join("\n");

      // WhatsApp must open straight from the click, or the browser may block it.
      window.open("https://wa.me/306974046224?text=" + encodeURIComponent(text), "_blank", "noopener");

      const done = (sent) => {
        if (!sent) $("reqDoneText").textContent = lang === "el"
          ? "Το email δεν στάλθηκε. Πατήστε αποστολή στο WhatsApp που άνοιξε ή καλέστε μας στο +30 697 404 6224."
          : "The email could not be sent. Please press send in the WhatsApp window that opened, or call us on +30 697 404 6224.";
        form.classList.add("sent");
        $("reqDone").hidden = false;
        $("reqDone").focus();
      };
      if (!FORM_KEY) { done(false); return; }
      const send = $("reqSend");
      send.disabled = true;
      // The whole request goes in "message": mails with Greek field names arrived without their text.
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: FORM_KEY, subject: `Nomad Glamping – Αίτημα κράτησης: ${d.checkin} – ${d.checkout} (${d.guests} άτομα)`,
          from_name: "Nomad Glamping – site", replyto: d.email,
          name: d.name, email: d.email, phone: d.phone, message: text,
        }),
      }).then((r) => done(r.ok), () => done(false)).finally(() => { send.disabled = false; });
    });
  }

  function showEmpty() { cal.classList.add("is-empty"); empty.hidden = false; }

  prev.addEventListener("click", () => { if (offset > minAhead) { offset--; render(); } });
  next.addEventListener("click", () => { if (offset < maxAhead()) { offset++; render(); } });
  oneMonth.addEventListener("change", () => { offset = Math.min(offset, maxAhead()); render(); });

  const remote = "https://raw.githubusercontent.com/manina1-dev/Nomad-Glamping/gh-pages/assets/availability.json";
  const load = (url) => fetch(url + "?t=" + Date.now(), { cache: "no-store" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  load(remote).catch(() => load("assets/availability.json")).then((data) => {
    if (!data || !Array.isArray(data.unavailable)) return showEmpty();
    booked = new Set();
    data.unavailable.forEach(([s, e]) => {
      const [ys, ms, ds] = s.split("-").map(Number);
      const [ye, me, de] = e.split("-").map(Number);
      for (let d = new Date(ys, ms - 1, ds), end = new Date(ye, me - 1, de); d < end; d.setDate(d.getDate() + 1)) booked.add(key(d));
    });
    // Airbnb's export leaves out nights closed by the Booking.com sync, so the season is set here.
    for (let d = new Date(today), open = parseKey(OPEN_FROM); d < open; d.setDate(d.getDate() + 1)) booked.add(key(d));
    const lastOpen = parseKey(OPEN_UNTIL);
    limit = new Date(lastOpen.getFullYear(), lastOpen.getMonth(), lastOpen.getDate() + 1);
    const months = (lastOpen.getFullYear() - first.getFullYear()) * 12 + lastOpen.getMonth() - first.getMonth();
    lastAhead = Math.max(0, months);
    for (let d = new Date(today); d < limit; d.setDate(d.getDate() + 1)) {
      if (freeNight(d)) { minAhead = (d.getFullYear() - first.getFullYear()) * 12 + d.getMonth() - first.getMonth(); break; }
    }
    offset = Math.min(minAhead, maxAhead());
    const season = document.getElementById("calSeason");
    if (season && limit > today) {
      const say = (k) => parseKey(k).toLocaleDateString(lang === "el" ? "el-GR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
      season.textContent = lang === "el" ? `Δεχόμαστε επισκέπτες από ${say(OPEN_FROM)} έως ${say(OPEN_UNTIL)}.` : `We are open from ${say(OPEN_FROM)} to ${say(OPEN_UNTIL)}.`;
      season.hidden = false;
    }
    render();
  }).catch(showEmpty);
})();

document.getElementById("year").textContent = new Date().getFullYear();
