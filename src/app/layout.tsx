import type { Metadata, Viewport } from "next";
import { Fraunces, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// No weight list: loads the variable font, so the browser can pick the
// optical-size cut for each size.
const newsreader = Fraunces({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pranavdhiran.me"),
  title: {
    default: "Pranav Dhiran — AI Engineer & Researcher",
    template: "%s | Pranav Dhiran",
  },
  description:
      "Small language models, model architecture, and neuro-symbolic AI. Research and engineering by Pranav Dhiran.",
  keywords: [
    "AI Engineer",
    "Machine Learning",
    "Small Language Models",
    "Mechanistic Interpretability",
    "Neuro-symbolic AI",
    "LLM",
    "Transformer",
    "Multi-Agent Systems",
    "Reinforcement Learning",
    "MCP Server",
    "Software Defined Radio",
    "RAG",
    "Portfolio",
    "Pranav Dhiran",
  ],
  authors: [{ name: "Pranav Dhiran" }],
  creator: "Pranav Dhiran",
  generator: "Next.js",
  // agent-readable mirror of this site
  alternates: {
    types: { "text/plain": "/llms.txt" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Pranav Dhiran — AI Engineer & Researcher",
    description:
      "Small language models, model architecture, and neuro-symbolic AI. Research and engineering by Pranav Dhiran.",
    url: "/",
    siteName: "Pranav Dhiran",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/portfolio_image.jpeg",
        width: 1200,
        height: 630,
        alt: "Pranav Dhiran — AI Engineer & Researcher",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pranav Dhiran — AI Engineer & Researcher",
    description:
      "Small language models, model architecture, and neuro-symbolic AI. Research and engineering by Pranav Dhiran.",
    images: ["/portfolio_image.jpeg"],
    creator: "@Prannav_ai",
  },
  verification: {
    google: "QSa6WMghgjY4JfhcOMcr61kYyNr0OjIklRckSjuTY40",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#151311" },
    { media: "(prefers-color-scheme: light)", color: "#F4F1EA" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var e=localStorage.getItem("theme");if(e==="dark"||(e!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(t){}})()`
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "wint66rw2x");`
          }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
