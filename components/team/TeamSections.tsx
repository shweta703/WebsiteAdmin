"use client";

import { TeamGrid } from "@/components/team/TeamGrid";
import { teamSections } from "@/content/team";

export function TeamSections() {
  return (
    <>
      {teamSections.map((section) => (
        <TeamGrid
          key={section.id}
          id={section.id}
          title={section.title}
          subtitle={section.subtitle}
          people={[...section.people]}
          tone={section.tone}
          kind={section.kind}
          centred={section.centred}
          columns={"columns" in section ? section.columns : 4}
          priorityCount={section.priorityCount}
        />
      ))}
    </>
  );
}
