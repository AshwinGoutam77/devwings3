/** Draft pages link to each other. Every other address stays as it is on the live site. */
const DRAFTS: Record<string, string> = { "/": "/home-draft", "/services/web-applications": "/services/web-applications-draft" };
export const to = (href: string) => DRAFTS[href] ?? href;
