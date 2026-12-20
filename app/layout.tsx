import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "./site";

const inter = localFont({ src: "./fonts/inter.woff2", weight: "100 900" });

export const metadata: Metadata = {
  title: "Badhon Mojumder — Flutter Developer",
  description: "Badhon Mojumder — Flutter Developer building cross-platform mobile applications.",
  metadataBase: site,
  openGraph: {
    title: "Badhon Mojumder | Flutter Developer",
    description: "Explore Flutter apps, screenshots, technical skills and contact information.",
    type: "website",
    images: [{ url: new URL("portfolio-preview.jpg", site), width: 1200, height: 630, alt: "Badhon Mojumder — Flutter Developer" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: new URL("brand.svg", site) },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html suppressHydrationWarning lang="en" className={inter.className} data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try {
          const root = document.documentElement;
          if (localStorage.getItem("theme") === "dark") root.classList.add("dark");
          if (localStorage.getItem("language") === "bn") root.lang = "bn";
        } catch {}` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
