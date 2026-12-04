export const SITE_URL = (
  process.env.NEXT_PUBLIC_URL || "https://www.baudom.de"
).replace(/\/$/, "");

export const PERSON_NAME = "Dominik Baurecht";
export const PERSON_HANDLE = "baudom";
export const PERSON_JOB_TITLE = "Senior Full-Stack Software Entwickler";
export const EMPLOYER_NAME = "AraCom IT Services GmbH";

export const SITE_TITLE = `${PERSON_NAME} | ${PERSON_JOB_TITLE}`;
export const SITE_DESCRIPTION =
  "Portfolio von Dominik Baurecht – Senior Full-Stack Software-Entwickler aus Augsburg mit Fokus auf TypeScript, React, Next.js, .NET, Java und DevOps.";
export const SITE_DESCRIPTION_SHORT =
  "Portfolio von Dominik Baurecht – Senior Full-Stack Entwickler für TypeScript, React, Next.js, .NET, Java & DevOps.";

export const PROFILE_SKILLS = [
  "TypeScript",
  "C#",
  "Java",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Mantine",
  "PWA",
  "i18next",
  "Node.js",
  ".NET",
  "ASP.NET",
  "Spring",
  "Quarkus",
  "GraphQL",
  "Better Auth",
  "PostgreSQL",
  "Timescale",
  "MySQL",
  "MongoDB",
  "Redis",
  "Firebase",
  "Linux",
  "GitHub",
  "GitLab",
  "Azure",
  "Docker",
  "Cypress",
  "Jest",
  "k6",
  "Sentry",
  "Umami",
  "Kibana",
] as const;

export const SEO_KEYWORDS: string[] = [
  PERSON_NAME,
  PERSON_HANDLE,
  "Senior Full-Stack Entwickler",
  "Full-Stack Developer",
  "Senior Softwareentwickler",
  "Software Entwickler",
  "Web Development",
  "DevOps",
  "Augsburg",
  "Portfolio",
  ...PROFILE_SKILLS,
];

export const SAME_AS_LINKS = [
  "https://github.com/baudom",
  "https://de.linkedin.com/in/dominik-baurecht",
] as const;
