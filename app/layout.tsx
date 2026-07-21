import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "Plato-Plateau";
const basePath = process.env.GITHUB_PAGES === "true" ? `/${repoName}` : "";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "From Plato to Plateau — An Interactive Atlas of Tilings",
  description:
    "Explore convex, non-convex, and soft tiling regions through an interactive symbolic plane and tiling viewer.",
  keywords: ["tilings", "tessellations", "geometry", "symbolic plane", "convex mosaics", "non-convex tilings", "soft cells", "Alain Goriely", "Gábor Domokos"],
  authors: [{ name: "From Plato to Plateau" }],
  openGraph: {
    title: "From Plato to Plateau",
    description: "An interactive atlas of the symbolic plane and its three tiling regions.",
    type: "website",
    images: [{ url: "/og.png", width: 1729, height: 910, alt: "From Plato to Plateau interactive tiling atlas" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "From Plato to Plateau",
    description: "An interactive atlas of the symbolic plane and its three tiling regions.",
    images: ["/og.png"],
  },
  icons: { icon: `${basePath}/favicon.svg`, shortcut: `${basePath}/favicon.svg` },
};

export const viewport: Viewport = {
  themeColor: "#f5f3ec",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={{ "--font-sans": "Arial, Helvetica, sans-serif", "--font-display": "Georgia, serif", "--font-mono": "ui-monospace, SFMono-Regular, Menlo, monospace" } as React.CSSProperties}>
        {children}
      </body>
    </html>
  );
}
