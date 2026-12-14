import { getStore } from "@netlify/blobs";
import { createApi } from "../lib/api.mjs";
import { createMailer } from "../lib/mailer.mjs";
import { makeClient } from "../lib/bloom.mjs";

// Runs in the background every 10 minutes: finds the real product page (link, photo, price) for gifts that only have an
// Amazon search link, a few at a time, until every gift has been tried. Set FIND_LINKS=off in Netlify to stop it.
export default async () => {
  const env = process.env;
  if (String(env.FIND_LINKS || '').toLowerCase() === 'off') return new Response('off');
  const store = getStore({ name: "giftbloom", consistency: "strong" });
  const api = createApi({ store, env, mailer: createMailer({ env }), bloomClient: makeClient(env) });
  const r = await api.runLinkBatch(40000);
  console.log('find-links', JSON.stringify(r));
  return new Response(JSON.stringify(r));
};

export const config = { schedule: "*/10 * * * *" };
