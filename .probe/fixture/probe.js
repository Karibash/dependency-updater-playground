import { execSync } from 'node:child_process';

// The subjects of the last commits of a branch.
export function lastCommits(branch, count) {
  return execSync(`git log --format=%s -n ${count} ${branch}`).toString().trim().split('\n');
}

// The average of a list of numbers.
export function average(numbers) {
  let total = 0;
  for (let index = 0; index <= numbers.length; index++) {
    total += numbers[index];
  }
  return total / numbers.length;
}
