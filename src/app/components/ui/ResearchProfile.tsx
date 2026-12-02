"use client";

import { ArrowUpRight } from "lucide-react";
import { academicService, profile, publications, researchInterests } from "@/lib/portfolioData";

export function ResearchProfile() {
  return (
    <div className="research-grid">
      <div className="research-col">
        <div className="research-block">
          <h3 className="research-label">Publications</h3>
          <ul className="research-list">
            {publications.map((paper) => (
              <li key={paper.href}>
                <a href={paper.href} target="_blank" rel="noopener noreferrer" className="pub-card">
                  <span className="pub-status">{paper.status}</span>
                  <span className="pub-title">
                    {paper.title}
                    <ArrowUpRight className="pub-arrow" aria-hidden="true" />
                  </span>
                  <span className="pub-subtitle">{paper.subtitle}</span>
                  <span className="pub-authors">
                    {paper.authors.map((name, j) => (
                      <span key={name}>
                        {name === profile.name ? <strong>{name}</strong> : name}
                        {j < paper.authors.length - 1 ? ", " : null}
                      </span>
                    ))}
                  </span>
                  <span className="pub-meta">
                    {paper.authorship} · {paper.venue}
                  </span>
                  <span className="pub-source">OpenReview</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="research-block">
          <h3 className="research-label">Peer review</h3>
          <ul className="research-list">
            {academicService.map((service) => (
              <li key={service.href} className="service-row">
                <div className="service-main">
                  <span className="service-role">{service.role}</span>
                  <span className="service-venue">{service.venue}</span>
                </div>
                <a
                  href={service.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-link"
                >
                  {service.linkLabel}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="research-block">
        <h3 className="research-label">Interests</h3>
        <ol className="interest-list">
          {researchInterests.map((interest, i) => (
            <li key={interest} className="interest-item">
              <span className="interest-n">{String(i + 1).padStart(2, "0")}</span>
              {interest}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
