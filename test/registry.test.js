const assert = require('node:assert/strict');
const { test } = require('node:test');

// Stands in for a check that depends on something outside the repository, to try what
// dependency-updater does with a failure that has nothing to do with an update: in the
// checks of the pull request of one branch, the first two attempts of a run fail.
const BRANCH = 'renovate/semver-v7.8.6';

test('the registry answers', () => {
  const attempt = Number(process.env.GITHUB_RUN_ATTEMPT ?? '0');
  const down = process.env.GITHUB_HEAD_REF === BRANCH && 1 <= attempt && attempt <= 2;
  assert.equal(down, false, `ECONNRESET: the registry did not answer (attempt ${attempt})`);
});
