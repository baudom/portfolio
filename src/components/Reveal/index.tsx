"use client";

import { CSSProperties, FC, useRef } from "react";
import { WithChildren } from "@/types/react";
import { useOnScreen } from "@/hooks/useOnScreen";
import { cn } from "@/utils/tailwind";

type RevealProps = WithChildren & {
  className?: string;
  delay?: number;
  duration?: number;
  threshold?: number;
};

const Reveal: FC<RevealProps> = ({
  children,
  className,
  delay = 0,
  duration = 1000,
  threshold = 0.1,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, threshold);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all ease-out",
        "motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100",
        "print:!opacity-100 print:!transform-none print:!transition-none",
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-8 scale-90",
        className,
      )}
      style={
        {
          transitionDuration: `${duration}ms`,
          transitionDelay: `${delay}ms`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
};

export default Reveal;
