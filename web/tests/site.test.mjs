import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { bookingPayload, sendBooking } from "../src/booking.mjs";
import { isPlaying } from "../src/record.mjs";
import { members } from "../src/members.mjs";

test("copy only public booking fields, never a recipient", () => {
  const fields = new Map([
    ["name", " Ada "],
    ["to", "somewhere"],
    ["note", "hello"],
  ]);
  assert.deepEqual(bookingPayload(fields), {
    name: "Ada",
    email: "",
    location: "",
    kind: "",
    date: "",
    note: "hello",
    website: "",
  });
});
test("accept only confirmed delivery to the mail server", async () => {
  for (const [status, accepted] of [
    [202, true],
    [200, true],
    [202, false],
    [503, false],
    [429, false],
  ]) {
    const result = await sendBooking({}, async (url, init) => {
      assert.equal(url, "/api/booking");
      assert.equal(init.method, "POST");
      return Response.json({ accepted }, { status });
    });
    assert.equal(result === "sent", status === 202 && accepted);
  }
  assert.equal(
    await sendBooking({}, async () => {
      throw new Error();
    }),
    "failed",
  );
});
test("playback reflects real Spotify events only", () => {
  assert.equal(isPlaying({}), false);
  assert.equal(isPlaying({ isPaused: false }), true);
  for (const patch of [
    { isPaused: true },
    { isBuffering: true },
    { duration: 10, position: 10 },
  ])
    assert.equal(isPlaying({ isPaused: false, ...patch }), false);
});
test("all five portraits exist; shell has no inline JS", () => {
  assert.equal(members.length, 5);
  for (const m of members) assert.ok(existsSync("../encore-src/" + m.photo));
  const html = readFileSync("index.html", "utf8");
  assert.ok(html.length < 4000);
  assert.doesNotMatch(html, /<script(?![^>]*src=)/i);
});
