import type { Metadata, Viewport } from "next";
import {
  Google_Sans as Sans,
  Google_Sans_Code as Code,
} from "next/font/google";
import "./globals.css";
import { FC } from "react";
import Footer from "@/components/Footer";
import { WithChildren } from "@/types/react";
import quickLinks from "@/utils/quick-links";
import {
  EMPLOYER_NAME,
  PERSON_HANDLE,
  PERSON_JOB_TITLE,
  PERSON_NAME,
  PROFILE_SKILLS,
  SAME_AS_LINKS,
  SEO_KEYWORDS,
  SITE_DESCRIPTION,
  SITE_DESCRIPTION_SHORT,
  SITE_TITLE,
  SITE_URL,
} from "@/utils/seo";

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

export const viewport: Viewport = {
  themeColor: "#283C5F",
};

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: SITE_TITLE,
      template: `%s | ${PERSON_NAME}`,
    },
    description: SITE_DESCRIPTION,
    keywords: SEO_KEYWORDS,
    authors: [{ name: PERSON_NAME, url: SITE_URL }],
    creator: PERSON_NAME,
    publisher: PERSON_NAME,
    alternates: {
      canonical: "/",
    },
    robots: {
      index: true,
      follow: true,
    },
    ...(process.env.GOOGLE_VERIFICATION_KEY && {
      verification: {
        google: process.env.GOOGLE_VERIFICATION_KEY,
      },
    }),
    openGraph: {
      type: "website",
      locale: "de_DE",
      url: "/",
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      siteName: `Portfolio von ${PERSON_NAME}`,
      images: [
        {
          url: "/images/GalaxyAvatar.jpg",
          width: 1080,
          height: 1080,
          alt: `Avatar von ${PERSON_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_TITLE,
      description: SITE_DESCRIPTION_SHORT,
      images: [
        {
          url: "/images/GalaxyAvatar.jpg",
          alt: `Avatar von ${PERSON_NAME}`,
        },
      ],
    },
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PERSON_NAME,
      alternateName: PERSON_HANDLE,
      jobTitle: PERSON_JOB_TITLE,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      image: `${SITE_URL}/images/GalaxyAvatar.jpg`,
      worksFor: {
        "@type": "Organization",
        name: EMPLOYER_NAME,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Augsburg",
        addressRegion: "Bayern",
        addressCountry: "DE",
      },
      knowsLanguage: ["de", "en"],
      knowsAbout: [...PROFILE_SKILLS, "Full-Stack Development", "DevOps"],
      sameAs: [...SAME_AS_LINKS],
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: "de",
      mainEntity: {
        "@id": `${SITE_URL}/#person`,
      },
    },
    {
      "@type": "ItemList",
      itemListElement: quickLinks.slice(1).map((link, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: link.title,
        url: `${SITE_URL}/${link.anchor}`,
      })),
    },
  ],
};

const RootLayout: FC<WithChildren> = ({ children }) => {
  return (
    <html lang="de">
      <head>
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
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;
