import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Snehaa Gupta · Product Engineer",
  description:
    "Product engineer building AI agents, LLM pipelines and production backends. Founding engineer on a product that grew to 267K users.",
  openGraph: {
    title: "Snehaa Gupta · Product Engineer",
    description: "AI agents, LLM pipelines and production backends. Case studies with real numbers.",
  },
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
