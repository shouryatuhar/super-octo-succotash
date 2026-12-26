export const SITE = {
  name: "Shourya Tuhar",
  shortMark: "ST",
  role: "Software Engineer",
  location: "India",
  year: "2026",
  email: "shouryatuhar@gmail.com",
  gmailCompose:
    "https://mail.google.com/mail/?view=cm&fs=1&to=shouryatuhar%40gmail.com",
  github: "https://github.com/shouryatuhar",
  socials: [
    {
      label: "GitHub",
      handle: "shouryatuhar",
      href: "https://github.com/shouryatuhar",
    },
    {
      label: "LinkedIn",
      handle: "shourya-tuhar",
      href: "https://www.linkedin.com/in/shourya-tuhar-9110a828b/",
    },
    {
      label: "Medium",
      handle: "@shouryatuhar",
      href: "https://medium.com/@shouryatuhar",
    },
    {
      label: "LeetCode",
      handle: "Shouryaaaa",
      href: "https://leetcode.com/u/Shouryaaaa/",
    },
    {
      label: "CodeChef",
      handle: "soft_wasp_36",
      href: "https://www.codechef.com/users/soft_wasp_36",
    },
  ],
  playlists: {
    gym: "https://open.spotify.com/playlist/0hxKnQ16SMPWGEuO8WamSL?si=eef91320b6ad4b80",
    music:
      "https://open.spotify.com/playlist/6pvKPEilyEq0FZa7Bo4DT5?si=dace42e5ca99402c",
  },
} as const;

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  domain: string;
  summary: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "September 2026 - Present",
    role: "AI LLM Evaluation Contributor",
    company: "Mercor",
    domain: "Model Evaluation",
    summary: "Contributing to large language model evaluation workflows.",
  },
];

export interface EngineeringNote {
  topic: string;
  title: string;
  summary: string;
  href: string;
  linkLabel: string;
}

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    topic: "Distributed Systems",
    title: "Worker leases, heartbeats, and retries",
    summary:
      "Lessons from Jobloom on handling crashed workers, idempotency, exponential backoff, and dead-letter replay.",
    href: "/work/jobloom",
    linkLabel: "Read Jobloom notes",
  },
  {
    topic: "Developer Tools",
    title: "Capturing clean bug evidence in the browser",
    summary:
      "Notes from Reprism on organizing timelines, console errors, and failed requests alongside supported Playwright checks.",
    href: "/work/reprism",
    linkLabel: "Read Reprism notes",
  },
];
