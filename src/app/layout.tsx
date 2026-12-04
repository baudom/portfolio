import type { Metadata } from "next";
import {
  Google_Sans as Sans,
  Google_Sans_Code as Code,
} from "next/font/google";
import "./globals.css";
import { FC } from "react";
import Footer from "@/components/Footer";
import { WithChildren } from "@/types/react";
import quickLinks from "@/utils/quick-links";

const sansFont = Sans({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-sans",
});

const monoFont = Code({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-mono",
});

export async function generateMetadata(): Promise<Metadata> {
  const name = "Dominik Baurecht",
    title = `Dominik Baurecht | Senior Full-Stack Software Entwickler`,
    description =
      "Portfolio von Dominik Baurecht - Senior Full-Stack Software-Entwickler aus Augsburg mit Fokus auf React, ASP.NET, Java und DevOps.",
    descriptionShort =
      "Portfolio von Dominik Baurecht - Full-Stack Entwicklung & DevOps.";

  const siteUrl = process.env.NEXT_PUBLIC_URL || "https://www.baudom.de";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${name}`, // for any other upcoming sub paths
    },
    description,
    keywords: [
      name,
      "Full-Stack Developer",
      "Software Entwickler",
      "React",
      "Next.js",
      "TypeScript",
      "C#",
      ".NET",
      "Java",
      "Augsburg",
      "Portfolio",
      "Web Development",
    ],
    authors: [{ name }],
    creator: name,
    openGraph: {
      type: "website",
      locale: "de_DE",
      url: "/",
      title,
      description,
      siteName: `Portfolio von ${name}`,
      images: [
        {
          url: "/images/GalaxyAvatar.jpg",
          width: 1200,
          height: 630,
          alt: `Avatar von ${name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: descriptionShort,
      images: ["/images/GalaxyAvatar.jpg"],
    },
  };
}

const siteUrl = process.env.NEXT_PUBLIC_URL || "https://www.baudom.de";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dominik Baurecht",
  jobTitle: "Senior Full-Stack Software Entwickler",
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Augsburg",
    addressRegion: "Bayern",
    addressCountry: "DE",
  },
  sameAs: [
    "https://github.com/baudom",
    "https://de.linkedin.com/in/dominik-baurecht",
  ],
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: quickLinks.slice(1).map((link, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: link.title,
    url: siteUrl + link.anchor,
  })),
};

const RootLayout: FC<WithChildren> = ({ children }) => {
  return (
    <html lang="de">
      <head>
        <meta
          name="theme-color"
          content="#283C5F"
        />
        <meta
          name="google-site-verification"
          content={process.env.GOOGLE_VERIFICATION_KEY}
        />
        <script
          defer
          src={process.env.TRACKING_API_HOST}
          data-website-id={process.env.TRACKING_API_KEY}
          data-auto-track={process.env.AUTO_TRACK_ENABLED ?? "false"}
        />
      </head>
      <body
        className={`${sansFont.variable} ${monoFont.variable} antialiased flex flex-col min-h-screen bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([jsonLd, itemListJsonLd]),
          }}
        />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;
