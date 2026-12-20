import type { Metadata, Viewport } from "next";
import { Inter, Bebas_Neue, IBM_Plex_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F5EFE4",
};

export const metadata: Metadata = {
  metadataBase: new URL((process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")),
  title: "AI WITH COLE | Master AI with sir cole",
  description:
    "Master AI with sir cole from idea to final cinematic film. Learn prompting, character consistency, storytelling, image generation, animation, voiceovers, sound design, editing, and distribution using Cole's viral AI workflow.",
  keywords: [
    "AI with Cole",
    "Cole AI Filmmaking",
    "AI movie course",
    "AI storytelling",
    "AI films",
    "AI video generation",
    "AI animation",
    "Character consistency",
    "Midjourney",
    "Flux",
    "Runway",
    "Kling AI",
    "ElevenLabs",
    "Grok",
    "AI content creation",
  ],
  authors: [{ name: "Cole" }],
  icons: {
    icon: "/ai-with-cole_result.avif",
    shortcut: "/ai-with-cole_result.avif",
    apple: "/ai-with-cole_result.avif",
  },
  openGraph: {
    title: "AI WITH COLE | Master AI with sir cole",
    description:
      "Learn how to use AI for scripting, storyboards, images, videos, posters, video call, youtube automation with prompts and best tools.",
    url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    type: "website",
    locale: "en_US",
    siteName: "AI WITH COLE",
    images: [
      {
        url: "/ai-with-cole_result.avif",
        width: 1200,
        height: 630,
        alt: "AI WITH COLE — Master AI sir cole",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI WITH COLE | Master AI sir cole",
    description:
      "Create cinematic AI films using modern AI tools and professional workflows.",
    images: ["/ai-with-cole_result.avif"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="linen"
      className={`${inter.variable} ${bebasNeue.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const saved = localStorage.getItem("aiwithcole-theme");
                if (saved === "espresso") {
                  document.documentElement.setAttribute("data-theme", "espresso");
                } else {
                  document.documentElement.setAttribute("data-theme", "linen");
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] font-sans antialiased selection:bg-[#E3342A] selection:text-white transition-colors duration-300">
        <SmoothScroll />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
