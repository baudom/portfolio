import { FC } from "react";
import SectionContainer from "@/components/SectionContainer";
import { ANCHOR_SKILLS } from "@/utils/anchor";
import Card from "@/components/Card";
import DiagonalScroll from "./DiagonalScroll";
import skillCategories from "./skills";
import Reveal from "@/components/Reveal";
import { renderFormattedText } from "@/utils/text";

const SkillsSection: FC = () => {
  return (
    <SectionContainer
      id={ANCHOR_SKILLS}
      title={{
        title: "Skills",
        anchor: ANCHOR_SKILLS,
        marginBottom: "medium",
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
        {skillCategories.map((category, index) => (
          <Reveal
            key={category.title}
            className="h-full lg:last:odd:col-span-2 lg:last:odd:w-[calc(50%-2rem)] lg:last:odd:justify-self-center"
            delay={index * 200}
          >
            <Card className="h-full relative overflow-hidden">
              <DiagonalScroll skills={category.skills} />
              <div className="flex flex-col h-full relative z-20 gap-2">
                <div className="flex flex-row items-center gap-4 border-b border-glass pb-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-glass border border-glass text-card-highlight backdrop-blur-sm">
                    <category.icon className="skewed-reverse" />
                  </div>
                  <div className="skewed-reverse backdrop-blur-sm rounded-xl px-2 py-0.5 min-w-0">
                    <h3>{category.title}</h3>
                    <span className="text-xs font-medium uppercase tracking-wider text-muted">
                      {category.headline}
                    </span>
                  </div>
                </div>
                <p className="skewed-reverse text-sm md:text-base leading-relaxed p-1 backdrop-blur-sm rounded-xl">
                  {renderFormattedText(category.description)}
                </p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
};

export default SkillsSection;
