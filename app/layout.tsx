import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bricolage_Grotesque, Lora, Tilt_Warp } from "next/font/google";
import "./globals.css";

const tilt = Tilt_Warp({ subsets: ["latin"], variable: "--font-tilt" });
const lora = Lora({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-lora" });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: "Live, Laugh, Post: The Meta-Gamification of Hobby Apps",
  description:
    "An interactive scrolling essay on how hobby apps like Superfan, Last.fm, Letterboxd and Beli score a pastime, then rank the scores against your friends.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
  themeColor: "#121A2E",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${tilt.variable} ${lora.variable} ${bricolage.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
