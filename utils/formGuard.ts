/** Checks shared by every form (browser and server). No outside service is used. */

const DISPOSABLE = new Set([
  "10minutemail.com", "10minutemail.net", "20minutemail.com", "burnermail.io", "discard.email", "dispostable.com",
  "dropmail.me", "emailondeck.com", "fakeinbox.com", "fakemail.net", "getairmail.com", "getnada.com", "grr.la",
  "guerrillamail.com", "guerrillamail.net", "guerrillamail.org", "guerrillamailblock.com", "inboxkitten.com",
  "mail-temp.com", "mail.tm", "mailcatch.com", "maildrop.cc", "mailinator.com", "mailnesia.com", "mailsac.com",
  "minutemail.com", "mintemail.com", "moakt.com", "mohmal.com", "mytemp.email", "nada.email", "sharklasers.com",
  "spam4.me", "spamgourmet.com", "temp-mail.io", "temp-mail.org", "tempail.com", "tempinbox.com", "tempm.com",
  "tempmail.com", "tempmail.dev", "tempmail.net", "tempmailo.com", "tempr.email", "throwawaymail.com",
  "tmail.ws", "tmpmail.org", "trash-mail.com", "trashmail.com", "trashmail.de", "yopmail.com", "yopmail.fr", "yopmail.net",
]);

/** Addresses people type only to get past a form. */
const PLACEHOLDER = new Set([
  "example.com", "example.org", "example.net", "test.com", "test.test", "testing.com", "email.com", "domain.com",
  "abc.com", "xyz.com", "asdf.com", "fake.com", "demo.com", "none.com", "a.com", "aa.com", "aaa.com",
]);

const TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gamil.com": "gmail.com", "gmail.co": "gmail.com", "gmail.con": "gmail.com",
  "gnail.com": "gmail.com", "gmal.com": "gmail.com", "gmaill.com": "gmail.com", "yaho.com": "yahoo.com", "yahoo.con": "yahoo.com",
  "yahooo.com": "yahoo.com", "hotmial.com": "hotmail.com", "hotmai.com": "hotmail.com", "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com", "outlook.con": "outlook.com", "iclod.com": "icloud.com",
};

/** Returns a message when the address looks wrong or fake, otherwise an empty string. */
export function emailProblem(value: string): string {
  const email = value.trim().toLowerCase();
  if (!email) return "Please enter your email address.";
  if (email.length > 254 || !/^[a-z0-9](?:[a-z0-9._%+'-]*[a-z0-9_+-])?@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,24}$/.test(email) || email.includes("..")) {
    return "Please enter a valid email address.";
  }
  const [local, domain] = email.split("@");
  if (TYPOS[domain]) return `Did you mean ${local}@${TYPOS[domain]}?`;
  const base = domain.split(".").slice(-2).join(".");
  if (DISPOSABLE.has(domain) || DISPOSABLE.has(base)) return "Temporary email addresses are not accepted. Please use your regular email.";
  if (PLACEHOLDER.has(domain) || /^(.)\1{3,}$/.test(local)) return "This email address doesn't look real. Please use your regular email.";
  return "";
}

/** Accepts local and international numbers, for example 9876543210 or +61 412 345 678. */
export function phoneProblem(value: string, required = false): string {
  const v = value.trim();
  if (!v) return required ? "Please enter your mobile number." : "";
  const digits = v.replace(/\D/g, "");
  if (!/^\+?[\d\s().-]+$/.test(v) || digits.length < 8 || digits.length > 15) {
    return "Please enter a valid mobile number, with the country code if you are outside India.";
  }
  if (/^(\d)\1+$/.test(digits) || "01234567890123456789".includes(digits)) return "This mobile number doesn't look real.";
  return "";
}

/** Hidden field name. People never see it; automatic spam programs fill it in. */
export const TRAP_FIELD = "website_url";
/** Forms sent faster than this after opening are treated as automatic. */
const MIN_FILL_MS = 2500;

export function looksAutomatic(trap: unknown, openedMs: unknown): boolean {
  if (typeof trap === "string" && trap.trim() !== "") return true;
  const ms = Number(openedMs);
  return openedMs !== undefined && openedMs !== null && openedMs !== "" && Number.isFinite(ms) && ms < MIN_FILL_MS;
}

/** Messages full of links are almost always spam. */
export function tooManyLinks(text: string): boolean {
  return (text.match(/https?:\/\/|www\./gi) ?? []).length > 3;
}
