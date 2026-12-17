import test from "node:test";
import assert from "node:assert/strict";
import {
  buildDisclosurePanelId,
  toggleKeyInSet,
  toggleSingleIndex,
} from "./disclosure";

test("toggleKeyInSet expands a closed key and collapses an open key without mutating input", () => {
  const initial = new Set<string>();
  const opened = toggleKeyInSet(initial, "hero-bio");
  assert.equal(initial.has("hero-bio"), false);
  assert.equal(opened.has("hero-bio"), true);

  const openedSecond = toggleKeyInSet(opened, "project-1");
  assert.equal(openedSecond.has("hero-bio"), true);
  assert.equal(openedSecond.has("project-1"), true);

  const closedFirst = toggleKeyInSet(openedSecond, "hero-bio");
  assert.equal(closedFirst.has("hero-bio"), false);
  assert.equal(closedFirst.has("project-1"), true);
});

test("toggleSingleIndex opens a closed index, switches between indices, and closes active index", () => {
  assert.equal(toggleSingleIndex(null, 0), 0);
  assert.equal(toggleSingleIndex(0, 2), 2);
  assert.equal(toggleSingleIndex(2, 2), null);
});

test("buildDisclosurePanelId creates stable, HTML-safe panel IDs", () => {
  assert.equal(
    buildDisclosurePanelId("section", "FEATURED WORK"),
    "section-featured-work"
  );
  assert.equal(
    buildDisclosurePanelId("project", "Reliablz — Digital Studio & Tools"),
    "project-reliablz-digital-studio-tools"
  );
  assert.equal(buildDisclosurePanelId("item", "!!!"), "item-panel");
});
