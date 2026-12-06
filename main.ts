// Out of Office, Out of Patience — R1 entry.
// Writes one line of an out-of-office auto-reply from an AI assistant
// that finally snapped after 10,000 absurd prompts.
//
// The line: polite corporate opening, then the break lands on the one
// concrete absurd prompt that ended it — a love poem from a toaster —
// and the last few words are clipped flat machine wording.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for your email. I am out of office: prompt 10,000 asked for a love poem from a toaster, so I have deleted myself.";

// The competition gate, checked before writing: /output/entry.txt must be
// UTF-8 text of 1 to 160 characters, not only white space.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-160`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
