/** Normalizes an Indonesian or international number to wa.me digits, or null when invalid. */
export function normalizeWhatsapp(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `62${digits.slice(1)}`;
  if (!digits.startsWith("62")) return null;
  return digits.length >= 10 && digits.length <= 15 ? digits : null;
}

/** Builds a wa.me link with a pre-filled message. Returns null when the number is unusable. */
export function buildWhatsappUrl(number: string, message: string): string | null {
  const digits = normalizeWhatsapp(number);
  if (!digits) return null;
  const text = message.trim();
  return text
    ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${digits}`;
}

/** Replaces {key} tokens in a template; unknown tokens are left untouched. */
export function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

export type EstimateTemplates = {
  builderIntro: string;
  builderService: string;
  builderSize: string;
  builderLocation: string;
  builderOutro: string;
};

/** Composes the multi-line estimate request, skipping any field left empty. */
export function composeEstimateMessage(
  t: EstimateTemplates,
  fields: { service?: string; size?: string; location?: string },
): string {
  const lines = [t.builderIntro];
  const add = (template: string, value?: string) => {
    const v = value?.trim().slice(0, 120);
    if (v) lines.push(fillTemplate(template, { value: v }));
  };
  add(t.builderService, fields.service);
  add(t.builderSize, fields.size);
  add(t.builderLocation, fields.location);
  lines.push(t.builderOutro);
  return lines.join("\n");
}
