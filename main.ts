// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// A compact, repeatable formula (<=280 chars) applied beat by beat to
// "I Let My AI Farm a Testnet While I Slept". Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const formula =
  "HOOK 0-2s: alarm 06:00, wallet +$41; 'My AI farmed while I slept.' CAP: word-by-word, yellow bold, low, highlight $/times. BEATS: 2-8 moves 02:00/03:30/05:00; 8-20 fail; 20-28 balance; 28-30 'Did it sell?' TOOLS: ElevenLabs+CapCut, 9:16. SERIES: same hook/caps, new Q nightly.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(formula);
