import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://saurabh224s.dev"),
  title: { default: "Saurabh Ingale — Creative Developer & AI Enthusiast", template: "%s · Saurabh Ingale" },
  description: "Saurabh Ingale is a creative developer exploring the intersection of intelligent systems, immersive interfaces, and thoughtful product design.",
  keywords: ["Saurabh Ingale", "Creative Developer", "Frontend Developer", "AI", "React", "Next.js", "Three.js"],
  authors: [{ name: "Saurabh Ingale" }],
  openGraph: { type: "website", title: "Saurabh Ingale — Creative Developer", description: "Building thoughtful digital experiences at the edge of design and technology.", siteName: "Saurabh Ingale" },
  twitter: { card: "summary_large_image", title: "Saurabh Ingale — Creative Developer", description: "Building thoughtful digital experiences at the edge of design and technology." },
  robots: { index: true, follow: true }
};
export const viewport: Viewport = { themeColor: "#070812", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
