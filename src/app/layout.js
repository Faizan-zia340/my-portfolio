import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Muhammad Faizan Zia - MERN Stack Developer",
  description: "Passionate MERN stack developer from Pakistan specializing in modern web applications",
  keywords: "MERN Stack Developer, React, Node.js, MongoDB, Express.js, Web Developer, Pakistan",
  authors: [{ name: "Muhammad Faizan Zia" }],
  creator: "Muhammad Faizan Zia",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://your-domain.com",
    title: "Muhammad Faizan Zia - MERN Stack Developer",
    description: "Passionate MERN stack developer from Pakistan specializing in modern web applications",
    siteName: "Faizan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Faizan Zia - MERN Stack Developer",
    description: "Passionate MERN stack developer from Pakistan specializing in modern web applications",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
