/* ---------- Album: the camera walks from one photo into the next ---------- */
// DOORS = from where the camera goes in to the next photo: [left, top, width, height] as parts of the photo (0 to 1).
// A photo without an entry here uses its middle.
const DOORS = {
  "06": [0.43, 0.31, 0.1, 0.2], "77": [0.28, 0.42, 0.24, 0.2], "79": [0.62, 0.42, 0.22, 0.22], "81": [0.42, 0.42, 0.16, 0.16],
  "02": [0.38, 0.42, 0.4, 0.38], "07": [0.38, 0.3, 0.26, 0.32], "76": [0.35, 0.22, 0.3, 0.25], "82": [0.62, 0.22, 0.28, 0.2],
  "23": [0.59, 0.28, 0.21, 0.2], "73": [0.3, 0.3, 0.4, 0.32], "78": [0.5, 0.25, 0.3, 0.2], "83": [0.25, 0.3, 0.3, 0.2],
  "84": [0.3, 0.35, 0.4, 0.3], "80": [0.3, 0.2, 0.4, 0.2], "71": [0.35, 0.42, 0.3, 0.3], "75": [0.35, 0.35, 0.3, 0.24],
  "04": [0.33, 0.3, 0.26, 0.28], "08": [0.4, 0.15, 0.28, 0.35], "14": [0.74, 0.28, 0.2, 0.3], "10": [0.44, 0.35, 0.18, 0.15],
  "15": [0.35, 0.2, 0.3, 0.3], "09": [0.6, 0.25, 0.3, 0.35], "18": [0.3, 0.25, 0.4, 0.25], "01": [0.37, 0.2, 0.5, 0.35],
  "17": [0.3, 0.3, 0.28, 0.36], "11": [0.15, 0.2, 0.3, 0.3], "19": [0.35, 0.22, 0.25, 0.3], "16": [0.04, 0.63, 0.42, 0.23],
  "03": [0.56, 0.38, 0.12, 0.2], "24": [0.42, 0.25, 0.28, 0.25], "20": [0.29, 0.55, 0.41, 0.21], "12": [0.5, 0.2, 0.3, 0.3],
  "25": [0.05, 0.3, 0.4, 0.28], "21": [0.35, 0.42, 0.4, 0.25], "28": [0.57, 0.73, 0.31, 0.24], "13": [0.12, 0.25, 0.38, 0.5],
  "05": [0.42, 0.25, 0.42, 0.45], "30": [0.52, 0.39, 0.085, 0.21], "35": [0.34, 0.05, 0.22, 0.25], "36": [0.6, 0.15, 0.14, 0.2],
  "37": [0.45, 0.3, 0.35, 0.35], "38": [0.53, 0.25, 0.4, 0.5], "39": [0.5, 0.25, 0.28, 0.28], "40": [0.36, 0.4, 0.5, 0.42],
  "41": [0.74, 0.28, 0.13, 0.11], "42": [0.46, 0.24, 0.11, 0.15], "44": [0.05, 0.02, 0.5, 0.17], "45": [0.25, 0.3, 0.5, 0.35],
  "46": [0.45, 0.58, 0.4, 0.2], "47": [0.57, 0.45, 0.2, 0.25], "48": [0.42, 0.42, 0.16, 0.2], "49": [0.5, 0.42, 0.12, 0.2],
  "50": [0.82, 0.34, 0.1, 0.17], "51": [0.51, 0.33, 0.1, 0.2], "52": [0.42, 0.38, 0.14, 0.16], "53": [0.55, 0.67, 0.32, 0.2],
  "54": [0.7, 0.73, 0.2, 0.14], "55": [0.47, 0.42, 0.13, 0.11], "56": [0.2, 0.2, 0.3, 0.35], "57": [0.4, 0.38, 0.28, 0.33],
  "58": [0.62, 0.4, 0.35, 0.3], "59": [0.35, 0.17, 0.4, 0.3], "60": [0.35, 0.05, 0.35, 0.4], "61": [0.3, 0.3, 0.24, 0.27],
  "62": [0.5, 0.35, 0.35, 0.35], "63": [0.23, 0.04, 0.55, 0.16], "64": [0.39, 0.08, 0.11, 0.13], "65": [0.43, 0.3, 0.15, 0.12],
  "66": [0.68, 0.1, 0.3, 0.35], "67": [0.35, 0.26, 0.24, 0.12], "68": [0.56, 0.28, 0.4, 0.4], "69": [0.08, 0.25, 0.24, 0.15],
  "70": [0.45, 0.17, 0.38, 0.63], "72": [0.3, 0.35, 0.35, 0.3], "74": [0.28, 0.35, 0.42, 0.38],
};
// Η σειρά στη βόλτα σε όλο τον χώρο.
const TOUR = [
  "54 53 05 01", // από ψηλά και η είσοδος
  "30 23 57 09 07 08 56 55 28 58 59 60 61 62 68 66 64 65 67 63", // η σκηνή
  "70 10 69 13 12 11", // το μπάνιο
  "21 20 16 46 45 17 25 18 14", // η κουζίνα
  "15 19 79 81 84 35 24 44 77 76 80 83 78 41 02 37 38 40 39", // η πισίνα
  "82 71 72", // το Day Bed Lounge
  "36 42 47 04 50 49 48 51 03 52 74 73 75 06", // το βράδυ
].join(" ").split(" ");

