// A Poem for the Last Message You Never Sent
// Writes the poem to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and prints it to stdout. Deterministic: no randomness, no dates, no network.

import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const POEM: string = `I typed it at 2 a.m., thumb hovering,
the screen gone dim against my face.
"I miss you" — then the cursor blinking,
then backspace, swallowing the words
like the dark swallowing the porch light
when you finally gave up waiting.

I know the shape of sorry by heart now:
the draft that starts "I should have—"
and stops where honesty gets expensive.
Some nights I open it just to feel
the weight of a door I never knocked on.

You'd never know. The phone stays quiet.
No delivered check, no read receipt —
just my thumbprint on a darkened screen,
the only witness to what was never sent.
And still, somewhere, a version of me
pressed send — and somewhere, a version of you
answered. I keep that one alive
in the small blue glow of the unsent.
`;

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, POEM, "utf8");
chmodSync(outPath, 0o644);
process.stdout.write(POEM);
