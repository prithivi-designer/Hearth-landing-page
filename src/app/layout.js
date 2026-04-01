import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Hearth RWA | Institutional Real Estate Asset Management Platform",
  description: "Hearth powers the digitization and lifecycle management of real estate and mortgage-backed assets for OFA Group and affiliated institutional partners.",
  keywords: "real estate, mortgage-backed assets, institutional platform, asset management, digitization, OFA Group, Hearth",
  openGraph: {
    title: "Hearth | Institutional Real Estate Asset Management",
    description: "Digitization and lifecycle management of real estate and mortgage-backed assets for institutional partners.",
    url: "https://hearthrwa.com",
    siteName: "Hearth RWA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hearth | Institutional Real Estate Asset Management",
    description: "Digitization and lifecycle management of real estate and mortgage-backed assets for institutional partners.",
  },
};
import { ThemeProvider } from "../components/ThemeProvider";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen bg-bg-primary text-text-primary font-sans transition-colors duration-500">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
