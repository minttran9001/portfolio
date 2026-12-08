export const SECTIONS = ["about", "experience", "projects", "skills"] as const;
export type SectionId = (typeof SECTIONS)[number];
