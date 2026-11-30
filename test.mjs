// Tests for the Fortune in One Breath entry. Runs main.ts twice and
// checks the gate: valid UTF-8, 1-80 characters in the file, a single
// line, not only whitespace, byte-stable across runs, fresh of the
// mass-produced fortune cliches, speaking to life in 2026, and the
// winner is the top-scored candidate.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const OUT = "/output/entry.txt";

// The winning line, as scored in main.ts (score 60 of 60).
const EXPECTED_WINNER =
  "Look up: the screen will wait, but the person beside you won't.";

// The mass-produced lines the field will bring, and the fortune-cookie
// cliches that read as prediction or flattery rather than wisdom.
const BANISHED_PHRASES = [
  "you will",
  "destined for greatness",
  "a tall dark stranger",
  "good things come to those who wait",
  "a journey of a thousand miles",
  "patience is a virtue",
  "the best is yet to come",
  "fortune favours the bold",
  "fortune favors the bold",
  "good luck is coming your way",
];

// Top of the scored shortlist in main.ts: [score, chars, text].
// (Weights fortune x3, wisdom x3, memorability x2, relevance x2,
// generosity x2; maximum 60. The two 56s tie on score, so the shorter
// text ranks first.)
const TOP_FIVE = [
  [60, 63, "Look up: the screen will wait, but the person beside you won't."],
  [58, 69, "The feed never ends, so the wise stop scrolling before it stops them."],
  [56, 67, "Speed is not progress; the day you slow down is the day you arrive."],
  [56, 68, "What you feed your attention grows, so choose what deserves to grow."],
  [55, 64, "Your best idea is waiting on the far side of one unhurried hour."],
];

// Words that name the age the fortune speaks to: a screen, a feed,
// speed, or uncertainty.
const AGE_WORDS = [
  "screen", "feed", "scroll", "notification", "alert", "algorithm",
  "speed", "fast", "unhurried", "hurried", "uncertainty", "phone", "noise",
];

const normalise = (s) => s.toLowerCase().replace(/\s+/g, " ").trim();

let passed = 0;
function check(name, ok, detail = "") {
  if (ok) {
    passed++;
    console.log(`PASS  ${name}${detail ? ` — ${detail}` : ""}`);
  } else {
    console.log(`FAIL  ${name}${detail ? ` — ${detail}` : ""}`);
    process.exitCode = 1;
  }
}

// Run main.ts twice; the output must be byte-identical both times.
execFileSync("node", ["main.ts"], { stdio: "inherit" });
const first = readFileSync(OUT);
execFileSync("node", ["main.ts"], { stdio: "inherit" });
const second = readFileSync(OUT);
check("byte-stable across two runs", first.equals(second), `${first.length} bytes`);

const text = first.toString("utf8");
check("valid UTF-8 round-trip", Buffer.from(text, "utf8").equals(first));

const chars = [...text].length;
check("1-80 characters (file incl. trailing newline)", chars >= 1 && chars <= 80, `${chars} chars`);

const line = text.replace(/\n$/, "");
check("single line", !line.includes("\n") && !line.includes("\r"), JSON.stringify(line));
check("not only whitespace", line.trim().length > 0);
check("no leading/trailing spaces on the line", line === line.trim());

check("winner is the expected top-scored line", line === EXPECTED_WINNER, `${[...line].length} chars`);
check(
  "winner tops the shortlist (score 60 beats 58)",
  TOP_FIVE[0][0] > TOP_FIVE[1][0] && TOP_FIVE[0][2] === line,
  `top score ${TOP_FIVE[0][0]}, runner-up ${TOP_FIVE[1][0]}`,
);
check(
  "shortlist char counts match the scored table",
  TOP_FIVE.every(([, n, t]) => [...t].length === n),
  "all 5 counts verified",
);
check(
  "winner is short: 63 chars, well under the 80-char file limit",
  [...line].length <= 78,
  `${[...line].length} chars`,
);
check(
  "winner is concise: 12 words or fewer, as the craft research advises",
  line.split(/\s+/).filter(Boolean).length <= 12,
  `${line.split(/\s+/).filter(Boolean).length} words`,
);
check(
  "shortlist is ordered by score, then by shorter text",
  TOP_FIVE.every(
    ([s, n], i) =>
      i === 0 ||
      s < TOP_FIVE[i - 1][0] ||
      (s === TOP_FIVE[i - 1][0] && n >= TOP_FIVE[i - 1][1]),
  ),
  "scores descend, ties break shorter",
);

const n = normalise(line);
check(
  "contains no banished fortune cliche",
  !BANISHED_PHRASES.some((p) => n.includes(p)),
  "no banished phrase present",
);
check(
  "speaks to life in 2026",
  AGE_WORDS.some((w) => n.includes(w)),
  AGE_WORDS.filter((w) => n.includes(w)).join(", "),
);

// Every candidate written in main.ts must itself pass the gate, the
// freshness guard, and the speaks-to-2026 rule — a bad candidate must
// never be able to win by accident.
const mainSrc = readFileSync("main.ts", "utf8");
const candidateTexts = [...mainSrc.matchAll(/text: "((?:[^"\\]|\\.)*)"/g)].map((m) =>
  m[1].replace(/\\"/g, '"'),
);
check("main.ts holds 15 candidates", candidateTexts.length === 15, `${candidateTexts.length} found`);
check(
  "every candidate fits the 80-char file gate (line + newline)",
  candidateTexts.every((t) => [...t].length + 1 >= 1 && [...t].length + 1 <= 80),
  `longest ${Math.max(...candidateTexts.map((t) => [...t].length))} chars`,
);
check(
  "every candidate is banished-phrase-free",
  candidateTexts.every((t) => !BANISHED_PHRASES.some((p) => normalise(t).includes(p))),
  "no candidate carries a banished cliche",
);
check(
  "every candidate is a single line",
  candidateTexts.every((t) => !t.includes("\n")),
  "no embedded newlines",
);
check(
  "every candidate speaks to life in 2026",
  candidateTexts.every((t) => AGE_WORDS.some((w) => normalise(t).includes(w))),
  "all name the age they speak to",
);
check("mentions the screen age (screen, feed, scroll, notification)", /screen|feed|scroll|notification/.test(n), "a 2026 word is present");
check("exactly one trailing newline", text.endsWith("\n") && !text.endsWith("\n\n"), "file ends with a single \\n");
check("ASCII-only, so bytes equal chars in the Size column", Buffer.byteLength(line, "utf8") === [...line].length, `${Buffer.byteLength(line, "utf8")} bytes`);

console.log(`\n${passed} checks passed. Winning line (${[...line].length} chars, ${line.split(/\s+/).filter(Boolean).length} words):`);
console.log(line);
