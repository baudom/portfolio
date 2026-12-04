import {
  ANCHOR_EXPERIENCE,
  ANCHOR_PROJECTS,
  ANCHOR_SKILLS,
  ANCHOR_START,
  AnchorType,
} from "@/utils/anchor";
import {
  IconBriefcase,
  IconCode,
  IconProps,
  IconRocket,
  IconUser,
} from "@tabler/icons-react";
import { ForwardRefExoticComponent } from "react";

type QuickLinkItem = {
  title: string;
  anchor: AnchorType;
  icon: ForwardRefExoticComponent<IconProps>;
};

const quickLinks: QuickLinkItem[] = [
  {
    title: "Profil",
    anchor: ANCHOR_START,
    icon: IconUser,
  },
  {
    title: "Erfahrung",
    anchor: ANCHOR_EXPERIENCE,
    icon: IconBriefcase,
  },
  {
    title: "Skills",
    anchor: ANCHOR_SKILLS,
    icon: IconCode,
  },
  {
    title: "Projekte",
    anchor: ANCHOR_PROJECTS,
    icon: IconRocket,
  },
];

export default quickLinks;
