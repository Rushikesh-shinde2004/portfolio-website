import { expect, test } from 'bun:test'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import app from '../src/worker/index'

test('health check answers with JSON', async () => {
  const response = await app.request('https://example.test/api/health')
  expect(response.status).toBe(200)
  expect(await response.json()).toEqual({ ok: true })
})

test('unknown API routes return JSON rather than falling through to the app shell', async () => {
  const response = await app.request('https://example.test/api/missing')
  expect(response.status).toBe(404)
  expect((await response.json()).error).toBeString()
})

test('the old contact write endpoint does not exist', async () => {
  const response = await app.request('https://example.test/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'A', email: 'a@b.co', message: 'hello world, a test message' }),
  })
  expect(response.status).toBe(404)
})

test('responses carry security headers', async () => {
  const response = await app.request('https://example.test/api/health')
  expect(response.headers.get('content-security-policy')).toContain("default-src 'self'")
  expect(response.headers.get('content-security-policy')).toContain("frame-ancestors 'none'")
  expect(response.headers.get('x-content-type-options')).toBe('nosniff')
  expect(response.headers.get('x-frame-options')).toBe('DENY')
  expect(response.headers.get('referrer-policy')).toBe('strict-origin-when-cross-origin')
  expect(response.headers.get('strict-transport-security')).toContain('max-age=')
})

test('the content security policy allows every inline script in index.html', async () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  const response = await app.request('https://example.test/api/health')
  const policy = response.headers.get('content-security-policy') ?? ''
  for (const match of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (match[1].includes('src=')) continue
    const hash = `sha256-${createHash('sha256').update(match[2], 'utf8').digest('base64')}`
    expect(policy).toContain(`'${hash}'`)
  }
})
