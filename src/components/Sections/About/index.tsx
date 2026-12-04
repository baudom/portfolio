import { FC } from "react";
import SectionContainer from "@/components/SectionContainer";
import Link from "@/components/Link";
import { IconMapPin } from "@tabler/icons-react";
import IconButton from "@/components/IconButton";
import quickLinks from "@/utils/quick-links";
import profileLinks from "./profile-links";
import PrintButton from "./PrintButton";
import { ANCHOR_START } from "@/utils/anchor";
import Image from "next/image";
import Card from "@/components/Card";
import Reveal from "@/components/Reveal";

const AboutSection: FC = () => {
  return (
    <SectionContainer id={ANCHOR_START}>
      <Reveal>
        <Card>
          <div className="flex flex-col-reverse md:flex-row gap-2 md:gap-16 items-center md:items-start">
            <div className="flex flex-1 flex-col justify-between text-center md:text-start gap-8">
              <div className="skewed-reverse flex flex-col gap-2">
                <h1 className="text-4xl md:text-6xl font-black text-card-heading leading-tight">
                  Dominik Baurecht
                </h1>
                <h2 className="text-lg md:text-2xl font-bold text-card-body uppercase tracking-wider">
                  Senior Full-Stack Software Entwickler
                </h2>
                <cite className="text-muted">Probably centering your div</cite>
              </div>

              <div className="skewed-reverse flex flex-col items-center md:items-start gap-8">
                <div className="flex flex-col gap-2 items-center md:items-start">
                  <div className="flex items-center gap-2 text-card-highlight font-semibold">
                    <IconMapPin aria-hidden="true" />
                    <span>Augsburg, Bayern</span>
                  </div>
                  <div className="flex items-center gap-4">
                    {profileLinks.map((link) => (
                      <IconButton
                        key={link.name}
                        {...link}
                      >
                        <link.icon />
                      </IconButton>
                    ))}
                    <PrintButton />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 mt-4">
                  {quickLinks.slice(1).map((a) => (
                    <Link
                      key={a.title}
                      href={a.anchor}
                      target="_self"
                      className="inline-flex items-center gap-1.5 text-sm md:text-base font-medium"
                    >
                      <a.icon
                        size="1.125rem"
                        className="shrink-0"
                      />
                      <span>{a.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-center md:justify-end mb-4 md:mb-0 pointer-events-none select-none">
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="z-10 absolute -top-6 -left-6 sm:-top-8 sm:-left-8 text-5xl sm:text-7xl skewed-reverse"
                >
                  <span className="inline-block motion-safe:animate-[wiggle_2s_infinite]">
                    &#128075;
                  </span>
                </span>
                <div className="overflow-hidden rounded-xl border-4 border-white shadow-2xl">
                  <Image
                    alt="Avatar von Dominik Baurecht"
                    src="/images/GalaxyAvatar.jpg"
                    className="object-cover skewed-reverse scale-110"
                    width={256}
                    height={256}
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </Card>
      </Reveal>
    </SectionContainer>
  );
};

export default AboutSection;
