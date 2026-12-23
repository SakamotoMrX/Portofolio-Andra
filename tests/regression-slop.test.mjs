import fs from "node:fs";
import assert from "node:assert/strict";

const read = (p) => fs.readFileSync(p, "utf8");
const ok = (file, needle, label) => {
  assert.ok(read(file).includes(needle), `${label} missing in ${file}`);
  console.log(`PASS ${label}`);
};
const none = (file, needle, label) => {
  assert.ok(!read(file).includes(needle), `${label} found in ${file}`);
  console.log(`PASS ${label}`);
};

const page = "app/(root)/page.jsx";
const css = "app/globals.css";

const yard = "components/yard.mjs";

// page: the container yard
ok(page, 'className="stack"', "page: the containers");
ok(page, "Selected work", "page: work heading");
ok(page, "certs/", "page: certificates shown");
ok("components/site.jsx", "ping(", "shared: live reachability check");
ok(page, 'href="/projects"', "page: the way to the work page");
ok("app/projects/page.jsx", "<Unit", "work: every site is a container");
none(page, "font-mono", "page: no monospace");
none(page, "padStart", "page: no index numbering");

// every listed project has its screenshot and a destination
const projects = JSON.parse(read("json/data.json")).Projects.filter((p) => p.show);
assert.ok(projects.length >= 4, "at least four projects");
for (const p of projects) {
  assert.ok(p.preview.startsWith("https://"), `${p.slug}: preview url`);
  assert.ok(fs.existsSync(`public${p.thumbnail}`), `${p.slug}: thumbnail file`);
}
console.log(`PASS data: ${projects.length} projects with preview and thumbnail`);

// layout: nothing between the visitor and the page
ok("app/layout.jsx", "ReducedMotionProvider", "layout: ReducedMotionProvider");
none("app/layout.jsx", "LoadingProvider", "layout: no blocking loader");
none("app/layout.jsx", "SmoothScrollProvider", "layout: native scrolling");

// globals: tokens and accessibility queries
ok(css, "--font-sans", "globals: type stack");
ok(css, "prefers-reduced-motion", "globals: reduced motion");
ok(css, "prefers-contrast", "globals: more contrast");
none(css, "linear-gradient(135deg, #", "globals: no decorative gradients added");

// server pages call paint(), so it can't live in a client module
none("data/paint.mjs", "use client", "paint: callable from the server");

// motion: the crane, the doors, the routes, the water
ok(page, "yard(", "motion: started on the home page");
ok(css, "@keyframes land", "opening: containers land");
ok(yard, "a.finish()", "opening: one click, key or scroll skips it");
ok(yard, "prefers-reduced-motion", "motion: script respects reduced motion");
ok(css, "animation-timeline: view()", "phone: containers arrive on scroll");
ok(css, "@property --go", "routes: one number moves the load, the line and the stops");
ok(yard, "IntersectionObserver", "motion: runs only on screen");
ok(page, 'className="water"', "water: under the quay");

console.log("\nAll regression invariants PASS");
