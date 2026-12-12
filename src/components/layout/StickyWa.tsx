import { WaLink } from "@/components/ui/WaLink";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import styles from "./StickyWa.module.css";

/** Mobile-only bottom bar so WhatsApp is always one tap away. */
export function StickyWa({ label, message }: { label: string; message: string }) {
  return (
    <div className={styles.bar}>
      <WaLink message={message} className={styles.btn}>
        <WhatsappIcon className={styles.icon} />
        {label}
      </WaLink>
    </div>
  );
}
