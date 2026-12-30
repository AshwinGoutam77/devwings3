/** Colours the last one or two words of a title green, unless the title already marks its own words. */
export const twoTone = (html: string): string => {
  if (/class=['"](highlight|mark-lime)['"]/.test(html)) return html;
  const tokens = html.match(/<[^>]+>|[^<]+/g) ?? [];
  let idx = -1;
  for (let i = tokens.length - 1; i >= 0; i--) {
    if (!tokens[i].startsWith("<") && tokens[i].trim()) { idx = i; break; }
  }
  if (idx < 0) return html;
  if (!html.replace(/<[^>]+>/g, " ").trim().includes(" ")) return html; // one word stays in the normal colour
  const plain = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  const n = plain >= 5 ? 2 : 1;
  const m = tokens[idx].match(new RegExp(`^([\\s\\S]*?)((?:\\S+\\s+){0,${n - 1}}\\S+)(\\s*)$`));
  if (!m) return html;
  // keep short connector words ("of", "to", ...) out of the green phrase start
  let lead = m[1], phrase = m[2];
  const first = phrase.split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, "");
  if (n === 2 && ["a", "an", "the", "and", "or", "of", "to", "in", "for", "on", "with", "at", "by", "is"].includes(first)) {
    const parts = phrase.split(/(\s+)/); lead += parts[0] + (parts[1] ?? ""); phrase = parts.slice(2).join("");
  }
  tokens[idx] = `${lead}<span class="highlight">${phrase}</span>${m[3]}`;
  return tokens.join("");
};
