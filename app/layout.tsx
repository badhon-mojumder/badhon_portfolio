import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "./fonts/inter.woff2", weight: "100 900" });

export const metadata: Metadata = {
  title: "Badhon Mojumder — Flutter Developer",
  description: "Badhon Mojumder — Flutter Developer building cross-platform mobile applications.",
  icons: { icon: "/brand.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
