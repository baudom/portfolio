import { FC } from "react";
import SectionContainer from "@/components/SectionContainer";
import { ANCHOR_EXPERIENCE } from "@/utils/anchor";
import workingSteps from "./workingSteps";
import Reveal from "@/components/Reveal";
import Card from "@/components/Card";
import { cn } from "@/utils/tailwind";
import { renderFormattedText } from "@/utils/text";
import Image from "next/image";

const ExperienceSection: FC = () => {
  return (
    <SectionContainer
      id={ANCHOR_EXPERIENCE}
      title={{
        title: "Erfahrung",
        anchor: ANCHOR_EXPERIENCE,
        marginBottom: "medium",
      }}
    >
      <Reveal threshold={0.05}>
        <Card>
          <div className="flex flex-col">
            {workingSteps.map((step, index) => (
              <div
                key={step.title}
                className={cn(
                  "grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 py-6 md:py-8 items-start first:pt-0 last:pb-0",
                  index !== 0 && "border-t border-glass",
                )}
              >
                <div className="md:col-span-5 flex items-start gap-3">
                  {step.logo ? (
                    <div className="overflow-hidden rounded-xl h-11 w-11 shrink-0 mt-0.5 border border-glass">
                      <Image
                        src={step.logo}
                        alt={`Logo von ${step.company}`}
                        width={44}
                        height={44}
                        className="h-full w-full object-cover skewed-reverse scale-110"
                      />
                    </div>
                  ) : step.icon ? (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tag border border-glass text-card-highlight mt-0.5">
                      <step.icon
                        size="1.25rem"
                        className="skewed-reverse"
                      />
                    </div>
                  ) : null}

                  <div className="skewed-reverse flex flex-col gap-1 min-w-0">
                    <p className="inline-flex items-center gap-2 text-xs font-mono tracking-wide text-muted">
                      <span
                        aria-hidden="true"
                        className="h-0.5 w-4 shrink-0 rounded-full bg-secondary"
                      />
                      <span>{step.duration}</span>
                    </p>
                    <h3 className="text-lg md:text-xl font-bold leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-xs uppercase tracking-wider font-semibold text-muted">
                      {step.company}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-7 flex flex-col gap-2">
                  {step.descriptions.length > 0 ? (
                    <ul className="list-disc list-outside pl-4 flex flex-col gap-1.5 text-sm md:text-base leading-relaxed marker:text-secondary">
                      {step.descriptions.map((d) => (
                        <li
                          key={d}
                          className="skewed-reverse"
                        >
                          {renderFormattedText(d)}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {step.certificates?.length ? (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {step.certificates.map((c) => (
                        <div
                          key={c.name}
                          className="px-2.5 py-1 rounded-xl bg-tag border border-glass text-card-highlight select-none"
                        >
                          <span className="inline-block skewed-reverse text-xs font-medium">
                            {c.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </Reveal>
    </SectionContainer>
  );
};

export default ExperienceSection;
