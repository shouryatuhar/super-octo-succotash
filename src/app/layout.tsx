import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0B0B0C",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://shouryatuhar.vercel.app"),
  title: {
    default: "Shourya Tuhar | Software Engineer",
    template: "%s | Shourya Tuhar",
  },
  description:
    "Computer science undergraduate and software engineer building backend systems, distributed infrastructure, and developer tools. Currently working on Reprism and Jobloom.",
  openGraph: {
    title: "Shourya Tuhar | Software Engineer",
    description:
      "Backend systems, distributed infrastructure, and developer tools. Currently building Reprism and Jobloom.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shourya Tuhar | Software Engineer",
    description:
      "Computer science undergraduate and software engineer building backend systems, distributed infrastructure, and developer tools.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
