// Copies every account, wishlist, claim, invite and login from one Netlify site's storage to another's.
//
//   OLD_SITE_ID=... OLD_TOKEN=... NEW_SITE_ID=... NEW_TOKEN=... node tools/migrate-blobs.mjs          (dry run: only counts)
//   OLD_SITE_ID=... OLD_TOKEN=... NEW_SITE_ID=... NEW_TOKEN=... node tools/migrate-blobs.mjs --go     (does the copy)
//
// It only reads the old site. On the new site it never overwrites something that already exists (add --overwrite to allow that).
// Tokens are Netlify "personal access tokens" (User settings > Applications); site IDs are under Site configuration > General.
import { getStore } from '@netlify/blobs';

const STORES = ['giftbloom', 'wishlist']; // the main store, and the original single-wishlist store

export async function copyStore(src, dst, { go = false, overwrite = false, log = () => {} } = {}) {
  const { blobs } = await src.list();
  const out = { total: blobs.length, copied: 0, skipped: 0, failed: 0 };
  for (const { key } of blobs) {
    try {
      let text = await src.get(key, { type: 'text' });
      if (text === null || text === undefined) { out.skipped++; continue; }
      if (typeof text !== 'string') text = JSON.stringify(text);
      if (!overwrite) {
        const there = await dst.get(key, { type: 'text' });
        if (there !== null && there !== undefined) { out.skipped++; continue; }
      }
      if (go) { if (dst.set) await dst.set(key, text); else await dst.setJSON(key, JSON.parse(text)); }
      out.copied++;
    } catch (e) { out.failed++; log(`  could not copy ${key}: ${e.message}`); }
  }
  return out;
}

async function main() {
  const need = ['OLD_SITE_ID', 'OLD_TOKEN', 'NEW_SITE_ID', 'NEW_TOKEN'];
  const missing = need.filter(k => !process.env[k]);
  if (missing.length) { console.error(`Set these first: ${missing.join(', ')}`); process.exit(1); }
  const go = process.argv.includes('--go'), overwrite = process.argv.includes('--overwrite');
  console.log(go ? 'COPYING' : 'DRY RUN (nothing is written; add --go to copy)');
  for (const name of STORES) {
    const src = getStore({ name, siteID: process.env.OLD_SITE_ID, token: process.env.OLD_TOKEN, consistency: 'strong' });
    const dst = getStore({ name, siteID: process.env.NEW_SITE_ID, token: process.env.NEW_TOKEN, consistency: 'strong' });
    const r = await copyStore(src, dst, { go, overwrite, log: console.error });
    console.log(`${name}: ${r.total} items found, ${r.copied} ${go ? 'copied' : 'would be copied'}, ${r.skipped} already there, ${r.failed} failed`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch(e => { console.error('Failed:', e.message); process.exit(1); });
