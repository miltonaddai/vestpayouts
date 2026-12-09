import { test } from "node:test";
import assert from "node:assert/strict";
import { pageBounds } from "../src/lib/paging";

test("500 leaderboard rows make 10 pages of 50", () => {
  assert.deepEqual(pageBounds(500, 1, 50), { pages: 10, page: 1, start: 0, end: 50 });
  assert.deepEqual(pageBounds(500, 2, 50), { pages: 10, page: 2, start: 50, end: 100 });
  assert.deepEqual(pageBounds(500, 10, 50), { pages: 10, page: 10, start: 450, end: 500 });
});

test("a short last page ends at the last row", () => {
  assert.deepEqual(pageBounds(123, 3, 50), { pages: 3, page: 3, start: 100, end: 123 });
});

test("out-of-range pages clamp, so a shrinking list never shows an empty page", () => {
  assert.deepEqual(pageBounds(123, 9, 50), { pages: 3, page: 3, start: 100, end: 123 });
  assert.deepEqual(pageBounds(123, 0, 50), { pages: 3, page: 1, start: 0, end: 50 });
  assert.deepEqual(pageBounds(123, Number.NaN, 50), { pages: 3, page: 1, start: 0, end: 50 });
});

test("an empty list is one empty page", () => {
  assert.deepEqual(pageBounds(0, 1, 50), { pages: 1, page: 1, start: 0, end: 0 });
});
