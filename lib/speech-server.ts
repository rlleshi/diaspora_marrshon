import { getCollectionNames, isProduction } from "@/lib/env";
import { getAdminFirestore } from "@/lib/firebase-admin";
import { checkRateLimit } from "@/lib/rate-limit";
import { hashRateLimitIdentifier } from "@/lib/security";

const oneDayMs = 24 * 60 * 60 * 1000;
/** Phones on one mobile network often share an address, so this is generous. */
const dailyPerAddress = 40;
/** Keeps the bill small whatever happens: a recording costs up to a cent. */
const dailyForEveryone = 300;

/** Our own Jehona server (speech-server/), or null where it isn't set up. */
export function speechServer(): { url: string; key: string } | null {
  const url = process.env.SPEECH_SERVER_URL?.trim().replace(/\/$/, "");
  const key = process.env.SPEECH_SERVER_KEY?.trim();
  return url && key ? { url, key } : null;
}

/** Throws a RateLimitError when the day's recordings are used up. */
export async function countSpeechRequest(clientIp: string) {
  if (!isProduction()) return;
  const db = getAdminFirestore();
  const common = { db, collectionName: getCollectionNames().rateLimitEvents, windowMs: oneDayMs };
  await checkRateLimit({
    ...common,
    bucket: `speech_ip_${hashRateLimitIdentifier(clientIp)}`,
    limit: dailyPerAddress,
    reason: "speech_ip",
  });
  await checkRateLimit({ ...common, bucket: "speech_everyone", limit: dailyForEveryone, reason: "speech_everyone" });
}
