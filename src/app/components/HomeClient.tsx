"use client";

import React, { useState, useEffect, useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { SystemPromptModal } from "./SystemPromptModal";
import { AgentView } from "./AgentView";
import { ChatWidget } from "./chatbot/ChatWidget";
import { Sidebar } from "./navigation/Sidebar";
import { MobileNav } from "./navigation/MobileNav";
import { UtilityDock } from "./navigation/UtilityDock";
import { SectionHeading } from "./ui/SectionHeading";
import { KineticHero } from "./ui/KineticHero";
import { ExperienceTrack } from "./ui/ExperienceTrack";
import { ProjectsShowcase } from "./ui/ProjectsShowcase";
import { ResearchProfile } from "./ui/ResearchProfile";
import { InkFooter } from "./ui/InkFooter";
import { WritingAndTalks } from "./ui/WritingAndTalks";
import { awards, experience, resumePath } from "@/lib/portfolioData";

function useActiveSection() {
  const [active, setActive] = useState("about");
  useEffect(() => {
    const onScroll = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
      const anchor = window.innerHeight * 0.32;
      let current = "about";
      let closest = Infinity;
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const dist = Math.abs(rect.top - anchor);
        if (rect.top <= anchor && rect.bottom >= 96 && dist < closest) {
          closest = dist;
          current = section.id;
        }
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

const experienceEntries = experience.map((role) => ({
  ...role,
  org: <span className="org-underline">{role.org}</span>,
}));

interface HomeClientProps {
  mainRef?: React.RefObject<HTMLElement | null>;
}

export default function HomeClient({ mainRef }: HomeClientProps) {
  const activeSection = useActiveSection();
  const [isSystemPromptOpen, setIsSystemPromptOpen] = useState(false);
  const [isAgentViewOpen, setIsAgentViewOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const internalMainRef = useRef<HTMLElement>(null);
  const resolvedMainRef = mainRef ?? internalMainRef;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("dhiranpranav72@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:dhiranpranav72@gmail.com";
    }
  };

  return (
    <>
      <Sidebar activeSection={activeSection} />
      <MobileNav activeSection={activeSection} />
      <UtilityDock onOpenAgentView={() => setIsAgentViewOpen(true)} />

      <main
        ref={resolvedMainRef}
        tabIndex={-1}
        className="min-h-screen w-full relative outline-none overflow-x-clip lg:pl-[280px] pb-24 lg:pb-0"
      >
        <section className="hero-section">
          <KineticHero />
        </section>

        <section id="about" className="section about-section relative">
          <Reveal className="max-w-[1200px] mx-auto px-5 md:px-16 lg:px-24">
            <SectionHeading
              label="Background"
              intro="I stopped being impressed by models when I learned how to *build one.*"
            />
            <div className="mt-12 flex flex-col lg:flex-row gap-12 items-start w-full">
              <div className="cine w-[340px] max-w-full aspect-square rounded-lg shrink-0 mx-auto lg:mx-0">
                <img src="/football.jpeg" alt="Pranav playing football" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 w-full grid md:grid-cols-2 gap-12">
                <div>
                  <p className="text-body text-ink-soft leading-body measure mb-4">
                    Everything started with a question I couldn&apos;t put down. I didn&apos;t pick a field so much as a habit — follow a question until it turns into something you can build, test, and hand to someone else. Some questions became models; some became tools; a few became stories worth telling.
                  </p>
                  <p className="text-body text-ink-soft leading-body measure mb-4">
                    Final-year B.Tech, Electronics &amp; Telecom at SGGSIE&amp;T Nanded.
                  </p>
                  <p className="text-body text-ink-soft leading-body measure">
                    Outside work: football and anime.
                  </p>
                </div>
                <div>
                  <h3 className="text-subheading text-ebony-text leading-subheading font-medium mb-6">
                    Recognition
                  </h3>
                  <ul className="space-y-5 about-achievements">
                    {awards.map((a) => (
                      <li key={a} className="text-body text-ink-soft leading-body">
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="experience" className="section experience-section relative bg-paper-deep/40">
          <Reveal className="experience-inner max-w-[1200px] mx-auto px-5 md:px-16 lg:px-24">
            <SectionHeading
              label="Experience"
              intro="Then I took it out of the paper and into *real systems.*"
            />
            <ExperienceTrack entries={experienceEntries} />
          </Reveal>
        </section>

        <section id="research" className="section research-section">
          <Reveal className="max-w-[1200px] mx-auto px-5 md:px-16 lg:px-24">
            <SectionHeading
              label="Research"
              intro="Fluent isn't the same as right, so I gave the model a *map.*"
            />
            <ResearchProfile />
          </Reveal>
        </section>

        <section id="writing" className="section relative bg-paper-deep/40">
          <Reveal className="max-w-[1200px] mx-auto px-5 md:px-16 lg:px-24">
            <SectionHeading
              label="Writing and talks"
              intro="You don't understand it until you can *teach it.*"
            />
            <WritingAndTalks />
          </Reveal>
        </section>

        <ProjectsShowcase />

        <section id="contact" className="section contact-section bg-paper-deep/40">
          <Reveal className="max-w-[1200px] mx-auto px-5 md:px-16 lg:px-24">
            <SectionHeading
              label="Contact"
              intro="Cold emails *work.*"
            />
            <p className="contact-intro">
              Currently interested in AI research internships, open-source collaborations, and systems engineering opportunities. Write to me about research, open source, or anything here you think I got wrong.
            </p>

            <div className="mt-14 grid md:grid-cols-12 gap-10 items-start">
              <div className="md:col-span-6">
                <div className="text-small text-ink-faint mb-3">Email</div>
                <button
                  onClick={copyEmail}
                  className="group inline-flex items-center gap-3 text-[clamp(20px,3vw,30px)] font-serif text-ebony-text hover:text-accent transition-colors text-left"
                  type="button"
                >
                  dhiranpranav72@gmail.com
                  <span className="w-11 h-11 shrink-0 rounded-full border border-rule flex items-center justify-center group-hover:border-ebony-text transition-colors">
                    {copied ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                    )}
                  </span>
                </button>
                <div className="mt-2 text-small text-ink-faint h-5" aria-live="polite">
                  {copied ? "Copied to clipboard" : "Click to copy"}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={resumePath} target="_blank" rel="noreferrer" className="btn-primary">
                    Resume (PDF)
                  </a>
                  <button onClick={() => setIsSystemPromptOpen(true)} className="btn-secondary" type="button">
                    View system prompt
                  </button>
                  <button onClick={() => setIsAgentViewOpen(true)} className="btn-secondary" type="button">
                    Read as an agent
                  </button>
                </div>
              </div>

              <div className="md:col-span-5 md:col-start-8">
                <div className="text-small text-ink-faint mb-3">Elsewhere</div>
                <div>
                  {[
                    { label: "GitHub", handle: "Pranav-d33", href: "https://github.com/Pranav-d33" },
                    { label: "LinkedIn", handle: "prannav-dhiran", href: "https://linkedin.com/in/prannav-dhiran" },
                    { label: "Substack", handle: "ashborn2", href: "https://ashborn2.substack.com" },
                    { label: "X", handle: "@Prannav_ai", href: "https://x.com/Prannav_ai" },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between min-h-11 py-3 border-b border-rule !no-underline"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-serif text-[20px] text-ebony-text group-hover:underline underline-offset-4">{link.label}</span>
                        <span className="font-mono text-[13px] text-ink-faint">{link.handle}</span>
                      </span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-ink-faint group-hover:text-ebony-text transition-colors" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <InkFooter />

      <SystemPromptModal isOpen={isSystemPromptOpen} onClose={() => setIsSystemPromptOpen(false)} />
      <AgentView isOpen={isAgentViewOpen} onClose={() => setIsAgentViewOpen(false)} />
      <ChatWidget />
    </>
  );
}
