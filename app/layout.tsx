import type { Metadata } from "next";
import { Inter, Calistoga, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { EMBED_SCRIPT, EmbedBridge } from "@/components/EmbedBridge";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const calistoga = Calistoga({
  variable: "--font-calistoga",
  weight: "400",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.roshanlalyogi.dev"),
  title: {
    default: "Roshan Lal Yogi | Flutter and AI developer",
    template: "%s | Roshan Lal Yogi",
  },
  description: "Roshan Lal Yogi is a research intern at Samsung R&D Institute India who builds voice assistants, VS Code extensions and mobile apps with Flutter and AI.",
  openGraph: { type: "website", siteName: "Roshan Lal Yogi" },
  twitter: { card: "summary_large_image" },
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
      className={`${inter.variable} ${calistoga.variable} ${geistMono.variable} h-full antialiased data-embed:[scrollbar-width:none]`}
    >
      <body className="min-h-full flex flex-col selection:bg-mono-900 selection:text-mono-50 dark:selection:bg-mono-50 dark:selection:text-mono-900">
        {/* Marks pages opened inside the home screen's device frame. */}
        <script dangerouslySetInnerHTML={{ __html: EMBED_SCRIPT }} />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
        >
          <SiteHeader />
          <EmbedBridge />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
