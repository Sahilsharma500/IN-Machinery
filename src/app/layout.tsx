import type { Metadata } from "next";
import { Inter, Roboto_Slab } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bharat Machinist | Indian Machinery, CNC & Electronics Manufacturing Portal",
    template: "%s | Bharat Machinist",
  },
  description: "The digital trade publication covering CNC machining, PCB fabrication, robotics, industrial automation, and Made in India manufacturing success stories.",
  keywords: [
    "CNC Machining India",
    "PCB Fabrication Noida",
    "Indian Electronics Manufacturing",
    "Industrial Automation Pune",
    "Coimbatore Machine Tools",
    "Made in India Industry 4.0",
    "Bharat Machinist",
  ],
  authors: [{ name: "Bharat Machinist Editorial Team" }],
  openGraph: {
    title: "Bharat Machinist | Indian Manufacturing & Industrial Automation Portal",
    description: "Digital trade journal covering CNC machining, PCB fabrication, and Made in India stories.",
    url: "https://bharatmachinist.com",
    siteName: "Bharat Machinist",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${robotoSlab.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-warm text-brand-blue font-sans selection:bg-brand-copper/20 selection:text-brand-blue">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
