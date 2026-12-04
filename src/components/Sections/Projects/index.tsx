import { FC } from "react";
import SectionContainer from "@/components/SectionContainer";
import { ANCHOR_PROJECTS } from "@/utils/anchor";
import ProjectCard from "@/components/ProjectCard";
import projects from "./projects";
import Reveal from "@/components/Reveal";
import { renderFormattedText } from "@/utils/text";

const ProjectsSection: FC = () => {
  return (
    <SectionContainer
      id={ANCHOR_PROJECTS}
      title={{
        title: "Projekte",
        anchor: ANCHOR_PROJECTS,
        marginBottom: "medium",
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
        {projects.map((project, index) => (
          <Reveal
            key={project.id}
            delay={index * 200}
            className="h-full lg:last:odd:col-span-2 lg:last:odd:w-[calc(50%-2rem)] lg:last:odd:justify-self-center"
          >
            <ProjectCard
              title={project.title}
              icon={project.icon}
              links={project.links}
              tags={project.tags}
              className="h-full"
            >
              {project.description ? (
                <p className="skewed-reverse text-sm md:text-base leading-relaxed">
                  {renderFormattedText(project.description)}
                </p>
              ) : null}
              {project.highlights?.length ? (
                <ul className="list-disc list-outside pl-4 flex flex-col gap-1.5 text-sm md:text-base leading-relaxed marker:text-secondary">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="skewed-reverse"
                    >
                      {renderFormattedText(highlight)}
                    </li>
                  ))}
                </ul>
              ) : null}
            </ProjectCard>
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
};

export default ProjectsSection;
