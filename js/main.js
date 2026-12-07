let lang = "el";

/* Booking requests by email go through Web3Forms (free). Paste the access key
   you get at web3forms.com here; until then requests go to WhatsApp only. */
const FORM_KEY = "5d16b493-4cb4-4d51-8775-84a10c36323d";

/* ---------- Language switch (Greek is the HTML default) ---------- */
const i18nNodes = [...document.querySelectorAll("[data-en]")];
i18nNodes.forEach((n) => { n.dataset.el = n.textContent; });
const altNodes = [...document.querySelectorAll("img[data-alt-en]")];
altNodes.forEach((n) => { n.dataset.altEl = n.alt; });
const langButtons = [...document.querySelectorAll(".lang")];
const moreBtn = document.getElementById("moreBtn");
const grid = document.getElementById("grid");
const shots = grid ? [...grid.querySelectorAll("a")] : [];
const extraShots = [...document.querySelectorAll(".hut-shot")];

function moreLabel() {
  if (grid.classList.contains("open")) return lang === "el" ? "Λιγότερες φωτογραφίες" : "Show fewer photos";
  return (lang === "el" ? "Όλες οι φωτογραφίες" : "Show all photos") + ` (${shots.length})`;
}

function setLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  i18nNodes.forEach((n) => { n.textContent = n.dataset[lang]; });
  altNodes.forEach((n) => { n.alt = lang === "el" ? n.dataset.altEl : n.dataset.altEn; });
  langButtons.forEach((b) => {
    b.textContent = lang === "el" ? "EN" : "ΕΛ";
    b.setAttribute("aria-label", lang === "el" ? "Switch to English" : "Αλλαγή σε Ελληνικά");
  });
  const root = document.documentElement.dataset;
  document.title = lang === "el"
    ? (root.titleEl || "Nomad Glamping | Glamping με ιδιωτική πισίνα | Σχοινιάς")
    : (root.titleEn || "Nomad Glamping | property with private pool | Schinias, Greece");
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
  const map = document.querySelector(".map-frame iframe");
  if (map) {
    const src = map.getAttribute("src").replace(/hl=(el|en)/, "hl=" + lang);
    if (src !== map.getAttribute("src")) map.setAttribute("src", src);
  }
  if (moreBtn) moreBtn.textContent = moreLabel();
  document.dispatchEvent(new CustomEvent("langchange"));
  try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
}
langButtons.forEach((b) => b.addEventListener("click", () => setLang(lang === "el" ? "en" : "el")));

let saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) { /* ignore */ }
const browserEl = (navigator.language || "el").toLowerCase().startsWith("el");
setLang(saved || (browserEl ? "el" : "en"));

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

/* ---------- Lightbox ---------- */
const box = document.getElementById("lightbox");
const boxImg = document.getElementById("lbImg");
const boxCap = document.getElementById("lbCap");
let current = 0;

function show(i) {
  current = (i + shots.length) % shots.length;
  const thumb = shots[current].querySelector("img");
  boxImg.src = shots[current].href;
  boxImg.alt = thumb.alt;
  boxCap.textContent = `${thumb.alt} · ${current + 1} / ${shots.length}`;
}
shots.forEach((a, i) => a.addEventListener("click", (e) => {
  e.preventDefault();
  show(i);
  box.showModal();
}));
extraShots.forEach((a) => a.addEventListener("click", (e) => {
  const i = shots.findIndex((s) => s.getAttribute("href") === a.getAttribute("href"));
  if (i < 0 || !box) return;
  e.preventDefault();
  show(i);
  box.showModal();
}));
document.getElementById("lbPrev")?.addEventListener("click", () => show(current - 1));
document.getElementById("lbNext")?.addEventListener("click", () => show(current + 1));
document.getElementById("lbClose")?.addEventListener("click", () => box.close());
box?.addEventListener("click", (e) => { if (e.target === box) box.close(); });

let touchX = null;
box?.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
box?.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  touchX = null;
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
const revealEls = document.querySelectorAll(".intro-head > *, .duo-main, .duo-side, .only, .specs, .center-head, .room, .hut-copy, .hut-photos, .band-copy, .info-grid, .cal, .gift-grid, .contact-grid, .location, .area-head, .place, .area-cta");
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
  let maxAhead = 11;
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
      const label = cls === "booked" ? (lang === "el" ? "κλεισμένο" : "booked") : cls === "free" ? (lang === "el" ? "διαθέσιμο" : "available") : "";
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
    prev.disabled = offset <= 0;
    next.disabled = offset >= maxAhead;
    prev.setAttribute("aria-label", lang === "el" ? "Προηγούμενος μήνας" : "Previous month");
    next.setAttribute("aria-label", lang === "el" ? "Επόμενος μήνας" : "Next month");
    updateForm();
  }

  /* ---- date selection ---- */
  const hint = document.getElementById("calHint");
  const T = {
    el: { pickIn: "Πατήστε την ημερομηνία άφιξης.", pickOut: "Τώρα πατήστε την ημερομηνία αναχώρησης (τουλάχιστον 2 βράδια).", done: "Οι ημερομηνίες σας επιλέχθηκαν. Συμπληρώστε τα στοιχεία σας παρακάτω.", min: "Η ελάχιστη διαμονή είναι 2 βράδια.", gap: "Κάποιες από αυτές τις μέρες είναι κλεισμένες. Διαλέξτε άλλη ημερομηνία." },
    en: { pickIn: "Tap your arrival date.", pickOut: "Now tap your departure date (at least 2 nights).", done: "Your dates are selected. Fill in your details below.", min: "The minimum stay is 2 nights.", gap: "Some of those days are booked. Please choose another date." },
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

      if (FORM_KEY) {
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: FORM_KEY, subject: `Αίτημα κράτησης: ${d.checkin} – ${d.checkout} (${d.guests} άτομα)`,
            from_name: "Nomad Glamping – site", replyto: d.email,
            "Άφιξη": d.checkin, "Αναχώρηση": d.checkout, "Βράδια": d.nights, "Άτομα": d.guests,
            "Όνομα": d.name, "Τηλέφωνο": d.phone, "Email": d.email, "Μήνυμα": d.message || "-",
          }),
        }).catch(() => {});
      }
      form.classList.add("sent");
      $("reqDone").hidden = false;
    });
  }

  function showEmpty() { cal.classList.add("is-empty"); empty.hidden = false; }

  prev.addEventListener("click", () => { if (offset > 0) { offset--; render(); } });
  next.addEventListener("click", () => { if (offset < maxAhead) { offset++; render(); } });
  document.addEventListener("langchange", () => { render(); updateForm(); });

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
    maxAhead = Math.max(0, Math.min(11, months - 1));
    render();
  }).catch(showEmpty);
})();

document.getElementById("year").textContent = new Date().getFullYear();
