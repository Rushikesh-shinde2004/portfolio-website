import { expect, test } from 'bun:test'
import { spawnSync } from 'node:child_process'

test('python content audit passes and metrics.json is up to date', () => {
  const result = spawnSync('python3', ['scripts/site_audit.py', '--check'], {
    cwd: new URL('..', import.meta.url).pathname,
    encoding: 'utf8',
  })
  expect(result.stderr).toBe('')
  expect(result.status).toBe(0)
})
