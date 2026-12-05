export type Section = {
  id: string;
  heading: string;
  body: string[];
  defaultOpen?: boolean;
};

export type ProofPoint = {
  label: string;
  text: string;
};

export type Hero = {
  name?: string;
  tagline: string;
  subtitle?: string;
};

export type Cta = { text: string; href: string };

export type Portrait = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type HomeContent = {
  title: string;
  description: string;
  name: string;
  role: string;
  tagline: string;
  portrait: Portrait;
  primaryCta: Cta;
  secondaryCta: Cta;
};

export type Page = {
  slug: string;
  title: string;
  hero: Hero;
  proofPoints?: ProofPoint[];
  sections: Section[];
  cta?: Cta;
};

export type Brand = { name: string };

export type HighlightGroup = { heading: string; items: string[] };

export type Role = {
  company: string;
  title: string;
  workLevel?: string;
  period?: string;
  context: string;
  body?: string[];
  highlights?: string[];
  brands?: Brand[];
  brandsCaption?: string;
  highlightGroups?: HighlightGroup[];
  stack?: string[];
};

export type ProjectStatus = "live" | "in-progress" | "learning" | "shipped";

export type Project = {
  name: string;
  status: ProjectStatus;
  problem?: string;
  approach?: string;
  insight?: string;
  stack?: string[];
  links?: { label: string; href: string }[];
};

export type ContactField = {
  name: string;
  label: string;
  type: "text" | "email" | "textarea";
  required: boolean;
  rows?: number;
};

export type ContactForm = {
  fields: ContactField[];
  submitLabel: string;
  bypassNote: string;
  successMessage: string;
};
