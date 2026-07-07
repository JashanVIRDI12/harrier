import type { Metadata } from "next";
import { Instrument_Serif, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harrier Transport | Trucking Company",
  description: "As one of the top trucking companies in the local area, Harrier Transport provides reliable, fast transportation solutions with exceptional service and on-time delivery.",
  keywords: "truck logistics, harrier transport, freight, shipping, transportation, fleet management, cargo, warehousing, freight shipping, ltl trucking, expedited trucking, hotshot trucking services, long haul trucking, freight transportation, freight forwarding",
  icons: {
    icon: [
      { url: "/1Artboard 1.png", type: "image/png" },
    ],
    shortcut: "/1Artboard 1.png",
    apple: "/1Artboard 1.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${outfit.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
