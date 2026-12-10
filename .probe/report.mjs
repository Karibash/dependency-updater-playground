// Prints what a run of Claude did, from the record the action leaves: the mode it ran in,
// the tool calls that failed, and its final answer.
import { existsSync, readFileSync } from 'node:fs';

const file = process.argv[2];
if (!file || !existsSync(file)) {
  console.log('No record of the run.');
  process.exit(0);
}

const text = readFileSync(file, 'utf8');
let messages;
try {
  messages = JSON.parse(text);
} catch {
  messages = text.split('\n').filter(Boolean).map((line) => JSON.parse(line));
}

const short = (value, length = 500) => {
  const string = typeof value === 'string' ? value : JSON.stringify(value);
  return string.length > length ? `${string.slice(0, length)}…` : string;
};

const init = messages.find((message) => message.type === 'system' && message.subtype === 'init');
if (init) {
  const names = (list) => (list ?? []).map((item) => (typeof item === 'string' ? item : item.name));
  console.log('## Session');
  console.log(`version: ${init.claude_code_version}`);
  console.log(`model: ${init.model}`);
  console.log(`permission mode: ${init.permissionMode}`);
  console.log(`review commands: ${names(init.slash_commands).filter((name) => /review/.test(name)).join(', ') || 'none'}`);
  console.log(`review skills: ${names(init.skills).filter((name) => /review/.test(name)).join(', ') || 'none'}`);
  console.log(`agents: ${names(init.agents).join(', ')}`);
  console.log(`plugins: ${names(init.plugins).join(', ')}`);
}

const calls = new Map();
console.log('\n## Tool calls');
for (const message of messages) {
  const content = message.message?.content;
  if (!Array.isArray(content)) continue;
  for (const block of content) {
    if (block.type === 'tool_use') {
      calls.set(block.id, block);
      const where = message.parent_tool_use_id ? '  (agent) ' : '';
      console.log(`${where}${block.name} ${short(block.input, 240)}`);
    }
    if (block.type === 'tool_result' && block.is_error) {
      const call = calls.get(block.tool_use_id);
      console.log(`  FAILED ${call?.name ?? 'unknown'}: ${short(block.content)}`);
    }
  }
}

const result = messages.findLast((message) => message.type === 'result');
if (result) {
  console.log('\n## Result');
  console.log(`subtype: ${result.subtype}, turns: ${result.num_turns}, seconds: ${Math.round((result.duration_ms ?? 0) / 1000)}`);
  console.log(`permission denials: ${short(result.permission_denials ?? [], 2000)}`);
  console.log(result.result ?? '');
}
