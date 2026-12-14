import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const FEED_URL = "https://josephqaz.dev/feed.xml";
const MAX_NOTES = 5;
const START_MARKER = "<!-- NOTES:START -->";
const END_MARKER = "<!-- NOTES:END -->";
const TARGET_FILES = ["README.md", "README.es.md"];

function decodeXml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'");
}

export function parseAtomEntries(xml, limit = MAX_NOTES) {
  const entries = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;

  for (const match of xml.matchAll(entryRegex)) {
    const block = match[1];
    const title = block.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim();
    const href = block.match(/<link[^>]*href="([^"]+)"/)?.[1]?.trim();
    const dateRaw =
      block.match(/<published>([^<]+)<\/published>/)?.[1]?.trim() ??
      block.match(/<updated>([^<]+)<\/updated>/)?.[1]?.trim();

    if (!title || !href || !dateRaw) continue;
    entries.push({
      title: decodeXml(title),
      href: decodeXml(href),
      date: dateRaw.slice(0, 10),
    });

    if (entries.length >= limit) break;
  }

  return entries;
}

export function renderNotesList(entries) {
  return entries.map((e) => `- [${e.title}](${e.href}) (\`${e.date}\`)`).join("\n");
}

export function replaceNotesBlock(markdown, renderedList) {
  const startIdx = markdown.indexOf(START_MARKER);
  const endIdx = markdown.indexOf(END_MARKER);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error("Missing or malformed NOTES markers");
  }
  const before = markdown.slice(0, startIdx + START_MARKER.length);
  const after = markdown.slice(endIdx);
  return `${before}\n${renderedList}\n${after}`;
}

async function main() {
  const res = await fetch(FEED_URL, {
    headers: { "User-Agent": "Josephqaz-profile-sync/1.0" },
  });
  if (!res.ok) {
    throw new Error(`Feed request failed with HTTP ${res.status}`);
  }

  const xml = await res.text();
  const entries = parseAtomEntries(xml, MAX_NOTES);
  if (entries.length === 0) {
    throw new Error("No entries parsed from Atom feed; aborting to preserve README");
  }

  const rendered = renderNotesList(entries);
  const rootDir = resolve(fileURLToPath(new URL("..", import.meta.url)));

  for (const file of TARGET_FILES) {
    const fullPath = resolve(rootDir, file);
    const current = readFileSync(fullPath, "utf8");
    const updated = replaceNotesBlock(current, rendered);
    if (updated !== current) {
      writeFileSync(fullPath, updated, "utf8");
      console.log(`Updated ${file}`);
    } else {
      console.log(`No changes in ${file}`);
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
