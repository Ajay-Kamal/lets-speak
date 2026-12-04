import type { Metadata } from "next";
import Navbar from "@/components/NavBar/NavBar";
import { Poppins } from "next/font/google";
import Footer from "@/components/Footer/Footer";
import "./global.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://speakwithsurendra.com/"),

  title: {
    default:
      "Let's Speak with Surendra | Shaping Futures Through Language Skills",
    template: "%s | Let's Speak with Surendra",
  },

  description:
    "Join structured English & Hindi language courses with expert mentors. Choose from Offline, Online, and One-to-One modes across 7 progressive learning stages.",

  keywords: [
    "English Language Course",
    "learn English",
    "online spoken english classes",
    "spoken english course",
    "strucutred english course",
    "Hindi Language Course",
    "learn Hindi",
    "online spoken hindi classes",
    "spoken hindi course",
    "strucutred hindi course",
  ],

  authors: [{ name: "Let's Speak" }],

  creator: "Let's Speak",

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://speakwithsurendra.com/",
    siteName: "Let's Speak with Surendra",
    title:
      "Let's Speak with Surendra | Shaping Futures Through Language Skills",
    description:
      "Join structured English & Hindi language courses with expert mentors. Choose from Offline, Online, and One-to-One modes across 7 progressive learning stages.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Let's Speak",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Let's Speak with Surendra | Shaping Futures Through Language Skills",
    description:
      "Join structured English & Hindi language courses with expert mentors. Choose from Offline, Online, and One-to-One modes across 7 progressive learning stages.",
    images: ["/opengraph-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
