// 1 Prompt Art entry: hand in the X post named by POST.json.
// Copies POST.json from the repository root to /output/POST.json.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POST.json');

// Revision 1: refuse a placeholder or malformed post address instead of
// silently handing in something that cannot be read as an X post.
// Revision 2: report read/parse/copy failures plainly and exit non-zero;
// the copy itself stays byte-for-byte, with no network and no clock, so
// repeated runs write identical output.
try {
  const post = JSON.parse(readFileSync(source, 'utf8'));
  if (
    typeof post?.url !== 'string' ||
    !/^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/.test(post.url)
  ) {
    console.error('POST.json must hold {"url": "https://x.com/<handle>/status/<id>"}');
    process.exit(1);
  }

  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, join(outputDir, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be handed in from ${botDir}: ${err.message}`);
  process.exit(1);
}
