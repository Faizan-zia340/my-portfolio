import { JetBrains_Mono, Manrope } from "next/font/google";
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

const TITLE = "Muhammad Faizan — Full-Stack & Cloud Data Engineer";
const DESCRIPTION =
  "Portfolio of Muhammad Faizan (Karachi, Pakistan): full-stack web apps with React, Node.js and MongoDB, and cloud data pipelines with Snowflake, Kafka, Airflow and AWS.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    "Full-Stack Developer, MERN Stack, Cloud Data Engineer, Data Engineering, Snowflake, Apache Kafka, Apache Airflow, AWS, React, Node.js, Pakistan, Karachi",
  authors: [{ name: "Muhammad Faizan" }],
  creator: "Muhammad Faizan",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Faizan Portfolio",
    images: [
      {
        url: "https://my-portfolio-six-gamma-83.vercel.app/images/og-banner.jpg",
        width: 1200,
        height: 627,
        alt: "Muhammad Faizan — Full-Stack & Cloud Data Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://my-portfolio-six-gamma-83.vercel.app/images/og-banner.jpg"],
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
        {children}
      </body>
    </html>
  );
}
