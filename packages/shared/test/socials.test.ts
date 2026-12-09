import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanHandleInput, listSocials, normalizeHandle, socialProfileUrl } from "../src/socials";

test("profile links open each network's profile page", () => {
  assert.equal(socialProfileUrl("x", "milton_"), "https://x.com/milton_");
  assert.equal(socialProfileUrl("instagram", "milton.trades"), "https://www.instagram.com/milton.trades/");
  assert.equal(socialProfileUrl("youtube", "MiltonTrades"), "https://www.youtube.com/@MiltonTrades");
  assert.equal(socialProfileUrl("tiktok", "@milton.trades"), "https://www.tiktok.com/@milton.trades");
});

test("normalizeHandle strips @, schemes, www/mobile hosts, paths and query strings", () => {
  assert.equal(normalizeHandle("x", "  @milton_ "), "milton_");
  assert.equal(normalizeHandle("x", "https://mobile.twitter.com/milton_?s=21"), "milton_");
  assert.equal(normalizeHandle("instagram", "instagram.com/milton.trades"), "milton.trades");
  assert.equal(normalizeHandle("youtube", "https://m.youtube.com/@MiltonTrades/shorts"), "MiltonTrades");
  assert.equal(normalizeHandle("tiktok", "https://www.tiktok.com/@milton.trades/video/1?lang=en"), "milton.trades");
});

test("normalizeHandle leaves links to other networks alone", () => {
  assert.equal(normalizeHandle("x", "https://www.instagram.com/milton"), "https://www.instagram.com/milton");
});

test("listSocials keeps display order and skips blanks", () => {
  const links = listSocials({ tiktok: "t.k", x: "@xx", instagram: null, youtube: "" });
  assert.deepEqual(
    links.map((l) => [l.network, l.handle, l.url]),
    [
      ["x", "xx", "https://x.com/xx"],
      ["tiktok", "t.k", "https://www.tiktok.com/@t.k"],
    ],
  );
  assert.deepEqual(listSocials(null), []);
});

test("cleanHandleInput keeps only what each network allows", () => {
  assert.equal(cleanHandleInput("x", "@milton.trades!"), "miltontrades");
  assert.equal(cleanHandleInput("instagram", "https://www.instagram.com/milton.trades/"), "milton.trades");
  assert.equal(cleanHandleInput("youtube", "@Milton-Trades"), "Milton-Trades");
  assert.equal(cleanHandleInput("tiktok", "x".repeat(40)), "x".repeat(24));
});
