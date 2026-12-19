import { Copy } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../i18n/LanguageProvider";

export function OrderNumber({ value }: { value: string }) {
  const { t } = useLanguage();
  const label = t("orders.copyNumber");
  const display = value.length > 6 ? value.slice(0, 2) + "****" + value.slice(-4) : value;

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(t("orders.numberCopied"));
    } catch {
      toast.error(t("orders.copyFailed"));
    }
  }

  return (
    <span className="order-number">
      {display}
      <button type="button" aria-label={label} title={label} onClick={copyNumber}>
        <Copy size={14} aria-hidden="true" />
      </button>
    </span>
  );
}
