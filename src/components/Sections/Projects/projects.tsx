import { ForwardRefExoticComponent, ReactNode } from "react";
import {
  IconAffiliate,
  IconBox,
  IconBrandAzure,
  IconBrandCSharp,
  IconBrandGithub,
  IconBrandMantine,
  IconBrandTabler,
  IconCalendarEvent,
  IconClock,
  IconDatabase,
  IconProps,
  IconSeo,
  IconTestPipe,
  IconUserHeart,
  IconWorld,
} from "@tabler/icons-react";
import {
  SiBetterauth,
  SiDotnetHex,
  SiGithub,
  SiGithubHex,
  SiGitlab,
  SiGitlabHex,
  SiHeroui,
  SiHerouiHex,
  SiI18next,
  SiI18nextHex,
  SiPostgresql,
  SiPostgresqlHex,
  SiPwa,
  SiPwaHex,
} from "@icons-pack/react-simple-icons";
import {
  BrandTagType,
  devopsTag,
  nextJsTag,
  tailwindCssTag,
  typescriptTag,
} from "@/types/tag";
import Image from "next/image";

export type ProjectLink = {
  title: string;
  href: string;
  icon: ForwardRefExoticComponent<IconProps>;
};

export type ProjectItem = {
  id: string;
  title: string;
  icon: ReactNode;
  links?: ProjectLink[];
  tags: BrandTagType[];
  highlights?: string[];
  description?: string;
};

const projects: ProjectItem[] = [
  {
    id: "duello",
    title: "duello",
    icon: (
      <Image
        alt="Logo von duello"
        src="/images/duello.png"
        width={32}
        height={32}
      />
    ),
    links: [
      {
        title: "Website",
        icon: IconWorld,
        href: "https://duello-dev.baudom.de?utm_source=baudom.de&utm_medium=website&utm_campaign=advertise",
      },
    ],
    tags: [
      nextJsTag,
      typescriptTag,
      tailwindCssTag,
      {
        name: "HeroUI",
        icon: SiHeroui,
        color: SiHerouiHex,
      },
      {
        name: "Better Auth",
        icon: SiBetterauth,
        color: "#000000",
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        color: SiPostgresqlHex,
      },
      {
        name: "PWA",
        icon: SiPwa,
        color: SiPwaHex,
      },
    ],
    highlights: [
      "**Modulare, generische Vereinsverwaltung** – flexibel erweiterbar bis zum **Mehrspartenverein**",
      "**Schützendatenauswertung** mit **DISAG**-Integration sowie **erweiterte Management-Funktionen** für Schützenvereine",
      "Moderne Authentifizierung mit **Better Auth** inkl. **Passkey-Support**",
      "Installierbar als **PWA** mit **Dark/Light Mode** für die mobile Nutzung im Vereinsalltag",
    ],
  },
  {
    id: "easytank",
    title: "easytank",
    icon: (
      <Image
        alt="Bild von easytank"
        src="/images/github-easytank.png"
        width={32}
        height={32}
      />
    ),
    links: [
      {
        title: "Website",
        icon: IconWorld,
        href: "https://easytank.baudom.de?utm_source=baudom.de&utm_medium=website&utm_campaign=advertise",
      },
      {
        title: "GitHub",
        icon: IconBrandGithub,
        href: "https://github.com/baudom/easytank",
      },
    ],
    tags: [
      nextJsTag,
      typescriptTag,
      {
        name: "Mantine UI",
        icon: IconBrandMantine,
        color: "#339AF0",
      },
      { name: "SEO", icon: IconSeo },
      {
        name: "Internationalisierung",
        icon: SiI18next,
        color: SiI18nextHex,
      },
      {
        name: "GitHub",
        icon: SiGithub,
        color: SiGithubHex,
      },
      devopsTag,
    ],
    highlights: [
      "**Smarte Tankstellensuche**, Berechnung der **Rentabilität einer Tankfahrt**",
      "Konfiguration deines Autos (Verbrauch, Tank, ...)",
      "**Mobile-First**-Ansatz, verfügbar als **PWA** für bessere Benutzererfahrung",
      "Support für **deutsche und englische** Sprache",
    ],
  },
  {
    id: "event-planning",
    title: "Eventplanung und -verwaltung",
    icon: <IconCalendarEvent />,
    tags: [
      {
        name: "Microsoft Entra ID",
        icon: IconBrandAzure,
        color: "#0078D4",
      },
      {
        name: "ASP.NET",
        icon: IconBrandCSharp,
        color: SiDotnetHex,
      },
      {
        name: "Quartz.NET",
        icon: IconClock,
      },
      {
        name: "xUnit",
        icon: IconTestPipe,
        color: "#4CAF50",
      },
      {
        name: "TestContainers",
        icon: IconBox,
      },
      {
        name: "Entity Framework",
        icon: IconDatabase,
        color: "#512BD4",
      },
      {
        name: "Microsoft Graph",
        icon: IconAffiliate,
        color: "#0078D4",
      },
      nextJsTag,
      {
        name: "GitLab",
        icon: SiGitlab,
        color: SiGitlabHex,
      },
      devopsTag,
      tailwindCssTag,
    ],
    highlights: [
      "Zentrale **Event-Plattform** zur Organisation von **standortübergreifenden** Firmenveranstaltungen",
      "**Berechtigungssystem** mit **Microsoft Entra ID** Integration",
      "Dynamische Umfrageprozesse und automatisierter Erinnerungsprozess",
      "Hoher **Qualitätsanspruch** durch **umfangreiche automatisierte Tests**",
      "Modernes und **performantes Frontend mit Next.js** und Tailwind CSS, REST-API",
    ],
  },
  {
    id: "portfolio",
    title: "Portfolio",
    icon: <IconUserHeart />,
    tags: [
      nextJsTag,
      tailwindCssTag,
      typescriptTag,
      { icon: IconSeo, name: "SEO" },
      {
        icon: IconBrandTabler,
        name: "Tabler Icons",
        color: "#066fd1",
      },
    ],
    description:
      "Mal eben auf die Schnelle mit irgendeinem ^*räuspern*^ Text-Editor ein Portfolio hinzaubern? **Kein Problem - dachte ich.** Well, that escalated quickly - **don't challenge a frontend dev 😜**",
  },
];

export default projects;
