// Schutz für die ganze Seite: ohne gültiges Cookie sieht man nur gate.html.
import { next, rewrite } from '@vercel/functions';
import { createHash, timingSafeEqual } from 'node:crypto';

const OFFEN = new Set(['/gate.html', '/api/login', '/favicon.ico']);

export default function middleware(request) {
  const url = new URL(request.url);
  if (OFFEN.has(url.pathname)) return next();

  const pw = process.env.ADVENT_PASSWORD;
  if (pw) {
    const want = createHash('sha256').update(pw + ':advent2026').digest('hex');
    const c = (request.headers.get('cookie') || '').split(/;\s*/).find(x => x.startsWith('adv_auth='));
    const got = c ? c.slice('adv_auth='.length) : '';
    if (got.length === want.length && timingSafeEqual(Buffer.from(got), Buffer.from(want))) return next();
  }
  // Kein Passwort gesetzt oder falsches Cookie: Passwort-Seite zeigen (sperrt im Zweifel zu)
  return rewrite(new URL('/gate.html', request.url));
}
