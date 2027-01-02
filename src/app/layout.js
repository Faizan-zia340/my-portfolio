import { JetBrains_Mono, Manrope } from "next/font/google";
import Preloader from "@/components/preloader";
import "./globals.css";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const SITE = "https://my-portfolio-six-gamma-83.vercel.app";
const TITLE = "Muhammad Faizan | Cloud Data Engineer and MERN Developer in Karachi";
const DESCRIPTION =
  "Muhammad Faizan is a cloud data engineer and MERN developer in Karachi, Pakistan, open to opportunities. Pipelines with AWS, Snowflake and Kafka. Apps with React and Node.js.";

const PERSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Faizan",
  url: SITE,
  image: `${SITE}/images/og-banner.png`,
  jobTitle: "Cloud Data Engineer and MERN Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Federal Urdu University of Arts, Science and Technology",
  },
  knowsAbout: [
    "Data Engineering",
    "AWS",
    "Snowflake",
    "Apache Kafka",
    "Apache Airflow",
    "MERN Stack",
    "React",
    "Node.js",
    "MongoDB",
  ],
  sameAs: [
    "https://www.linkedin.com/in/muhammadfaizan-zia/",
    "https://github.com/Faizan-zia340",
    "https://x.com/FaizanZia15984",
    "https://www.fiverr.com/faizy_sheikh340",
  ],
};

export const metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    "Muhammad Faizan, Cloud Data Engineer Karachi, Data Engineer Pakistan, MERN Developer Karachi, AWS, Snowflake, Apache Kafka, Apache Airflow, React, Node.js, MongoDB",
  authors: [{ name: "Muhammad Faizan", url: SITE }],
  creator: "Muhammad Faizan",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Muhammad Faizan",
    images: [
      {
        url: `${SITE}/images/og-banner.png`,
        width: 1200,
        height: 627,
        alt: "Muhammad Faizan, Cloud Data Engineer and MERN Developer in Karachi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE}/images/og-banner.png`],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0E14",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${mono.variable} ${body.variable} font-body bg-void text-ink antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_LD) }}
        />
        <Preloader />
        {children}
      </body>
    </html>
  );
}
