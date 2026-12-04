import { FC } from "react";
import Link from "@/components/Link";
import { WithChildren, WithClassName, WithOnClick } from "@/types/react";
import { cn } from "@/utils/tailwind";

type IconButtonProps = WithChildren &
  WithOnClick &
  WithClassName & {
    name: string;
    href?: string;
  };

const IconButton: FC<IconButtonProps> = ({
  name,
  href,
  onClick,
  className,
  children,
}) => {
  const combinedClasses = cn(
    "p-1.5 -m-1.5 rounded-xl skewed border-2 border-transparent hover:border-secondary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-foreground transition-all duration-200 cursor-pointer inline-flex items-center justify-center",
    className,
  );

  const content = (
    <span className="skewed-reverse inline-flex items-center justify-center">
      {children}
    </span>
  );

  if (href) {
    return (
      <Link
        title={name}
        ariaLabel={name}
        href={href}
        target={href.startsWith("mailto:") ? "_self" : "_blank"}
        className={combinedClasses}
        onClick={onClick}
        unstyled
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      title={name}
      aria-label={name}
      className={combinedClasses}
      onClick={onClick}
    >
      {content}
    </button>
  );
};

export default IconButton;
