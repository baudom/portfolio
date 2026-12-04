import {
  IconApi,
  IconBrandApple,
  IconBrandAzure,
  IconBrandCSharp,
  IconCloud,
  IconDeviceDesktop,
  IconProps,
  IconServer,
} from "@tabler/icons-react";
import { ForwardRefExoticComponent } from "react";
import {
  IconType,
  SiBetterauth,
  SiCypress,
  SiCypressHex,
  SiDocker,
  SiDockerHex,
  SiDotnetHex,
  SiFigma,
  SiFigmaHex,
  SiFirebase,
  SiFirebaseHex,
  SiGit,
  SiGitHex,
  SiGithub,
  SiGithubHex,
  SiGitlab,
  SiGitlabHex,
  SiGoogleanalytics,
  SiGoogleanalyticsHex,
  SiGradle,
  SiGradleHex,
  SiGraphql,
  SiGraphqlHex,
  SiI18next,
  SiI18nextHex,
  SiJest,
  SiJestHex,
  SiK6,
  SiK6Hex,
  SiKibana,
  SiKibanaHex,
  SiLinux,
  SiLinuxHex,
  SiMacosHex,
  SiMantine,
  SiMantineHex,
  SiMaterialdesign,
  SiMaterialdesignHex,
  SiMongodb,
  SiMongodbHex,
  SiMysql,
  SiMysqlHex,
  SiNodedotjs,
  SiNodedotjsHex,
  SiPostgresql,
  SiPostgresqlHex,
  SiPwa,
  SiPwaHex,
  SiQuarkus,
  SiQuarkusHex,
  SiReact,
  SiReactHex,
  SiRedis,
  SiRedisHex,
  SiSentry,
  SiSentryHex,
  SiSpring,
  SiSpringHex,
  SiStorybook,
  SiStorybookHex,
  SiTimescale,
  SiTimescaleHex,
  SiUmami,
  SiUmamiHex,
} from "@icons-pack/react-simple-icons";
import {
  BrandTagType,
  nextJsTag,
  tailwindCssTag,
  typescriptTag,
} from "@/types/tag";

export type SkillCategory = {
  icon: ForwardRefExoticComponent<IconProps> | IconType;
  title: string;
  headline: string;
  skills: BrandTagType[];
  description: string;
};

const frontendSkills: BrandTagType[] = [
  typescriptTag,
  { name: "React", icon: SiReact, color: SiReactHex },
  nextJsTag,
  { name: "PWA", icon: SiPwa, color: SiPwaHex },
  { name: "Cypress", icon: SiCypress, color: SiCypressHex },
  { name: "Jest", icon: SiJest, color: SiJestHex },
  { name: "Storybook", icon: SiStorybook, color: SiStorybookHex },
  tailwindCssTag,
  { name: "Mantine UI", icon: SiMantine, color: SiMantineHex },
  {
    name: "Material Design",
    icon: SiMaterialdesign,
    color: SiMaterialdesignHex,
  },
  { name: "Figma", icon: SiFigma, color: SiFigmaHex },
  { name: "i18next", icon: SiI18next, color: SiI18nextHex },
];

const backendSkills: BrandTagType[] = [
  { name: ".NET", icon: IconBrandCSharp, color: SiDotnetHex },
  { name: "Node.js", icon: SiNodedotjs, color: SiNodedotjsHex },
  { name: "Java & Gradle", icon: SiGradle, color: SiGradleHex },
  { name: "Spring", icon: SiSpring, color: SiSpringHex },
  { name: "Quarkus", icon: SiQuarkus, color: SiQuarkusHex },
  { name: "GraphQL", icon: SiGraphql, color: SiGraphqlHex },
  { name: "Better Auth", icon: SiBetterauth, color: "#000000" },
  { name: "REST", icon: IconApi, color: "#000" },
  { name: "SQL", icon: SiMysql, color: SiMysqlHex },
  { name: "MongoDB", icon: SiMongodb, color: SiMongodbHex },
  { name: "PostgreSQL", icon: SiPostgresql, color: SiPostgresqlHex },
  { name: "Timescale", icon: SiTimescale, color: SiTimescaleHex },
  { name: "Redis", icon: SiRedis, color: SiRedisHex },
  { name: "Firebase", icon: SiFirebase, color: SiFirebaseHex },
];

const devopsSkills: BrandTagType[] = [
  { name: "Docker", icon: SiDocker, color: SiDockerHex },
  { name: "Git", icon: SiGit, color: SiGitHex },
  { name: "GitLab", icon: SiGitlab, color: SiGitlabHex },
  { name: "GitHub", icon: SiGithub, color: SiGithubHex },
  { name: "Azure", icon: IconBrandAzure, color: "#0078D4" },
  { name: "Linux", icon: SiLinux, color: SiLinuxHex },
  { name: "macOS", icon: IconBrandApple, color: SiMacosHex },
  {
    name: "Analytics",
    icon: SiGoogleanalytics,
    color: SiGoogleanalyticsHex,
  },
  { name: "Sentry", icon: SiSentry, color: SiSentryHex },
  { name: "Kibana", icon: SiKibana, color: SiKibanaHex },
  { name: "k6", icon: SiK6, color: SiK6Hex },
  { name: "Umami", icon: SiUmami, color: SiUmamiHex },
];

const skillCategories: SkillCategory[] = [
  {
    icon: IconDeviceDesktop,
    title: "Frontend",
    headline: "User Interfaces & Experience",
    skills: frontendSkills,
    description:
      "**Skizzieren, Pixel schubsen** und Daten aufbereiten ist das eine, das **Gesamtpaket** dem Benutzer aber auch in einer **intuitiven und modernen** Benutzeroberfläche darzustellen das andere - Hier kann ich meiner **Kreativität vollen Lauf** lassen.",
  },
  {
    icon: IconServer,
    title: "Backend",
    headline: "Business Logic & Data",
    skills: backendSkills,
    description:
      "**Wie es unter der Haube aussieht?** Gerade in der Backend-Entwicklung sehe ich die **Herausforderung in Spezial-Logik** für **individuelle Anwendungsfälle**, zugleich **performant** auf allen Ebenen!",
  },
  {
    icon: IconCloud,
    title: "DevOps & More",
    headline: "Automation & Infrastructure",
    skills: devopsSkills,
    description:
      "Der Weg von **lokaler Spielwiese** bis hin zur **automatisierten und skalierten Anwendung** fasziniert mich täglich aufs Neue - Begriffe wie ***Works on my machine*** und *localhost* gehören schon längst der Vergangenheit an.\nDie **Integration von weiterem Tooling** rundet für mich das Gesamtergebnis ab.",
  },
];

export default skillCategories;
