export default function robots() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://my-portfolio-six-gamma-83.vercel.app"
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/resumes/",
    },
    sitemap: `${base}/sitemap.xml`,
  }
}
