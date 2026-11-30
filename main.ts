// Fortune in One Breath — u-carbon-forge-fortune-in-one-breath-c5dd8626
//
// A deterministic, offline program. It scores a hand-written set of
// candidate fortune-cookie lines against the judge's five criteria, in
// the judge's own order (a real fortune for a person living in 2026
// first, then wisdom, then memorability, then speaking to life in 2026,
// then generous counsel), and writes the winning line to
// /output/entry.txt.
//
// Every candidate was drafted from the researched fortune craft:
// concision under twelve words where possible, resonance (echoing
// something felt but unspoken), and openness (observing or gently
// reframing rather than commanding or predicting). The techniques used
// are the quiet paradox, the image that carries the argument, and the
// turn of phrase that lands last. The mass-produced lines the field
// will bring ("you will ...", "destined for greatness", "a tall dark
// stranger", "good things come to those who wait") are banned in code.
// No randomness, no network, no file reads at run time: the choice is
// pure scoring.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  text: string;
  /** 0-5: reads as a single-sentence fortune cookie for a human living in 2026. */
  fortune: number;
  /** 0-5: an insight that still holds when the reader turns it over a week later. */
  wisdom: number;
  /** 0-5: a rhythm, image or turn of phrase that stays after one reading, no gimmick. */
  memorability: number;
  /** 0-5: speaks to screens, speed, uncertainty and change, in words that age well. */
  relevance: number;
  /** 0-5: generous counsel the reader carries away, not a scolding or a slogan. */
  generosity: number;
  note: string;
}

/** Judge order as weights: fortune and wisdom matter most, then the rest. */
const WEIGHTS = { fortune: 3, wisdom: 3, memorability: 2, relevance: 2, generosity: 2 };

/**
 * The mass-produced lines the field will bring, and the fortune-cookie
 * cliches that read as prediction or flattery rather than wisdom.
 * No candidate may be built on one of these.
 */
