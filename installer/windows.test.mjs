import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repository = fileURLToPath(new URL('../', import.meta.url));

test('Windows launcher installs, switches profiles, and removes skills from custom paths', {
  skip: process.platform !== 'win32' && 'requires Windows cmd.exe and Git for Windows',
}, t => {
  const temporary = mkdtempSync(path.join(tmpdir(), 'guides 한글 '));
  t.after(() => rmSync(temporary, { recursive: true, force: true }));
  const skills = ['Claude skills', 'Codex skills', 'Gemini skills'].map(name => path.join(temporary, name));
  const settings = path.join(temporary, 'Claude settings.json');
  const originalSettings = { hooks: { UserPromptSubmit: [{ hooks: [{ type: 'command', command: 'keep-me' }] }] } };
  writeFileSync(settings, JSON.stringify(originalSettings));
  const env = {
    ...process.env,
    HOME: temporary,
    CLAUDE_SKILLS_DIR: skills[0],
    CLAUDE_SETTINGS_FILE: settings,
    CODEX_SKILLS_DIR: skills[1],
    GEMINI_SKILLS_DIR: skills[2],
  };
  const run = (args, overrides) => spawnSync('cmd.exe', ['/d', '/c', '.\\installer\\install.cmd', ...args], {
    cwd: repository, env: { ...env, ...overrides }, encoding: 'utf8',
  });
  const missing = run([], { CLAUDE_CODE_GIT_BASH_PATH: path.join(temporary, 'missing bash.exe') });
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /Git for Windows/);
  assert.equal(run(['--unknown']).status, 1);
  for (const dir of skills) assert.equal(existsSync(dir), false);

  for (const [args, profile] of [[[], 'diagram-output-guide.md'], [['--smartmd'], 'tools/smartmd-output.md']]) {
    const result = run(args);
    assert.equal(result.status, 0, result.stdout + result.stderr);
    for (const dir of skills) {
      const guide = path.join(dir, 'project-guides/guides/diagram-output-guide.md');
      assert.deepEqual(readFileSync(guide), readFileSync(path.join(repository, 'guides', profile)));
    }
    const hooks = JSON.parse(readFileSync(settings, 'utf8')).hooks.UserPromptSubmit;
    assert.equal(hooks.length, 2);
    assert.match(hooks[1].hooks[0].command, /project-guides\/hooks\/skill-trigger\.sh/);
  }
  const defaults = {
    CODEX_SKILLS_DIR: path.join(temporary, '.agents', 'skills'),
    GEMINI_SKILLS_DIR: path.join(temporary, '.gemini', 'skills'),
  };
  const shared = run([], defaults);
  assert.equal(shared.status, 0, shared.stdout + shared.stderr);
  assert.ok(existsSync(path.join(defaults.CODEX_SKILLS_DIR, 'project-guides/SKILL.md')));
  assert.equal(existsSync(path.join(defaults.GEMINI_SKILLS_DIR, 'project-guides')), false);

  const removed = run(['--uninstall']);
  assert.equal(removed.status, 0, removed.stdout + removed.stderr);
  for (const dir of skills) assert.equal(existsSync(path.join(dir, 'project-guides')), false);
  assert.deepEqual(JSON.parse(readFileSync(settings, 'utf8')), originalSettings);
});
