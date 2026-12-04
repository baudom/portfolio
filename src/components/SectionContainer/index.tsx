import React, { FC } from "react";
import { AnchorType } from "@/utils/anchor";
import { WithChildren, WithClassName } from "@/types/react";
import { cn } from "@/utils/tailwind";
import Title, { TitleProps } from "@/components/Title";

export const SECTION_WIDTH_CLASSES = "w-11/12 md:w-9/12";

type SectionContainerProps = WithChildren &
  WithClassName & {
    id: AnchorType;
    title?: TitleProps;
  };

const SectionContainer: FC<SectionContainerProps> = ({
  id,
  className,
  children,
  title,
}) => {
  return (
    <section
      id={id.replace("#", "") || "start"}
      className={cn(
        "flex flex-col min-h-screen items-center justify-center py-12 md:py-20",
        className,
      )}
    >
      {title ? (
        <div className={SECTION_WIDTH_CLASSES}>
          <Title {...title} />
        </div>
      ) : null}

      <div className={SECTION_WIDTH_CLASSES}>{children}</div>
    </section>
  );
};

export default SectionContainer;
