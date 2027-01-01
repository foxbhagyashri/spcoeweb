import type { Metadata } from "next";
import "./globals.css";
import FloatingWhatsAppCall from "@/components/FloatingWhatsAppCall";

export const metadata: Metadata = {
  title:
    "Sharadchandra Pawar College of Engineering (SPCOE), Otur, Pune | NAAC 'A' Grade",
  description:
    "Shree Gajanan Maharaj Shikshan Prasarak Mandal's Sharadchandra Pawar College of Engineering, Dumbarwadi (Otur), Tal. Junnar, Dist. Pune. Approved by AICTE, DTE Maharashtra (Code: 06322), Affiliated to Savitribai Phule Pune University (SPPU), NAAC 'A' Grade.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body
        className="min-h-full flex flex-col bg-slate-50 text-slate-900"
        suppressHydrationWarning
      >
        {children}
        <FloatingWhatsAppCall />
      </body>
    </html>
  );
}
