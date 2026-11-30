// Prüft das Passwort (liegt nur als Umgebungsvariable ADVENT_PASSWORD auf Vercel) und setzt ein Cookie.
import { createHash, timingSafeEqual } from 'node:crypto';

const h = s => createHash('sha256').update(s).digest();

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const pw = process.env.ADVENT_PASSWORD;

console.log('ADVENT_PASSWORD vorhanden:', !!pw);
console.log('Passwortlänge:', pw?.length);

if (!pw) return res.status(500).json({ error: 'Environment Variable fehlt' });
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body) } catch (e) { body = {} } }
  const given = String((body && body.password) || '');

  await new Promise(r => setTimeout(r, 500)); // bremst Raten ein bisschen
  if (!timingSafeEqual(h(given), h(pw))) return res.status(401).json({ ok: false });

  const token = createHash('sha256').update(pw + ':advent2026').digest('hex');
  res.setHeader('Set-Cookie', `adv_auth=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`);
  return res.status(200).json({ ok: true });
}
