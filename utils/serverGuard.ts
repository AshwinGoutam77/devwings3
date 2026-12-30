import { resolve4, resolve6, resolveMx } from "node:dns/promises";
import { emailProblem, looksAutomatic, tooManyLinks } from "./formGuard";

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;

/** Simple limit per visitor: 6 messages in 10 minutes. */
function tooMany(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW_MS) hits.delete(k);
  return list.length > MAX_PER_WINDOW;
}

const missing = (e: unknown) => ["ENOTFOUND", "ENODATA"].includes((e as NodeJS.ErrnoException)?.code ?? "");

/** True only when we are sure that the domain cannot receive email. Network trouble never blocks a visitor. */
async function domainCannotReceive(email: string): Promise<boolean> {
  const domain = email.split("@")[1];
  const timeout = new Promise<false>((r) => setTimeout(() => r(false), 2500));
  const check = (async () => {
    try {
      const mx = await resolveMx(domain);
      return mx.length === 0 || mx.every((m) => !m.exchange || m.exchange === ".");
    } catch (e) {
      if (!missing(e)) return false;
      try {
        await Promise.any([resolve4(domain), resolve6(domain)]);
        return false;
      } catch (all) {
        return (all as AggregateError).errors?.every(missing) ?? false;
      }
    }
  })();
  return Promise.race([check, timeout]);
}

export type GuardResult = { ok: true } | { ok: false; status: number; message: string; silent?: boolean };

export async function guardSubmission(
  req: Request,
  data: { email: string; trap?: unknown; openedMs?: unknown; text?: string }
): Promise<GuardResult> {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "local";
  if (tooMany(ip)) return { ok: false, status: 429, message: "Too many messages in a short time. Please try again in a few minutes." };
  if (looksAutomatic(data.trap, data.openedMs)) {
    return { ok: false, status: 400, message: "We couldn't send this automatically. Please wait a moment and press the button again." };
  }
  if (tooManyLinks(data.text ?? "")) return { ok: false, status: 400, message: "Please remove some links from your message and try again." };
  const problem = emailProblem(data.email);
  if (problem) return { ok: false, status: 400, message: problem };
  if (await domainCannotReceive(data.email.trim().toLowerCase())) {
    return { ok: false, status: 400, message: "This email address can't receive messages. Please check the spelling." };
  }
  return { ok: true };
}
