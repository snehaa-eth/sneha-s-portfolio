import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Snehaa Gupta · Product Engineer",
  description:
    "Product engineer who builds end to end: full-stack apps, backends, AI features and cloud infrastructure. Founding engineer on a product that grew to 267K users.",
  openGraph: {
    title: "Snehaa Gupta · Product Engineer",
    description: "Full-stack, backend, AI and cloud. A scroll story plus case studies with real numbers.",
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
