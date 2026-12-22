// Fails the Deployment Impact Analysis job when the AI review step did not review the diff.
// The review action exits 0 for a capped or unavailable reviewer, which would read as a pass.
import { appendFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2] ?? 'artifacts';
const read = (name) => {
  try {
    return readFileSync(join(dir, name), 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return '';
    throw error;
  }
};

const raw = read('gemini-code-review-verdict.json');
const verdict = raw ? JSON.parse(raw) : null;
const report = read('gemini-code-review.md');

const unreviewedReason = () => {
  if (!verdict) return 'the reviewer wrote no verdict';
  if (verdict.skipReason) return verdict.skipReason;
  if (verdict.isTruncated) return 'the diff was too large or the response was truncated';
  if (report.includes('No code changes detected.')) return 'the reviewer saw no diff';
  return null;
};

const reason = unreviewedReason();
let message = `AI review completed with verdict ${String(verdict?.llmVerdict).toUpperCase()}.`;
if (reason) {
  message = `UNREVIEWED: no complete AI review ran (${reason.replace(/\s+/g, ' ')}).`;
  console.log(`::error title=AI review did not run::${message}`);
  process.exitCode = 1;
} else if (report.includes('No reviewable code changes detected.')) {
  message = 'No reviewable files in this diff, so no AI review was needed.';
}

console.log(message);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### ${message}\n`);
