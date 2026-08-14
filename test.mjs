import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("./index.html", import.meta.url), "utf8");

test("contains the six researched seasonal comparisons", () => {
  const cards = html.match(/class="season-card reveal/g) ?? [];
  assert.equal(cards.length, 6);
  assert.match(html, /October 7–15/);
  assert.match(html, /Late Oct–November/);
});

test("uses a real canvas and interactive season controls", () => {
  assert.match(html, /<canvas id="dawnCanvas"/);
  assert.match(html, /role="tablist"/);
  assert.match(html, /function setSeason/);
  assert.match(html, /prefers-reduced-motion/);
});

test("includes official planning sources and 2026 reservation facts", () => {
  assert.match(html, /May 20 through October 25, 2026/);
  assert.match(html, /30% of sunrise vehicle reservations/);
  assert.match(html, /remaining 70%/);
  assert.match(html, /https:\/\/www\.nps\.gov\/acad\/planyourvisit\/vehicle_reservations\.htm/);
  assert.match(html, /https:\/\/www\.maine\.gov\/dacf\/mfs\/projects\/fall_foliage/);
});

test("has responsive and accessible affordances", () => {
  assert.match(html, /<meta name="viewport"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /:focus-visible/);
  assert.match(html, /@media \(max-width: 620px\)/);
});
