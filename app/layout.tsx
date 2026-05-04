import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";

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
    <html lang="en">
      <body>
        <Cursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
