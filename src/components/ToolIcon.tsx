import {
  Camera,
  CreditCard,
  Sparkles,
  FileImage,
  Calculator,
} from "lucide-react";
import type { ToolIconName } from "@/config/tools";

interface ToolIconProps {
  name: ToolIconName;
  className?: string;
}

export default function ToolIcon({
  name,
  className = "h-5 w-5",
}: ToolIconProps) {
  switch (name) {
    case "Camera":
      return <Camera className={className} />;
    case "CreditCard":
      return <CreditCard className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "FileImage":
      return <FileImage className={className} />;
    case "Calculator":
      return <Calculator className={className} />;
  }
}
