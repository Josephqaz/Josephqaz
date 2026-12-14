import assert from "node:assert/strict";
import { parseAtomEntries, renderNotesList, replaceNotesBlock } from "./update-notes.mjs";

const sampleXml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <title>Nota &amp; prueba</title>
    <link href="https://josephqaz.dev/notas/uno/" />
    <published>2026-12-01T00:00:00Z</published>
  </entry>
  <entry>
    <title>Incomplete entry without link</title>
    <published>2026-11-01T00:00:00Z</published>
  </entry>
  <entry>
    <title>Segunda nota</title>
    <link href="https://josephqaz.dev/notas/dos/" />
    <updated>2026-10-23T00:00:00Z</updated>
  </entry>
</feed>`;

const entries = parseAtomEntries(sampleXml, 2);
assert.equal(entries.length, 2);
assert.deepEqual(entries[0], {
  title: "Nota & prueba",
  href: "https://josephqaz.dev/notas/uno/",
  date: "2026-12-01",
});
assert.equal(entries[1].date, "2026-10-23");

const list = renderNotesList(entries);
const doc = "Header\n<!-- NOTES:START -->\nold\n<!-- NOTES:END -->\nFooter\n";
const updated = replaceNotesBlock(doc, list);
assert.match(updated, /\[Nota & prueba\]\(https:\/\/josephqaz\.dev\/notas\/uno\/\) \(`2026-12-01`\)/);
assert.doesNotMatch(updated, /\nold\n/);

assert.throws(() => replaceNotesBlock("no markers here", list), /Missing or malformed/);

console.log("update-notes.test.mjs: all assertions passed");
