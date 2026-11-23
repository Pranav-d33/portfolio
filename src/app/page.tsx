import type { Metadata } from "next";
import AppShell from "./components/AppShell";
import { baseUrl, caseStudyPath, projectCaseStudies } from "@/lib/portfolioData";

const BASE_URL = baseUrl;

export const metadata: Metadata = {
  title: "Pranav Dhiran — AI Engineer & Researcher",
  description:
    "Small language models, model architecture, and neuro-symbolic AI. Research and engineering by Pranav Dhiran.",
  keywords: [
    "AI Engineer",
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
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: "/",
    types: { "text/plain": "/llms.txt" },
  },
  openGraph: {
    title: "Pranav Dhiran — AI Engineer & Researcher",
    description:
      "Small language models, model architecture, and neuro-symbolic AI. Research and engineering by Pranav Dhiran.",
    url: "/",
    type: "website",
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
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pranav Dhiran",
  url: BASE_URL,
  image: `${BASE_URL}/portfolio_image.jpeg`,
  jobTitle: "AI Engineer & Researcher",
  description:
    "AI research and engineering focused on small language models, model architecture, and neuro-symbolic AI.",
  email: "dhiranpranav72@gmail.com",
  sameAs: [
    "https://github.com/Pranav-d33",
    "https://linkedin.com/in/prannav-dhiran",
    "https://x.com/Prannav_ai",
  ],
  knowsAbout: [
    "Small Language Models",
    "Mechanistic Interpretability",
    "Neuro-symbolic AI",
    "Transformer Pre-training",
    "LoRA Fine-tuning",
    "Multi-Agent Systems",
    "MCP Server Engineering",
    "Reinforcement Learning from Human Feedback",
    "Software Defined Radio",
    "RAG Pipelines",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Shri Guru Gobind Singhji Institute of Engineering and Technology",
    address: "Nanded, Maharashtra, India",
  },
  award: [
    "National Finalist — Smart India Hackathon 2024",
    "National Finalist — Smart India Hackathon 2025",
    "Global Finalist Top 6 — UWA Hack For Impact 2026",
  ],
};

const creativeWorks = projectCaseStudies.map((project) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: project.title,
  url: `${BASE_URL}${caseStudyPath(project.slug)}`,
  author: { "@type": "Person", name: "Pranav Dhiran" },
  description: project.thesis,
  keywords: project.stack.join(", "),
  sameAs: project.links.filter((link) => link.external).map((link) => link.href),
}));

const structuredData = [personSchema, ...creativeWorks];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <AppShell />
    </>
  );
}