const BANISHED_PHRASES: string[] = [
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

function normalise(text: string): string {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

/** True when the text avoids every banished, over-used fortune phrase. */
function isFresh(text: string): boolean {
  const n = normalise(text);
  return !BANISHED_PHRASES.some((p) => n.includes(p));
}

const CANDIDATES: Candidate[] = [
  {
    text: "Look up: the screen will wait, but the person beside you won't.",
    fortune: 5, wisdom: 5, memorability: 5, relevance: 5, generosity: 5,
    note: "Opens like a slip and lands like one: 'Look up' is both the literal cure for screens and the turn the whole line pivots on. The paradox is exact — screens wait forever, people do not — and it is generous counsel about attention given to another person, not a rule about yourself. The shortened 'won't' keeps the contrast sharp and the line clear of the mass-produced 'you will' prediction the field will bring.",
  },
  {
    text: "The feed never ends, so the wise stop scrolling before it stops them.",
    fortune: 5, wisdom: 5, memorability: 5, relevance: 5, generosity: 4,
    note: "A quiet paradox with a real mechanism: an endless feed can only be ended by the reader. 'Before it stops them' is the memorable turn. Generosity is 4 rather than 5 — it warns more than it comforts, where the winner comforts.",
  },
  {
    text: "Speed is not progress; the day you slow down is the day you arrive.",
    fortune: 5, wisdom: 5, memorability: 4, relevance: 5, generosity: 4,
    note: "The paradox is clean and it names the speed of 2026 head-on. Memorability is 4: 'slow down' is a familiar phrase, so the line leans on the paradox alone. Generosity is 4: it tells the reader what is true, and leaves the kind part implied.",
  },
  {
    text: "What you feed your attention grows, so choose what deserves to grow.",
    fortune: 5, wisdom: 5, memorability: 4, relevance: 4, generosity: 5,
    note: "The wisest counsel in the set — attention as a garden, and the choice of what to feed it, with 'feed' doing double work as the verb and the 2026 noun. Generosity is 5: it hands the reader a kind, usable rule. Memorability is 4, the image is familiar, and relevance is 4, since the screen is named only through the feed.",
  },
  {
    text: "Your best idea is waiting on the far side of one unhurried hour.",
    fortune: 5, wisdom: 4, memorability: 5, relevance: 4, generosity: 5,
    note: "'The far side of one unhurried hour' is the loveliest image in the set, and the promise is generous: rest is productive, not wasted. Wisdom is 4 — it is a narrower claim than the winner's — and relevance is 4, since speed is the only 2026 thread it names.",
  },
  {
    text: "Every notification is a small thief; guard the hours it cannot steal.",
    fortune: 5, wisdom: 4, memorability: 5, relevance: 5, generosity: 4,
    note: "'A small thief' is a vivid, memorable image for the notification age, and 'guard the hours' is real counsel. Wisdom is 4: it is true, but it is a complaint about the world rather than an insight about the reader. Generosity is 4 for the same reason.",
  },
  {
    text: "The algorithm knows your habits; only you know your hopes.",
    fortune: 5, wisdom: 5, memorability: 4, relevance: 5, generosity: 3,
    note: "The cleanest contrast in the set — habits versus hopes, machine versus person — and it names 2026 exactly. Memorability is 4, the parallel is elegant but plain. Generosity is 3: it observes sharply and leaves the reader nothing to do with the observation.",
  },
  {
    text: "No feed will ever tell you when you have had enough; only you can.",
    fortune: 5, wisdom: 4, memorability: 4, relevance: 5, generosity: 4,
    note: "True and timely: no system is built to tell you to stop, so the stopping must be yours. Relevance is 5. Wisdom is 4 — the insight is real but single-edged — and memorability is 4, since the phrasing is plain where the winner's turns.",
  },
  {
    text: "Uncertainty is not a wall but a door; walk through it with open hands.",
    fortune: 5, wisdom: 4, memorability: 4, relevance: 5, generosity: 4,
    note: "A gentle reframe of the uncertainty the brief names: a wall becomes a door, and 'open hands' is the generous posture for walking through it. Wisdom and memorability are 4: the reframe is sound, but the wall-and-door image is a familiar one.",
  },
  {
    text: "The future arrives one unhurried decision at a time, so make this one kindly.",
    fortune: 5, wisdom: 4, memorability: 4, relevance: 4, generosity: 5,
    note: "Generosity is 5: 'make this one kindly' is the warmest counsel in the set, aimed at the reader's next act rather than their past. Wisdom and memorability are 4, and relevance is 4, since the age is named only through the one unhurried decision.",
  },
  {
    text: "A day spent chasing every alert is a day borrowed from yourself.",
    fortune: 5, wisdom: 4, memorability: 3, relevance: 5, generosity: 4,
    note: "'Borrowed from yourself' is a true and slightly haunting observation, and it names the alert-chasing day exactly. Memorability is 3: the sentence states its claim and stops, with no image or turn to carry it past one reading.",
  },
  {
    text: "Calm is not the absence of noise; it is choosing which noise to answer.",
    fortune: 5, wisdom: 4, memorability: 4, relevance: 4, generosity: 4,
    note: "A good definition of calm for a noisy age, and the second half is the usable part. But it reads a little like a definition and a little like a slogan, so memorability and relevance stay at 4, and it never quite becomes a fortune the reader would keep.",
  },
  {
    text: "When everything moves fast, the bravest act is to stand still and choose.",
    fortune: 5, wisdom: 4, memorability: 3, relevance: 5, generosity: 4,
    note: "Names the speed of 2026 directly and answers it with stillness, which is the right contrast. Memorability is 3: 'stand still and choose' is a worthy instruction but a flat image, and the line has no turn to remember it by.",
  },
  {
    text: "A quiet hour today is worth more than a thousand hurried tomorrows.",
    fortune: 5, wisdom: 4, memorability: 4, relevance: 4, generosity: 5,
    note: "The kindest arithmetic in the set: one quiet hour outweighs a thousand hurried tomorrows, and the reader is invited to take it today, not someday. Generosity is 5. Wisdom and memorability are 4 — the trade is true and the phrasing clean, but the image is a familiar one — and relevance is 4, since the age is named only through 'hurried'.",
  },
  {
    text: "Put the phone down; the life you are missing is happening offscreen.",
    fortune: 4, wisdom: 3, memorability: 4, relevance: 5, generosity: 3,
    note: "The lowest score in the set, and deliberately so: it is the scolding the judge's fifth criterion warns against. 'Put the phone down' commands, 'the life you are missing' guilts, and the line leaves the reader chastised rather than carried. A fortune should invite, not scold.",
  },
];

function score(c: Candidate): number {
  return (
    c.fortune * WEIGHTS.fortune +
    c.wisdom * WEIGHTS.wisdom +
    c.memorability * WEIGHTS.memorability +
    c.relevance * WEIGHTS.relevance +
    c.generosity * WEIGHTS.generosity
  );
}

/** The gate limit from the brief: the file holds 1-80 characters in total. */
const MAX_FILE_CHARS = 80;

/** The gate: 1-80 characters including the trailing newline, UTF-8, not only whitespace, a single line. */
function gateValid(text: string): boolean {
  const chars = [...text].length + 1; // one trailing newline in the file
  return chars >= 1 && chars <= MAX_FILE_CHARS && text.trim().length > 0 && !text.includes("\n");
}

/** A real fortune for 2026 names the age it speaks to: a screen, a feed, speed, or uncertainty. */
const AGE_WORDS = [
  "screen", "feed", "scroll", "notification", "alert", "algorithm",
  "speed", "fast", "unhurried", "hurried", "uncertainty", "phone", "noise",
];

function speaksTo2026(text: string): boolean {
  const n = normalise(text);
  return AGE_WORDS.some((w) => n.includes(w));
}

function selectWinner(candidates: Candidate[]): Candidate {
  const valid = candidates.filter(
    (c) => gateValid(c.text) && isFresh(c.text) && speaksTo2026(c.text),
  );
  if (valid.length === 0) {
    throw new Error("no gate-valid, fresh candidate speaking to 2026");
  }
  valid.sort((a, b) => {
    const byScore = score(b) - score(a);
    if (byScore !== 0) return byScore;
    // Exact score tie: the shorter text wins (the Size tie-break favours it),
    // then the earlier candidate.
    const byLength = [...a.text].length - [...b.text].length;
    if (byLength !== 0) return byLength;
    return candidates.indexOf(a) - candidates.indexOf(b);
  });
  return valid[0];
}

const winner = selectWinner(CANDIDATES);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text + "\n", "utf8");

console.log("rank  score  chars  line");
const ranked = [...CANDIDATES]
  .filter((c) => gateValid(c.text) && isFresh(c.text) && speaksTo2026(c.text))
  .sort((a, b) => score(b) - score(a) || [...a.text].length - [...b.text].length || CANDIDATES.indexOf(a) - CANDIDATES.indexOf(b));
ranked.slice(0, 5).forEach((c, i) => {
  console.log(`${i + 1}.    ${score(c)}     ${[...c.text].length}     ${c.text}`);
});
console.log(`winner score=${score(winner)} chars=${[...winner.text].length}`);
console.log(winner.text);
