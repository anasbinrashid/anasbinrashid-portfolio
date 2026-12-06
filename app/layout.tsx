import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const title = `${profile.name} | Software Engineer — AI/ML & Cloud`;

export const metadata: Metadata = {
  metadataBase: new URL(`${profile.siteUrl}/`),
  title,
  description: profile.description,
  applicationName: `${profile.name} — Portfolio`,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  keywords: [
    profile.name,
    "Software Engineer",
    "AI Engineer",
    "Machine Learning",
    "RAG",
    "Generative AI",
    "DevOps",
    "Kubernetes",
    "AWS",
    "FAST NUCES",
    "Pakistan",
    "Portfolio",
  ],
  alternates: { canonical: `${profile.siteUrl}/` },
  openGraph: {
    type: "profile",
    url: `${profile.siteUrl}/`,
    siteName: `${profile.name} — Portfolio`,
    title,
    description: profile.description,
    locale: "en_US",
    firstName: "Anas",
    lastName: "Bin Rashid",
    username: profile.githubUser,
  },
  twitter: { card: "summary", title, description: profile.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0c1418",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: `${profile.siteUrl}/`,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: profile.company },
  alumniOf: { "@type": "CollegeOrUniversity", name: "FAST National University of Computer and Emerging Sciences" },
  address: { "@type": "PostalAddress", addressLocality: "Rawalpindi", addressCountry: "PK" },
  email: `mailto:${profile.email}`,
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: ["Generative AI", "Retrieval-Augmented Generation", "Machine Learning", "DevOps", "Cloud Computing", "Kubernetes", "Parallel Computing"],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
