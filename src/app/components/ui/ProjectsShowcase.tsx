"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { caseStudyPath, projectCaseStudies } from "@/lib/portfolioData";
import { MOTION } from "@/lib/motion";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SectionHeading } from "./SectionHeading";
import { Tag, Tags } from "./Tag";

function ProjectMedia({
  src,
  alt,
  featured = false,
}: {
  src: string;
  alt: string;
  featured?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reveal = prefersReducedMotion || inView;

  return (
    <div
      ref={ref}
      className={`project-block__media ${featured ? "project-block__media--featured" : ""}`}
    >
      {/* clip lives on a child: IntersectionObserver treats a fully clipped target as never visible */}
      <motion.div
        className="project-block__media-wipe"
        initial={prefersReducedMotion ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
        animate={reveal ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
        transition={{ duration: 1.1, ease: [0.77, 0, 0.18, 1] }}
      >
        <motion.div
          className="project-block__media-inner"
          style={prefersReducedMotion ? undefined : { y }}
        >
          <motion.img
            src={src}
            alt={alt}
            className="project-block__image"
            initial={prefersReducedMotion ? false : { scale: 1.15 }}
            animate={reveal ? { scale: 1 } : undefined}
            transition={{ duration: 1.6, ease: MOTION.easeOutExpo }}
          />
        </motion.div>
      </motion.div>
    </div>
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
    <RevealOnScroll delay={index * MOTION.staggerSlow} duration={MOTION.slow}>
      <motion.article
        id={`project-${project.slug}`}
        className={`project-block ${reverse ? "project-block--reverse" : ""} ${featured ? "project-block--featured" : ""}`}
        whileHover={{ y: -4 }}
        transition={MOTION.springEditorial}
        onClick={() => router.push(caseStudyPath(project.slug))}
      >
        {!featured && (
          <span className="section-label project-block__index">{indexLabel}</span>
        )}

        {project.coverImage && (
          <ProjectMedia
            src={project.coverImage}
            alt={project.title}
            featured={featured}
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
          <Tags>
            {project.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </Tags>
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
      </motion.article>
    </RevealOnScroll>
  );
}

export function ProjectsShowcase() {
  const [showMore, setShowMore] = useState(false);
  return (
    <section id="projects" className="section projects-section">
      <SectionHeading
        title="What I built *along the way.*"
        className="max-w-[1200px] mx-auto px-6 md:px-16 lg:px-24"
      />
      <div className="projects-showcase max-w-[1200px] mx-auto px-6 md:px-16 lg:px-24">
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
    </section>
  );
}
