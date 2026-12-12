import type { ReactNode } from "react";
import { business } from "@/content/business";
import { buildWhatsappUrl } from "@/lib/whatsapp";

type Props = {
  message: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
};

/** Server-rendered WhatsApp link. Renders a disabled span if the number is not configured. */
export function WaLink({ message, className, children, ariaLabel }: Props) {
  const href = buildWhatsappUrl(business.whatsapp, message);
  if (!href) {
    return (
      <span className={className} aria-disabled="true" title="WhatsApp belum dikonfigurasi">
        {children}
      </span>
    );
  }
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>
      {children}
    </a>
  );
}
