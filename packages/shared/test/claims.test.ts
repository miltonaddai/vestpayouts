import { test } from "node:test";
import assert from "node:assert/strict";
import { claimInputSchema, formatWeiAsEth } from "../src/claims";

const wallet = "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9f3e";

test("formatWeiAsEth drops trailing zeros", () => {
  assert.equal(formatWeiAsEth("48210000000000"), "0.00004821");
  assert.equal(formatWeiAsEth("10000000000000"), "0.00001");
  assert.equal(formatWeiAsEth(BigInt("1500000000000000000")), "1.5");
  assert.equal(formatWeiAsEth("2000000000000000000"), "2");
  assert.equal(formatWeiAsEth("1"), "0.000000000000000001");
  assert.equal(formatWeiAsEth("0"), "0");
});

test("claim input is trimmed and the wallet lowercased", () => {
  const r = claimInputSchema.parse({ wallet: "  0x1A2B3C4D5E6F7A8B9C0D1E2F3A4B5C6D7E8F9F3E ", display_name: "  Milton  " });
  assert.deepEqual(r, { wallet, display_name: "Milton", x_handle: "", instagram_handle: "", youtube_handle: "", tiktok_handle: "", url: "" });
});

test("X handles are accepted as @name, name or a profile link", () => {
  for (const input of ["@milton_", "milton_", "https://x.com/milton_", "https://twitter.com/milton_/status/123", "x.com/milton_"]) {
    const r = claimInputSchema.safeParse({ wallet, display_name: "M", x_handle: input });
    assert.ok(r.success, input);
    assert.equal(r.data.x_handle, "milton_", input);
  }
});

test("all four socials are parsed from handles or links", () => {
  const r = claimInputSchema.parse({
    wallet,
    display_name: "M",
    x_handle: "@milton_",
    instagram_handle: "https://www.instagram.com/milton.trades/",
    youtube_handle: "https://www.youtube.com/@MiltonTrades/videos",
    tiktok_handle: "tiktok.com/@milton.trades?lang=en",
  });
  assert.equal(r.x_handle, "milton_");
  assert.equal(r.instagram_handle, "milton.trades");
  assert.equal(r.youtube_handle, "MiltonTrades");
  assert.equal(r.tiktok_handle, "milton.trades");
});

test("socials default to empty", () => {
  const r = claimInputSchema.parse({ wallet, display_name: "M" });
  assert.deepEqual([r.x_handle, r.instagram_handle, r.youtube_handle, r.tiktok_handle], ["", "", "", ""]);
});

test("bad claim input is rejected with readable messages", () => {
  const cases: [Record<string, unknown>, RegExp][] = [
    [{ wallet: "0x123", display_name: "M" }, /full 0x address/],
    [{ wallet, display_name: "   " }, /Add a display name/],
    [{ wallet, display_name: "x".repeat(61) }, /60 characters/],
    [{ wallet, display_name: "M", x_handle: "has space" }, /X handle/],
    [{ wallet, display_name: "M", x_handle: "a".repeat(16) }, /X handle/],
    [{ wallet, display_name: "M", instagram_handle: "two..dots" }, /Instagram handle/],
    [{ wallet, display_name: "M", youtube_handle: "ab" }, /YouTube handle/],
    [{ wallet, display_name: "M", tiktok_handle: "ends.with." }, /TikTok handle/],
    // A link to the wrong network isn't reduced to a handle, so it fails instead of saving junk.
    [{ wallet, display_name: "M", tiktok_handle: "https://www.instagram.com/milton" }, /TikTok handle/],
    [{ wallet, display_name: "M", url: "javascript:alert(1)" }, /https:\/\//],
    [{ wallet, display_name: "M", url: "ftp://example.com" }, /https:\/\//],
  ];
  for (const [input, expected] of cases) {
    const r = claimInputSchema.safeParse(input);
    assert.equal(r.success, false, JSON.stringify(input));
    assert.match(r.error!.issues.map((i) => i.message).join(" "), expected);
  }
});

test("links must be http(s)", () => {
  const r = claimInputSchema.parse({ wallet, display_name: "M", url: " https://example.com/me " });
  assert.equal(r.url, "https://example.com/me");
});
