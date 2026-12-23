// Copyright (C) 2025 Andra (SakamotoMrX)
// everything on the home page that moves and needs script: skipping the opening, the crane's swing, doors, routes, water.
// The page is complete without it; with reduced motion only one still frame of the water is drawn.

export default function yard(home) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const off = new AbortController();
  const on = (el, names, fn) => names.split(" ").forEach((n) => el.addEventListener(n, fn, { passive: true, signal: off.signal }));
  const undo = [() => off.abort(), water(home, on, still)];
  if (!still) undo.push(watch(home), swing(home, on));

  // the first click, key or scroll sets every container down at once
  on(window, "pointerdown keydown wheel touchmove", () => {
    home.querySelector(".hero").getAnimations({ subtree: true }).forEach((a) => {
      if (["land", "lower", "travel"].includes(a.animationName)) a.finish();
    });
  });
  return () => undo.forEach((fn) => fn());
}

// doors open once, when their container is on screen; routes run only while they are
function watch(home) {
  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        const door = target.matches(".shot");
        if (isIntersecting || !door) target.dataset.seen = isIntersecting ? "yes" : "no";
        if (isIntersecting && door) seen.unobserve(target);
      }),
    { threshold: 0.35 },
  );
  const all = home.querySelectorAll(".bay .shot, .route");
  all.forEach((el) => {
    el.dataset.seen = "no";
    seen.observe(el);
  });
  return () => {
    seen.disconnect();
    all.forEach((el) => delete el.dataset.seen);
  };
}

// the container still on the hook swings when the page is scrolled or the pointer pushes it
function swing(home, on) {
  const load = home.querySelector(".hanging");
  let angle = 0, speed = 0, frame = 0, y = scrollY;
  const step = () => {
    speed = (speed - angle * 0.012) * 0.975;
    angle += speed;
    const rest = Math.abs(angle) + Math.abs(speed) < 0.01;
    load.style.rotate = rest ? "" : `${angle.toFixed(3)}deg`;
    frame = rest ? 0 : requestAnimationFrame(step);
  };
  const push = (force) => {
    if (innerWidth <= 760) return; // a phone has no crane
    speed = Math.max(-0.35, Math.min(0.35, speed + force));
    frame ||= requestAnimationFrame(step);
  };
  on(window, "scroll", () => {
    if (scrollY < innerHeight) push((scrollY - y) * 0.0012);
    y = scrollY;
  });
  on(load, "pointerenter", (e) => push(e.clientX < load.getBoundingClientRect().left + load.offsetWidth / 2 ? -0.22 : 0.22));
  return () => {
    cancelAnimationFrame(frame);
    load.style.rotate = "";
  };
}

// the yard upside down in the harbour: each container's own colour, in lines that ride the swell
function water(home, on, still) {
  const canvas = home.querySelector(".water");
  const ctx = canvas.getContext("2d");
  let boxes = [], rows = 0, w = 0, h = 0, frame = 0, wake = 0, px = 0, last = 0;

  const measure = () => {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // offsets, not rects: they ignore the drop that may still be running
    boxes = [...home.querySelectorAll(".stack .box")].map((el) => {
      let x = 0, bottom = el.offsetHeight;
      for (let n = el; n && n !== home; n = n.offsetParent) {
        x += n.offsetLeft;
        bottom += n.offsetTop;
      }
      return { x, bottom, w: el.offsetWidth, color: getComputedStyle(el).getPropertyValue("--side") };
    });
    const levels = [...new Set(boxes.map((b) => Math.round(b.bottom)))].sort((a, b) => b - a);
    rows = levels.length;
    boxes.forEach((b) => (b.row = levels.indexOf(Math.round(b.bottom))));
  };

  const draw = (ms) => {
    const t = ms / 1000;
    const each = rows > 4 ? 2 : 4; // a phone stacks all eight in one column
    const count = rows * each;
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round";
    for (let j = 0; j < count; j++) {
      const deep = j / count;
      const y = 10 + (h - 20) * ((j + 0.5) / count);
      const slide = Math.sin(t * 0.9 + j * 1.3) * (3 + deep * 20);
      ctx.lineWidth = (h / count) * (0.62 - deep * 0.3);
      ctx.globalAlpha = 1 - deep * 0.45;
      for (const b of boxes) {
        if (b.row !== Math.floor(j / each)) continue;
        const from = b.x + slide + deep * 14, to = b.x + b.w + slide * 0.6 - deep * 14;
        ctx.beginPath();
        for (let x = from; ; x = Math.min(x + 8, to)) {
          const d = x - px;
          const ripple = wake * 9 * Math.exp(-((d / 110) ** 2)) * Math.sin(Math.abs(d) * 0.07 - t * 7);
          ctx.lineTo(x, y + (Math.sin(x * 0.011 + t * 1.1 + j * 0.5) + Math.sin(x * 0.027 - t * 0.8 + j) * 0.6) * (2 + deep * 4) + ripple);
          if (x >= to) break;
        }
        ctx.strokeStyle = b.color;
        ctx.stroke();
      }
    }
  };

  const loop = (ms) => {
    frame = requestAnimationFrame(loop);
    if (ms - last < 30) return; // about 30 frames a second is plenty for water
    last = ms;
    wake *= 0.97;
    draw(ms);
  };

  const size = new ResizeObserver(() => {
    measure();
    draw(last);
  });
  size.observe(canvas);
  const seen = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting && !still) frame = requestAnimationFrame(loop);
  });
  seen.observe(canvas);
  on(canvas, "pointermove pointerdown", (e) => {
    px = e.clientX - canvas.getBoundingClientRect().left;
    wake = 1;
  });
  return () => {
    cancelAnimationFrame(frame);
    size.disconnect();
    seen.disconnect();
  };
}
