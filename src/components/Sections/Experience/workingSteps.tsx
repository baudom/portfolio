import { ForwardRefExoticComponent } from "react";
import { IconProps } from "@tabler/icons-react";

export type Certificate = {
  name: string;
};

export type CompanyWorkingStep = {
  company: string;
  title: string;
  duration: string;
  icon?: ForwardRefExoticComponent<IconProps>;
  logo?: string;
  descriptions: string[];
  certificates?: Certificate[];
};

const workingSteps: CompanyWorkingStep[] = [
  {
    company: "AraCom IT Services GmbH",
    title: "Senior Softwareentwickler",
    duration: "seit 07/2026",
    logo: "/images/aracom-logo-96-web.webp",
    descriptions: [
      "**Architektur** und **Umsetzung** moderner **Full-Stack-Lösungen**",
      "**Technischer Wissenstransfer** und fachliche Begleitung im Team",
      "**Methodische Weiterentwicklung** von Entwicklungsstandards und Prozessen",
    ],
  },
  {
    company: "AraCom IT Services GmbH",
    title: "Professional Softwareentwickler",
    duration: "07/2023 - 06/2026",
    logo: "/images/aracom-logo-96-web.webp",
    descriptions: [
      "**Eigenverantwortliche Beratung, Design** und **Entwicklung** in Kundenprojekten",
      "**Performance-Optimierung** von Datenbank und Service, **Open Telemetry**",
      "**Konzeption** und **Entwicklung** interner Software, Vorantreiben von **Tech-Communities** zum **Wissenstransfer**",
      "Tieferer Einblick in **Automatisierungsprozesse, DevOps**",
      "**Unterstützung** in der Ausbildung",
    ],
  },
  {
    company: "AraCom IT Services GmbH",
    title: "Junior Softwareentwickler",
    duration: "06/2022 - 06/2023",
    logo: "/images/aracom-logo-96-web.webp",
    descriptions: [
      "**Mitentwicklung** an Bestandsprojekten im **teamorientierten** und **agilen** Umfeld",
      "**Weiterbildung** in **modernen Frameworks** und **Technologien**",
      "Sammlung von **Best-Practices** in **Test-Automatisierungen**",
    ],
  },
  {
    company: "AraCom IT Services GmbH",
    title: "Ausbildung zum Fachinformatiker für Anwendungsentwicklung",
    duration: "09/2019 - 06/2022",
    logo: "/images/aracom-logo-96-web.webp",
    descriptions: [
      "**Erstkontakt** zur Programmierung, **starke Lernkurve** durch Förderung vom Ausbildungsbetrieb",
      "Abschlussprüfung **IHK 90 von 100** Punkten, Berufsschulnote **1,3**",
    ],
    certificates: [
      {
        name: "IHK 90/100",
      },
      {
        name: "Berufsschule Note 1,3",
      },
    ],
  },
];

export default workingSteps;
