// ===========================================================
//  «Μπείτε μέσα»: καθώς κατεβαίνει ο επισκέπτης, πλησιάζει την πόρτα της σκηνής, περνάει μέσα και φτάνει στα κρεβάτια.
//  Τρεις φωτογραφίες από τον ίδιο άξονα: nomad-51 (έξω), nomad-57 (μέσα), nomad-07 (κρεβάτια).
//  Χωρίς αυτό το αρχείο, ή όταν η συσκευή ζητάει λιγότερη κίνηση, φαίνονται απλώς η μία κάτω από την άλλη.
// ===========================================================
(function () {
  const tent = document.getElementById("tent");
  if (!window.gsap || !window.ScrollTrigger || !tent) return;
  gsap.registerPlugin(ScrollTrigger);

  // Points measured on the photos, as fractions of their width and height.
  const DOOR = { x0: 0.508, x1: 0.592, y0: 0.374, y1: 0.566 }; // nomad-51
  const BED_FAR = { x: 0.547, y: 0.547 };                      // pillows in nomad-57
  const BED_NEAR = { x: 0.522, y: 0.571 };                     // the same pillows in nomad-07
  const BED_ZOOM = 1.62;                                       // how much larger they are there
  const POS = [0.58, 0.55, 0.53];                              // horizontal crop of each photo on narrow screens

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (min-height: 480px)", () => {
    const stage = tent.querySelector(".tent-stage");
    const shots = gsap.utils.toArray(".shot", tent);
    const imgs = shots.map((s) => s.querySelector("img"));
    const texts = gsap.utils.toArray(".step-text", tent);
    const navBox = tent.querySelector(".tent-nav");
    const buttons = [...navBox.children];
    tent.classList.add("tent-live");
    navBox.hidden = false;
    imgs.forEach((im, i) => { im.loading = "eager"; im.style.objectPosition = `${POS[i] * 100}% 50%`; });

    let W = 0, H = 0, door = null, far = null, near = null, maxZoom = 1;
    // Where a point of a photo lands on the stage (same maths as object-fit: cover).
    const place = (i, fx, fy) => {
      const iw = +imgs[i].getAttribute("width"), ih = +imgs[i].getAttribute("height");
      const k = Math.max(W / iw, H / ih);
      return { x: (W - iw * k) * POS[i] + fx * iw * k, y: (H - ih * k) * 0.5 + fy * ih * k };
    };
    function measure() {
      W = stage.clientWidth; H = stage.clientHeight;
      const a = place(0, DOOR.x0, DOOR.y0), b = place(0, DOOR.x1, DOOR.y1);
      door = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, w: (b.x - a.x) / 2, h: (b.y - a.y) / 2 };
      maxZoom = 1.04 * Math.max(door.x / door.w, (W - door.x) / door.w, door.y / door.h, (H - door.y) / door.h);
      far = place(1, BED_FAR.x, BED_FAR.y); near = place(2, BED_NEAR.x, BED_NEAR.y);
    }

    const at = { door: 0, bed: 0 };
    function draw() {
      // Through the door: the outside grows around the doorway and the inside shows only through it.
      const z = Math.pow(maxZoom, at.door), hw = door.w * z, hh = door.h * z;
      gsap.set(shots[0], { x: door.x * (1 - z), y: door.y * (1 - z), scale: z, autoAlpha: at.door < 1 ? 1 : 0 });
      const need = Math.max(Math.min(1, hw / door.x), Math.min(1, hw / (W - door.x)), Math.min(1, hh / door.y), Math.min(1, hh / (H - door.y)));
      const s = gsap.utils.clamp(0.34, 1, need * 1.08);
      gsap.set(shots[1], {
        autoAlpha: gsap.utils.clamp(0, 1, (at.door - 0.04) / 0.2),
        "--dusk": 0.5 * (1 - at.door), // dim at first, so daylight inside doesn't clash with dusk outside
        clipPath: at.door >= 1 ? "none" : `inset(${Math.max(0, door.y - hh)}px ${Math.max(0, W - door.x - hw)}px ${Math.max(0, H - door.y - hh)}px ${Math.max(0, door.x - hw)}px)`,
      });
      // To the beds: the far photo grows until its pillows match the near one, which then fades in on top.
      const b = Math.min(1, at.bed / 0.8), zf = Math.pow(BED_ZOOM, b);
      const px = far.x + (near.x - far.x) * b, py = far.y + (near.y - far.y) * b;
      if (b > 0) gsap.set(imgs[1], { x: px - far.x * zf, y: py - far.y * zf, scale: zf });
      else gsap.set(imgs[1], { x: door.x * (1 - s), y: door.y * (1 - s), scale: s });
      gsap.set(shots[2], { autoAlpha: gsap.utils.clamp(0, 1, (at.bed - 0.66) / 0.24) });
    }

    const mark = (i) => buttons.forEach((el, n) => { if (n === i) el.setAttribute("aria-current", "true"); else el.removeAttribute("aria-current"); });
    const LEN = 3, STOPS = [0, 1.72 / LEN, 1];
    measure(); draw(); mark(0);

    const tl = gsap.timeline({
      defaults: { ease: "none" }, onUpdate: draw,
      scrollTrigger: {
        trigger: tent, start: "top top", end: "bottom bottom", scrub: 0.4,
        onRefresh: () => { measure(); draw(); },
        onUpdate: (self) => mark(self.progress < 0.4 ? 0 : self.progress < 0.8 ? 1 : 2),
      },
    });
    tl.to(at, { door: 1, duration: 1.2, ease: "sine.inOut" }, 0.25)
      .to(texts[0], { autoAlpha: 0, y: -18, duration: 0.18 }, 0.35)
      .fromTo(texts[1], { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.2 }, 1.35)
      .to(texts[1], { autoAlpha: 0, y: -18, duration: 0.16 }, 1.95)
      .to(at, { bed: 1, duration: 0.7, ease: "sine.inOut" }, 1.95)
      .fromTo(texts[2], { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.2 }, 2.5)
      .to({}, { duration: LEN - 2.7 }, 2.7);

    const go = buttons.map((el, i) => {
      const f = () => {
        const top = tent.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + (tent.offsetHeight - window.innerHeight) * STOPS[i], behavior: "smooth" });
      };
      el.addEventListener("click", f);
      return f;
    });

    // The scene changed the height of the page: bring a #link back to its place.
    const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));

    return () => {
      buttons.forEach((el, i) => el.removeEventListener("click", go[i]));
      gsap.set([...shots, ...imgs, ...texts], { clearProps: "all" });
      tent.classList.remove("tent-live");
      navBox.hidden = true;
    };
  });
})();
