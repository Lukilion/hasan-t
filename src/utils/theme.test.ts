import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_THEME,
  RELIABLZ_THEME_STORAGE_KEY,
  THEME_INIT_SCRIPT,
  getNextTheme,
  resolveStoredTheme,
} from "./theme";

test("defaults to dark mode when storage is empty or invalid", () => {
  assert.equal(DEFAULT_THEME, "dark");
  assert.equal(resolveStoredTheme(null), "dark");
  assert.equal(resolveStoredTheme(undefined), "dark");
  assert.equal(resolveStoredTheme(""), "dark");
  assert.equal(resolveStoredTheme("system"), "dark");
  assert.equal(resolveStoredTheme("dark"), "dark");
});

test("resolves light mode only when explicitly stored as light", () => {
  assert.equal(resolveStoredTheme("light"), "light");
});

test("getNextTheme toggles cleanly between dark and light", () => {
  assert.equal(getNextTheme("dark"), "light");
  assert.equal(getNextTheme("light"), "dark");
});

test("uses the brand.reliablzz.com storage key and init script references it", () => {
  assert.equal(RELIABLZ_THEME_STORAGE_KEY, "reliablz-brand-hub-theme");
  assert.ok(THEME_INIT_SCRIPT.includes(RELIABLZ_THEME_STORAGE_KEY));
  assert.ok(THEME_INIT_SCRIPT.includes("data-theme"));
});
