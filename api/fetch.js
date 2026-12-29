// Maliit na proxy para makuha ang CSV mula sa link na hindi pumapayag ng CORS.
// GET /api/fetch?url=https://...   (http/https lang, ≤ 4 MB dahil sa limit ng Vercel)
const dns = require('dns').promises;
const net = require('net');

const MAX_BYTES = 4 * 1024 * 1024;
const MAX_REDIRECTS = 3;

function privateV4(ip) {
  const [a, b] = ip.split('.').map(Number);
  return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) || a >= 224;
}
function isPrivate(ip) {
  if (net.isIPv4(ip)) return privateV4(ip);
  const v = ip.toLowerCase();
  if (v === '::1' || v === '::') return true;
  if (v.startsWith('::ffff:')) return net.isIPv4(v.slice(7)) ? privateV4(v.slice(7)) : true;
  return v.startsWith('fc') || v.startsWith('fd') || v.startsWith('fe8') || v.startsWith('fe9') ||
    v.startsWith('fea') || v.startsWith('feb');
}
async function checkUrl(u) {
  if (!['http:', 'https:'].includes(u.protocol)) throw new Error('http o https lang');
  if (u.port && !['80', '443'].includes(u.port)) throw new Error('port 80/443 lang');
  if (u.username || u.password) throw new Error('bawal ang credentials sa URL');
  const host = u.hostname.replace(/^\[|\]$/g, '');
  const addrs = net.isIP(host) ? [{ address: host }] : await dns.lookup(host, { all: true });
  if (!addrs.length || addrs.some(a => isPrivate(a.address))) throw new Error('hindi pinapayagan ang address na ito');
}

module.exports = async (req, res) => {
  try {
    if (req.method !== 'GET') return res.status(405).send('GET lang');
    let u = new URL(String(req.query.url || ''));
    let r;
    for (let i = 0; i <= MAX_REDIRECTS; i++) {
      await checkUrl(u);
      r = await fetch(u, { redirect: 'manual', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'dataquest-proxy' } });
      if (r.status >= 300 && r.status < 400 && r.headers.get('location')) { u = new URL(r.headers.get('location'), u); continue; }
      break;
    }
    if (!r.ok) return res.status(502).send('Nag-error ang pinanggalingan: HTTP ' + r.status);
    const len = Number(r.headers.get('content-length') || 0);
    if (len > MAX_BYTES) return res.status(413).send('Masyadong malaki (higit 4 MB). Mag-upload na lang ng sample.');
    const chunks = []; let total = 0;
    for await (const c of r.body) {
      total += c.length;
      if (total > MAX_BYTES) return res.status(413).send('Masyadong malaki (higit 4 MB). Mag-upload na lang ng sample.');
      chunks.push(c);
    }
    res.setHeader('content-type', 'text/plain; charset=utf-8');
    res.setHeader('cache-control', 's-maxage=300');
    res.status(200).send(Buffer.concat(chunks).toString('utf8'));
  } catch (e) {
    res.status(400).send('Hindi makuha: ' + (e && e.message ? e.message : 'error'));
  }
};
