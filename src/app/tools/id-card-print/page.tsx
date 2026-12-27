import { getToolMetadata } from "@/config/tools";
import ToolShell from "@/components/ToolShell";
import IdCardPrintClient from "./IdCardPrintClient";

export const metadata = getToolMetadata("id-card-print");

export default function IdCardPrintPage() {
  return (
    <ToolShell slug="id-card-print">
      <IdCardPrintClient />
    </ToolShell>
  );
}
