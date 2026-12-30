import fs from "node:fs";

// Sharpened: guilty admission, one concrete jam, punchline on the last word.
const excuse =
  "I saw your wave in the side mirror while the fare box choked on a crumpled dollar, and I kept the doors shut because a wave is not a fare.";

const entry = excuse.trim();
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`Excuse must be 1 to 280 characters, got ${entry.length}`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
process.exit(0);
