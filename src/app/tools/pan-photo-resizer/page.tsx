import { getToolMetadata } from "@/config/tools";
import ToolShell from "@/components/ToolShell";
import PanPhotoResizerClient from "./PanPhotoResizerClient";

export const metadata = getToolMetadata("pan-photo-resizer");

export default function PanPhotoResizerPage() {
  return (
    <ToolShell slug="pan-photo-resizer">
      <PanPhotoResizerClient />
    </ToolShell>
  );
}
