import type { Metadata } from "next";

export type ToolCategory = "ID & Photo" | "PDF Tools" | "Calculators";

export type ToolIconName =
  | "Camera"
  | "CreditCard"
  | "Sparkles"
  | "FileImage"
  | "Calculator";

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  slug: string;
  title: string;
  hindiTag: string;
  description: string;
  category: ToolCategory;
  keywords: string[];
  popular: boolean;
  iconName: ToolIconName;
  faqs: ToolFaq[];
}

export const TOOL_CATEGORIES: readonly ("All" | ToolCategory)[] = [
  "All",
  "ID & Photo",
  "PDF Tools",
  "Calculators",
] as const;

export const TOOLS: ToolDefinition[] = [
  {
    slug: "pan-photo-resizer",
    title: "PAN Card & Exact-KB Photo/Signature Resizer",
    hindiTag: "पैन कार्ड फोटो व सिग्नेचर रिसाइज़र (NSDL / UTIITSL)",
    description:
      "Resize photo and signature to exact pixels, DPI (200/300/600), and file size (<50KB, <30KB, <20KB) for NSDL, UTIITSL, SSC & Railway forms. Optional Name & Date strip included.",
    category: "ID & Photo",
    keywords: [
      "pan card photo resize",
      "nsdl photo size 213x213",
      "nsdl signature 400x200 600 dpi",
      "utiitsl photo resizer",
      "ssc photo 20kb",
      "railway photo signature",
      "name and date on photo",
      "photo kb reducer",
      "dpi changer 300 dpi",
    ],
    popular: true,
    iconName: "Camera",
    faqs: [
      {
        question: "What is the exact photo and signature size for NSDL PAN Card?",
        answer:
          "For NSDL PAN applications, the photo must be 213×213 pixels at 300 DPI (under 50 KB, JPEG format), and the signature must be 400×200 pixels (or 2×4.5 cm) at 600 DPI (under 50 KB). Select the 1-click NSDL preset in this tool to match these exact specifications.",
      },
      {
        question: "Does this tool actually embed 300 DPI or 600 DPI in the JPEG file?",
        answer:
          "Yes. Standard browser canvas exports default to 96 DPI. Our tool patches the JFIF APP0 header bytes directly inside the generated JPEG ArrayBuffer so portals like NSDL and UTIITSL read the exact 200, 300, or 600 DPI metadata.",
      },
      {
        question: "Are my customer's photos uploaded to any server?",
        answer:
          "No. 100% of resizing, compression, Name & Date strip drawing, and DPI patching happens locally inside your browser. Zero files leave your computer.",
      },
      {
        question: "How do I add Name and Date of Photo (DOP) for SSC or Sarkari forms?",
        answer:
          "Enable the 'Add Name & Date on Photo' toggle, enter the applicant's name and photo date, and the tool will automatically add a crisp white strip at the bottom of the photo before compressing to your target KB.",
      },
    ],
  },
  {
    slug: "id-card-print",
    title: "Govt ID Card (CR80) & Passport Photo Sheet A4 Print",
    hindiTag: "आधार / आयुष्मान कार्ड A4 प्रिंट व पासपोर्ट फोटो शीट",
    description:
      "Print Front & Back of Aadhaar, PAN, Ayushman, or Voter ID at exact CR80 smart-card size (85.6×54mm), or tile 6 to 30 passport photos (35×45mm) on an A4 PDF with cut guides.",
    category: "ID & Photo",
    keywords: [
      "cr80 id card print a4",
      "aadhaar card print size pdf",
      "ayushman card a4 print",
      "passport photo sheet maker",
      "35x45mm passport photo a4",
      "pvc card print layout",
      "voter id front back a4",
      "csc id card print",
    ],
    popular: true,
    iconName: "CreditCard",
    faqs: [
      {
        question: "What is CR80 size for Indian Govt ID cards?",
        answer:
          "CR80 is the standard ISO/IEC 7810 ID-1 card size: 85.60 mm × 53.98 mm (approx 85.6 × 54 mm). Aadhaar, PAN, Voter ID, and Driving License cards use this exact dimension.",
      },
      {
        question: "Why is my printed ID card slightly smaller or larger than an original card?",
        answer:
          "Most browsers and PDF viewers default to 'Fit to Page' or 'Shrink to Printable Area' when printing. Always set Scale to '100%' or 'Actual Size' in your print dialog so the 85.6×54mm and 35×45mm dimensions print accurately.",
      },
      {
        question: "How many passport photos can I print on one A4 sheet?",
        answer:
          "You can choose 6, 12, 24, or 30 copies of 35×45mm passport photos on a single A4 sheet, complete with thin cutting border guides.",
      },
    ],
  },
  {
    slug: "whatsapp-doc-print",
    title: "WhatsApp Document Cleaner & A4 Print",
    hindiTag: "व्हाट्सएप डॉक्यूमेंट क्लीनर (कालापन व परछाई हटाएं)",
    description:
      "Fix dark, shadowed, or rotated WhatsApp photos of documents. Adjust Brightness, Contrast, B&W Magic Scan filter, and Rotation, then download as clean JPG or A4 PDF.",
    category: "PDF Tools",
    keywords: [
      "whatsapp document cleaner",
      "remove shadow from document photo",
      "camscanner alternative online",
      "dark photo to white pdf",
      "csc document print enhancer",
      "black and white scan filter",
      "rotate and print whatsapp photo",
    ],
    popular: true,
    iconName: "Sparkles",
    faqs: [
      {
        question: "How does the B&W Magic Filter clean WhatsApp document photos?",
        answer:
          "It converts the image to grayscale and applies adaptive contrast/thresholding to brighten the paper background to crisp white while keeping text and stamps dark and legible—saving printer ink/toner.",
      },
      {
        question: "Can I rotate a sideways WhatsApp document before printing?",
        answer:
          "Yes, use the 90° Rotate Left / Rotate Right buttons to orient the document properly before exporting as JPG or A4 PDF.",
      },
      {
        question: "Should I export as JPG or A4 PDF?",
        answer:
          "Choose A4 PDF if you want to print the document immediately on A4 paper with clean margins, or choose Enhanced JPG if you need to upload it to a government portal.",
      },
    ],
  },
  {
    slug: "jpg-to-pdf",
    title: "JPG / PNG to A4 PDF Converter",
    hindiTag: "फोटो / डॉक्यूमेंट को A4 PDF में बदलें",
    description:
      "Combine multiple JPG or PNG document scans into a single, properly centered A4 PDF with clean margins. Reorder pages easily before downloading.",
    category: "PDF Tools",
    keywords: [
      "jpg to pdf a4",
      "png to pdf converter",
      "merge images to pdf",
      "csc document pdf maker",
      "multi page pdf from photos",
      "offline jpg to pdf",
    ],
    popular: false,
    iconName: "FileImage",
    faqs: [
      {
        question: "Is there any limit on the number of images I can combine?",
        answer:
          "There is no artificial server limit since everything runs on your device. You can combine 10, 20, or more scanned pages into a single A4 PDF in seconds.",
      },
      {
        question: "Can I change the page order before creating the PDF?",
        answer:
          "Yes. Use the Move Up and Move Down buttons on any uploaded image card to arrange pages in the exact sequence you need.",
      },
      {
        question: "Will my images be stretched or distorted on the A4 page?",
        answer:
          "No. Each image is scaled proportionally to fit inside the A4 page (595.28 × 841.89 pt) with clean margins and centered automatically.",
      },
    ],
  },
  {
    slug: "age-calculator",
    title: "Sarkari Exam Age Calculator",
    hindiTag: "सरकारी नौकरी आयु गणना कैलकुलेटर",
    description:
      "Calculate exact age in Years, Months, Days, and Total Days between Date of Birth and any Sarkari Exam Cut-off Date (SSC, UPSC, Railway, Agniveer, State PSC).",
    category: "Calculators",
    keywords: [
      "sarkari exam age calculator",
      "age on cut off date",
      "ssc age calculator",
      "upsc age limit check",
      "agniveer age calculator",
      "exact age years months days",
      "aayu ganana calculator",
    ],
    popular: false,
    iconName: "Calculator",
    faqs: [
      {
        question: "How is age calculated for Sarkari Naukri cut-off dates?",
        answer:
          "Government recruitment notifications specify a reference cut-off date (e.g., 01-01-2027 or 01-08-2026). Enter the candidate's Date of Birth and that exact Cut-off Date to get the precise calendar age in Years, Months, and Days.",
      },
      {
        question: "Does it handle leap years and different month lengths accurately?",
        answer:
          "Yes. Calendar subtraction accounts for exact month lengths (28, 29, 30, or 31 days) and leap years, matching standard government eligibility calculations.",
      },
    ],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((tool) => tool.slug === slug);
}

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "https://csctools.in"
  );
}

export function getToolMetadata(slug: string): Metadata {
  const tool = getToolBySlug(slug);
  if (!tool) {
    return {
      title: "Tool Not Found | CSC Smart Tools",
    };
  }

  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/tools/${tool.slug}`;

  return {
    title: `${tool.title} | CSC Smart Tools`,
    description: tool.description,
    keywords: tool.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${tool.title} — ${tool.hindiTag}`,
      description: tool.description,
      url,
      type: "website",
      siteName: "CSC Smart Tools",
    },
  };
}
