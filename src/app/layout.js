import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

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
      <body className={archivo.variable}>{children}</body>
    </html>
  );
}
