// Asks Bing and the other IndexNow engines to recrawl changed pages. Run once a push is live:
//   node scripts/indexnow.mjs [/harta /en/harta]   homepage, Pulsi, the two newest day pages, plus any paths given
//   node scripts/indexnow.mjs --all                every page in the live sitemap
// The key is public by design: the engines check it against public/<key>.txt on the site.
import { readFileSync } from "node:fs";

const KEY = "4829af0060c77ea3ef5337a595fbf3c9";
const ENDPOINT = "https://api.indexnow.org/indexnow";
// The newest day's page is new, and the one before it gains a link to it.
const data = readFileSync(new URL("../data/participation.ts", import.meta.url), "utf8");
const newest = [...data.matchAll(/\bdate: "(\d{4}-\d{2}-\d{2})"/g)].map((match) => match[1]).sort().slice(-2);
const DAILY = ["/", "/en", "/pulsi", "/en/pulsi", ...newest.flatMap((date) => [`/pulsi/${date}`, `/en/pulsi/${date}`])];

const metadata = readFileSync(new URL("../lib/metadata.ts", import.meta.url), "utf8");
const site = metadata.match(/export const SITE_URL = "([^"]+)"/)?.[1];
if (!site) throw new Error("SITE_URL not found in lib/metadata.ts");

const args = process.argv.slice(2);
let urls;
if (args.includes("--all")) {
  const sitemap = await fetch(`${site}/sitemap.xml`);
  if (!sitemap.ok) throw new Error(`${site}/sitemap.xml: HTTP ${sitemap.status}`);
  urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
} else {
  urls = [...new Set([...DAILY, ...args])].map((path) => (path === "/" ? site : `${site}${path}`));
}
if (!urls.length) throw new Error("no URLs to send");
console.log(urls.join("\n"));

// The engines reject the batch until the key file is live, so check it first.
const keyLocation = `${site}/${KEY}.txt`;
const keyFile = await fetch(keyLocation);
if (!keyFile.ok || (await keyFile.text()).trim() !== KEY) throw new Error(`${keyLocation} isn't live yet: push first`);

const response = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key: KEY, keyLocation, urlList: urls }),
});
// 200: accepted. 202: received while the key is still being checked.
if (response.status !== 200 && response.status !== 202) {
  throw new Error(`IndexNow: HTTP ${response.status} ${await response.text()}`);
}
console.log(`IndexNow: HTTP ${response.status}, ${urls.length} URL(s) sent`);
