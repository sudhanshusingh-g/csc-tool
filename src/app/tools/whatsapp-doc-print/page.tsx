import { getToolMetadata } from "@/config/tools";
import ToolShell from "@/components/ToolShell";
import WhatsappDocPrintClient from "./WhatsappDocPrintClient";

export const metadata = getToolMetadata("whatsapp-doc-print");

export default function WhatsappDocPrintPage() {
  return (
    <ToolShell slug="whatsapp-doc-print">
      <WhatsappDocPrintClient />
    </ToolShell>
  );
}