const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
const openAlbum = (() => {
  const $ = (id) => document.getElementById(id);
  // The camera goes in through a door, a window or a detail of each photo (`DOORS`) and the next photo opens there.
  // Photos fill the whole screen. What does not fit is shown by a slow pan that ends at the door.
  // Going back plays the same move in reverse. Buttons, swipe, a tap on either side or the keys also change photos.
  const SLIDE_MS = 2000, WALK_S = 1.15; // πόση ώρα μένει κάθε φωτογραφία (λίγο παραπάνω όταν δεν χωράει ολόκληρη), και πόσο κρατάει η κίνηση προς την επόμενη (δευτερόλεπτα)
  const box = $("lightbox"), stage = $("lbStage"), cap = $("lbCap"), play = $("lbPlay");
  const src = (p) => p.src, en = lang === "en";
  let [img, other] = stage.querySelectorAll("img"); // img = the photo on screen
  let list = [], cur = 0, playing = false, timer = 0, move = null, pan = null, stay = SLIDE_MS, ask = 0;

  const queue = () => { clearTimeout(timer); if (playing && !move && box.open && !document.hidden) timer = setTimeout(() => show(cur + 1, 1), stay); };
  function setPlaying(on) {
    playing = on;
    play.textContent = on ? (en ? "Pause" : "Παύση") : (en ? "Play" : "Αυτόματα");
    if (pan) pan.paused(!on);
    queue();
  }
  const still = () => calm.matches || !window.gsap; // no motion: whole photo on a plain background, no pan
  const mid = (d) => d || [.35, .35, .3, .3];
  function views(el, d) { // size that fills the screen, and where the photo sits at the start and at the end (door in view) of its pan
    const W = stage.clientWidth, H = stage.clientHeight, k = Math.max(W / el.naturalWidth, H / el.naturalHeight), w = el.naturalWidth * k, h = el.naturalHeight * k, [dx, dy, dw, dh] = mid(d);
    const axis = (view, size, door) => { const min = view - size, end = Math.min(0, Math.max(min, view / 2 - door * size)); return [Math.abs(end) > Math.abs(end - min) ? 0 : min, end]; };
    const [sx, ex] = axis(W, w, dx + dw / 2), [sy, ey] = axis(H, h, dy + dh / 2);
    return { w, h, start: { x: sx, y: sy }, end: { x: ex, y: ey } };
  }
  const setAt = (el, v) => { el.at = v; el.style.transform = `translate(${v.x}px, ${v.y}px)`; };
  function place(el, d, which) {
    el.style.cssText = "";
    if (still() || !el.naturalWidth) return;
    const v = views(el, d);
    el.style.width = v.w + "px"; el.style.height = v.h + "px";
    setAt(el, v[which]);
  }
  function stop() { // freeze where we are; a half-finished move jumps to its end
    clearTimeout(timer);
    if (pan) { pan.kill(); pan = null; }
    if (move) { move.kill(); move = null; const t = img.at; img.style.opacity = img.style.clipPath = ""; if (t) setAt(img, t); }
    other.style.visibility = "hidden";
  }
  function rest(to) { // the photo is in place: pan across it, then wait for the next one
    stay = SLIDE_MS;
    if (!still() && img.naturalWidth) {
      const v = views(img, list[cur].door), from = { ...img.at }, goal = v[to];
      stay += Math.min(1600, 700 * (Math.abs(goal.x - from.x) / stage.clientWidth + Math.abs(goal.y - from.y) / stage.clientHeight));
      const el = img;
      pan = window.gsap.to(from, { ...goal, duration: stay / 1000, ease: "sine.inOut", onUpdate: () => setAt(el, { x: from.x, y: from.y }), onComplete: () => { pan = null; } });
    }
    queue();
  }
  const mix = (a, b, t) => a + (b - a) * t, grow = (a, b, t) => a * Math.pow(b / a, t);
  function walk(near, far, door, back) { // near = the photo we leave through its door, far = the photo behind it
    const W = stage.clientWidth, H = stage.clientHeight, aw = near.offsetWidth, ah = near.offsetHeight, bw = far.offsetWidth, bh = far.offsetHeight, n = { ...near.at }, f = far.at, [dx, dy, dw, dh] = mid(door);
    const D = { w: aw * dw, h: ah * dh, x: aw * (dx + dw / 2), y: ah * (dy + dh / 2) }; // the door inside the near photo, x, y = centre
    const c = { x: W / 2 - f.x, y: H / 2 - f.y }, S = Math.max(W / D.w, H / D.h); // c = centre of the far photo's view
    near.style.zIndex = 1; far.style.zIndex = 2;
    const draw = (t) => {
      const w = grow(D.w, W, t), h = grow(D.h, H, t), s = Math.max(1, w / D.w, h / D.h), q = Math.max(w / W, h / H);
      const k = S > 1.05 ? Math.min(1, (s - 1) / (S - 1)) : t, x = mix(n.x + D.x, W / 2, k), y = mix(n.y + D.y, H / 2, k);
      near.style.transform = `translate(${x - D.x * s}px, ${y - D.y * s}px) scale(${s})`;
      far.style.transform = `translate(${x - c.x * q}px, ${y - c.y * q}px) scale(${q})`;
      far.style.opacity = Math.min(1, t * 5);
      const l = c.x - w / 2 / q, u = c.y - h / 2 / q; // the opening, in the far photo's own pixels
      far.style.clipPath = `inset(${u}px ${bw - l - w / q}px ${bh - u - h / q}px ${l}px)`;
    };
    const at = { t: back ? 1 : 0 };
    draw(at.t);
    move = window.gsap.timeline({ onComplete: () => { stop(); rest(back ? "start" : "end"); } });
    const end = views(near, door).end, off = Math.max(Math.abs(end.x - n.x) / W, Math.abs(end.y - n.y) / H);
    if (!back && off > .08) move.to(n, { x: end.x, y: end.y, duration: Math.min(.5, .2 + off * .2), ease: "power1.in", onUpdate: () => draw(0) }); // "next" was pressed before the door came into view
    move.to(at, { t: back ? 0 : 1, duration: WALK_S, ease: "power2.inOut", onUpdate: () => draw(at.t) });
  }
  function show(i, dir) {
    stop();
    const n = (i + list.length) % list.length, from = list[cur], photo = list[n], turn = ++ask;
    cur = n;
    const put = () => {
      if (turn !== ask || !box.open) return; // another photo was chosen while this one was loading
      const text = photo.text;
      cap.textContent = `${text} · ${n + 1} / ${list.length}`;
      const moving = dir && img.naturalWidth && other.naturalWidth && !still();
      [img, other] = [other, img];
      img.alt = text; other.alt = "";
      place(img, photo.door, dir < 0 ? "end" : "start");
      other.style.visibility = moving ? "" : "hidden";
      if (moving) {
        if (dir > 0) walk(other, img, from.door, false); else walk(img, other, photo.door, true);
      } else {
        if (!calm.matches && img.animate) img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: "ease-out" });
        rest("end");
      }
      [1, -1].forEach((d) => { new Image().src = src(list[(n + d + list.length) % list.length]); });
    };
    const next = other;
    let done = false;
    const once = () => { if (!done) { done = true; put(); } };
    const ready = () => { setTimeout(once, 300); if (next.decode) next.decode().then(once, once); else once(); }; // decode() can stall, so never wait for it alone
    next.onload = ready; next.onerror = once;
    next.src = src(photo);
  }
  box.addEventListener("close", () => { if (!box.open) document.body.style.overflow = ""; });
  $("lbPrev").addEventListener("click", () => show(cur - 1, -1));
  $("lbNext").addEventListener("click", () => show(cur + 1, 1));
  $("lbClose").addEventListener("click", () => box.close());
  play.addEventListener("click", () => setPlaying(!playing));
  box.addEventListener("close", () => { if (!box.open) { stop(); } }); // "close" can arrive after the next group is already open
  box.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(cur - 1, -1); if (e.key === "ArrowRight") show(cur + 1, 1); });
  document.addEventListener("visibilitychange", queue);
  let x0 = null, swiped = false;
  box.addEventListener("touchstart", (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; swiped = false; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 35) { swiped = true; show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); }
  });
  stage.addEventListener("click", (e) => { if (swiped) { swiped = false; return; } const d = e.clientX < innerWidth / 2 ? -1 : 1; show(cur + d, d); });
  window.addEventListener("resize", () => { if (box.open) { stop(); place(img, list[cur].door, "start"); rest("end"); } });

  return (photos, i) => {
    list = photos; cur = i;
    img.removeAttribute("src"); other.removeAttribute("src"); cap.textContent = "";
    document.body.style.overflow = "hidden";
    box.showModal(); box.focus(); setPlaying(!calm.matches); show(i, 0);
  };
})();

const photos = shots.map((a) => {
  const id = a.getAttribute("href").match(/nomad-(\d+)/)[1];
  return { id, src: a.href, text: a.querySelector("img").alt, door: DOORS[id] };
});
shots.forEach((a, i) => a.addEventListener("click", (e) => { e.preventDefault(); openAlbum(photos, i); }));
extraShots.forEach((a) => a.addEventListener("click", (e) => {
  const i = shots.findIndex((s) => s.getAttribute("href") === a.getAttribute("href"));
  if (i < 0) return;
  e.preventDefault();
  openAlbum(photos, i);
}));
const tour = TOUR.map((id) => photos.find((p) => p.id === id)).filter(Boolean);
const tourBtn = document.getElementById("tourBtn");
tourBtn.querySelector("small").textContent = `${tour.length} ${lang === "en" ? "photos" : "φωτογραφίες"}`;
tourBtn.addEventListener("click", () => openAlbum(tour, 0));
