"use client";

import { teamAnchors } from "@/content/team";

export function SectionAnchors() {
  return (
    <nav aria-label="Team sections" className="mt-8">
      <ul className="flex flex-wrap gap-3">
        {teamAnchors.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="inline-flex min-h-12 items-center rounded-full border border-teal/30 bg-white px-4 text-sm font-medium text-deep hover:bg-mint"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
