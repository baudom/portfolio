import { FC, HTMLAttributeAnchorTarget } from "react";
import { WithChildren, WithClassName, WithOnClick } from "@/types/react";
import { cn } from "@/utils/tailwind";

type LinkProps = WithChildren &
  WithOnClick &
  WithClassName & {
    title?: string;
    ariaLabel?: string;
    href: string;
    target?: HTMLAttributeAnchorTarget;
    unstyled?: boolean;
  };

const Link: FC<LinkProps> = ({
  title,
  ariaLabel,
  href,
  onClick,
  target = "_blank",
  unstyled = false,
  className,
  children,
}) => (
  <a
    title={title}
    aria-label={ariaLabel}
    href={href}
    target={target}
    rel={target === "_blank" ? "noopener noreferrer" : undefined}
    className={cn(
      !unstyled && [
        "underline underline-offset-4 decoration-1 decoration-background/35",
        "hover:decoration-2 hover:decoration-secondary",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-foreground rounded-sm",
        "transition-all duration-200 cursor-pointer",
      ],
      className,
    )}
    onClick={onClick}
  >
    {children}
  </a>
);

export default Link;
