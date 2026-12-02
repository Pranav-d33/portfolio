"use client";

import React, { useState } from "react";

interface ResumeEntryProps {
  title: string;
  org?: React.ReactNode;
  date?: string;
  description?: string;
  details?: string[];
}

/** Below 640px only the first two bullets show; CSS hides the rest until expanded. */
const VISIBLE_ON_PHONE = 2;

export function ResumeEntry({ title, org, date, description, details }: ResumeEntryProps) {
  const [expanded, setExpanded] = useState(false);
  const hidden = details ? details.length - VISIBLE_ON_PHONE : 0;

  return (
    <div className={`resume-entry${expanded ? " is-expanded" : ""}`}>
      {date && <p className="resume-entry-date">{date}</p>}
      <h3 className="resume-entry-title">{title}</h3>
      {org && <p className="resume-entry-org">{org}</p>}
      {description && <p className="resume-entry-desc">{description}</p>}
      {details && details.length > 0 && (
        <ul className="resume-entry-details">
          {details.map((d, i) => (
            <li
              key={i}
              className={`resume-entry-detail${i >= VISIBLE_ON_PHONE ? " resume-entry-detail--extra" : ""}`}
            >
              {d}
            </li>
          ))}
        </ul>
      )}
      {hidden > 0 && (
        <button
          type="button"
          className="resume-entry-more"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : `Show ${hidden} more`}
        </button>
      )}
    </div>
  );
}
