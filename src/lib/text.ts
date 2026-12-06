/** Lower-case a name for use mid-sentence, keeping acronyms (SEO, CRM, UI/UX, SaaS, IT, B2B) intact. */
export const midCase = (t: string) =>
  t
    .split(" ")
    .map((w) => (/^[A-Z].*[A-Z0-9]/.test(w) || /^[A-Z]{2,}$/.test(w) ? w : w.toLowerCase()))
    .join(" ");
