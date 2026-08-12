import type { ContactForm, Page } from "./types";

export const contact: Page = {
  slug: "/contact",
  title: "Contact · Ernest Annor",
  hero: {
    name: "Get in touch",
    tagline:
      "I'm open to senior engineering roles, contract work and interesting conversations. I reply to everything.",
  },
  sections: [
    {
      id: "permanent-roles",
      heading: "Permanent roles",
      defaultOpen: true,
      body: [
        "Senior software engineering positions where I can own features end to end and grow toward architecture.",
      ],
    },
    {
      id: "contract-work",
      heading: "Contract work",
      defaultOpen: true,
      body: ["Available through my limited company for project based work."],
    },
    {
      id: "everything-else",
      heading: "Everything else",
      defaultOpen: true,
      body: [
        "If you're building something interesting and want to talk it through, that's welcome too.",
      ],
    },
  ],
};

export const contactForm: ContactForm = {
  bypassNote:
    "Prefer your own mail client? Email me directly and I'll reply from there.",
  fields: [
    { name: "name", label: "Your name", type: "text", required: true },
    { name: "email", label: "Email address", type: "email", required: true },
    {
      name: "message",
      label: "Message",
      type: "textarea",
      required: true,
      rows: 6,
    },
  ],
  submitLabel: "Send message",
  successMessage: "Thanks, that's come through. I'll get back to you shortly.",
  errorMessage:
    "Something went wrong sending that. Please email me directly instead.",
};

export const location = { base: "London", note: "Open to hybrid and remote" };

export const contactLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ernest-wiafe-annor-3b76667/",
  },
  { label: "GitHub", href: "https://github.com/we2annor" },
  { label: "Email", href: "mailto:we2annor@gmail.com" },
  // { label: "X", href: "https://x.com/yourhandle" },  // add when you want it
];
