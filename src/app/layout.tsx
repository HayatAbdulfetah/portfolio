import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { profile } from "@/data/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Hayat Abdulfetah — Full-Stack Developer",
    template: "%s | Hayat Abdulfetah",
  },
  description:
    "Personal developer portfolio of Hayat Abdulfetah — Fourth-Year Software Engineering Student at ASTU and Full-Stack Developer building modern web applications.",
  keywords: [
    "Hayat Abdulfetah",
    "Full-Stack Developer",
    "Software Engineering",
    "ASTU",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Addis Ababa",
  ],
  authors: [{ name: profile.name, url: profile.githubUrl }],
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Hayat Abdulfetah — Full-Stack Developer",
    description:
      "Fourth-Year Software Engineering Student at ASTU building responsive frontends and full-stack web applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hayat Abdulfetah — Full-Stack Developer",
    description:
      "Fourth-Year Software Engineering Student at ASTU building responsive frontends and full-stack web applications.",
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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-bg text-ink antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-fg"
          >
            Skip to main content
          </a>
          <div className="flex min-h-screen flex-col">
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
