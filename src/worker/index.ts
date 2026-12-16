import { Hono } from 'hono'

type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

// Inline scripts in index.html: the theme bootstrap and the JSON-LD block.
// The hashes below must match their exact text. tests/api.test.ts checks this.
const INLINE_SCRIPT_HASHES = [
  'sha256-KUlc5Iz8ALyMmsqtNtswYjXnUwDpH3Gia99BcajYY6A=',
  'sha256-4qWcZ+YMjn2Ic//AdYtchpxEGE5UXrOZTVqGoAVlDfc=',
]

const SECURITY_HEADERS: Record<string, string> = {
  'Content-Security-Policy': [
    "default-src 'self'",
    // static.cloudflareinsights.com is the analytics beacon the edge injects.
    `script-src 'self' ${INLINE_SCRIPT_HASHES.map((hash) => `'${hash}'`).join(' ')} https://static.cloudflareinsights.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self' https://cloudflareinsights.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    'upgrade-insecure-requests',
  ].join('; '),
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
}

app.use('*', async (c, next) => {
  await next()
  // Asset responses can have read-only headers, so always copy them.
  const headers = new Headers(c.res.headers)
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value)
  c.res = new Response(c.res.body, { status: c.res.status, statusText: c.res.statusText, headers })
})

app.get('/api/health', (c) => c.json({ ok: true }))
app.all('/api/*', (c) => c.json({ error: 'Not found.' }, 404))
app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
