import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { ScrollControls } from "@/components/ui/ScrollControls";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: {
    default: "Hayat Abdulfetah — Full-Stack Developer",
    template: "%s | Hayat Abdulfetah",
  },
  description:
    "Fourth-Year Software Engineering student building full-stack web applications with Next.js, React, TypeScript, Node.js, and MongoDB.",
  keywords: [
    "Hayat Abdulfetah",
    "Full-Stack Developer",
    "Software Engineering",
    "ASTU",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Addis Ababa",
  ],
  authors: [{ name: profile.name, url: profile.githubUrl }],
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Hayat Abdulfetah — Full-Stack Developer",
    description:
      "Fourth-Year Software Engineering student building full-stack web applications with Next.js, React, TypeScript, Node.js, and MongoDB.",
    siteName: "Hayat Abdulfetah — Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/hayat.png",
        width: 800,
        height: 800,
        alt: "Hayat Abdulfetah — Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hayat Abdulfetah — Full-Stack Developer",
    description:
      "Fourth-Year Software Engineering student building full-stack web applications with Next.js, React, TypeScript, Node.js, and MongoDB.",
    images: ["/images/hayat.png"],
  },
};

const themeInitScript = `
(function() {
  try {
    var key = 'hayat-portfolio-theme';
    var stored = localStorage.getItem(key);
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored ? stored === 'dark' : prefersDark;
    var root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-bg text-ink antialiased">
        <ThemeProvider>
          <ScrollControls />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-fg"
          >
            Skip to main content
          </a>
          <div className="flex min-h-screen flex-col overflow-x-hidden">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
