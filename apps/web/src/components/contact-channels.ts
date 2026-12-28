type Env = Readonly<Record<string, string | undefined>>;

/**
 * Public contact channels, set at build time (no code change needed):
 *   VITE_CONTACT_WHATSAPP — international number (e.g. 48500100200) or a group's invitation link
 *                           (https://chat.whatsapp.com/…)
 *   VITE_CONTACT_EMAIL    — e.g. kontakt@verbysia.com
 */
export function readContactChannels(env: Env) {
  const whatsapp = (env.VITE_CONTACT_WHATSAPP ?? "").trim();
  const group = /^https:\/\/chat\.whatsapp\.com\/[\w-]+$/.test(whatsapp) ? whatsapp : null;
  const digits = /^[+\d\s()-]+$/.test(whatsapp) ? whatsapp.replace(/\D/g, "") : "";
  const number = digits.length >= 8 ? digits : null;
  const address = (env.VITE_CONTACT_EMAIL ?? "").trim();
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) ? address : null;
  return {
    whatsappHref: group ?? (number ? `https://wa.me/${number}` : null),
    whatsappDisplay: number ? `+${number}` : null,
    emailHref: email ? `mailto:${email}` : null,
    emailDisplay: email,
  };
}

export const contactChannels = readContactChannels((import.meta as { env?: Env }).env ?? {});
