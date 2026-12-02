"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { caseStudyPath, projectCaseStudies } from "@/lib/portfolioData";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "./SectionHeading";

/** Wipes in once, like a film cut; no parallax. The unclipped wrapper watches
 *  the viewport: a fully clipped target never reports as in view. */
function ProjectMedia({ src, alt }: { src: string; alt: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="project-block__media cine"
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div
        variants={{ hidden: { clipPath: "inset(0% 100% 0% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.1, ease: [0.77, 0, 0.18, 1] }}
      >
        <motion.img
          src={src}
          alt={alt}
          className="project-block__image"
          variants={{ hidden: { scale: 1.12 }, shown: { scale: 1 } }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.div>
    </motion.div>
  );
}

function ProjectBlock({
  project,
  index,
}: {
  project: (typeof projectCaseStudies)[number];
  index: number;
}) {
  const router = useRouter();
  const githubLink = project.links.find((link) => link.href.includes("github.com"));
  const fallbackLink = !githubLink ? project.links[0] : undefined;
  const reverse = index % 2 === 1 && index !== 2;
  const featured = index === 2;
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <article
        id={`project-${project.slug}`}
        className={`project-block ${reverse ? "project-block--reverse" : ""} ${featured ? "project-block--featured" : ""}`}
        onClick={() => router.push(caseStudyPath(project.slug))}
      >
        {!featured && (
          <span className="section-label project-block__index">{indexLabel}</span>
        )}

        {project.coverImage && (
          <ProjectMedia
            src={project.coverImage}
            alt={project.title}
          />
        )}

        <div className="project-block__body">
          {featured && (
            <span className="section-label project-block__index project-block__index--inline">
              {indexLabel}
            </span>
          )}
          <div className="flex items-baseline justify-between gap-4 mb-1">
            <h3 className="resume-entry-title">{project.title}</h3>
            <ArrowUpRight className="w-4 h-4 text-t3 shrink-0 opacity-60" />
          </div>
          <p className="resume-entry-desc mb-3">{project.hook}</p>
          <p className="project-tags">{project.tags.join(" · ")}</p>
          <div className="project-links">
            <Link
              href={caseStudyPath(project.slug)}
              className="project-link project-link-case"
              onClick={(e) => e.stopPropagation()}
            >
              View case study →
            </Link>
            {githubLink ? (
              <a
                href={githubLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
                onClick={(e) => e.stopPropagation()}
              >
                GitHub →
              </a>
            ) : fallbackLink ? (
              <a
                href={fallbackLink.href}
                target={fallbackLink.external ? "_blank" : undefined}
                rel={fallbackLink.external ? "noopener noreferrer" : undefined}
                className="project-link"
                onClick={(e) => e.stopPropagation()}
              >
                {fallbackLink.label} →
              </a>
            ) : null}
          </div>
        </div>
    </article>
  );
}

export function ProjectsShowcase() {
  const [showMore, setShowMore] = useState(false);
  return (
    <section id="projects" className="section projects-section">
      <Reveal className="max-w-[1200px] mx-auto px-5 md:px-16 lg:px-24">
      <SectionHeading
        label="Projects"
        intro="What I built *along the way.*"
      />
      <div className="projects-showcase">
        {projectCaseStudies.slice(0, 3).map((project, index) => (
          <ProjectBlock key={project.slug} project={project} index={index} />
        ))}
        <div id="more-projects" hidden={!showMore}>
          {projectCaseStudies.slice(3).map((project, index) => (
            <ProjectBlock key={project.slug} project={project} index={index + 3} />
          ))}
        </div>
        <button type="button" className="project-link" aria-expanded={showMore} aria-controls="more-projects" onClick={() => setShowMore(!showMore)}>
          {showMore ? "See less" : "See more"}
        </button>
      </div>
      </Reveal>
    </section>
  );
}
