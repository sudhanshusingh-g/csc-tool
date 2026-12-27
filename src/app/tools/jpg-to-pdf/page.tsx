import { getToolMetadata } from "@/config/tools";
import ToolShell from "@/components/ToolShell";
import JpgToPdfClient from "./JpgToPdfClient";

export const metadata = getToolMetadata("jpg-to-pdf");

export default function JpgToPdfPage() {
  return (
    <ToolShell slug="jpg-to-pdf">
      <JpgToPdfClient />
    </ToolShell>
  );
}
