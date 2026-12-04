import { FC, ForwardRefExoticComponent, memo, ReactNode } from "react";
import Link from "@/components/Link";
import { IconProps } from "@tabler/icons-react";
import { cn } from "@/utils/tailwind";
import Card from "@/components/Card";
import { WithChildren } from "@/types/react";
import { BrandTagType } from "@/types/tag";

export type ProjectCardLinkProps = {
  title: string;
  icon: ForwardRefExoticComponent<IconProps>;
  href: string;
};

export type ProjectCardProps = WithChildren & {
  className?: string;
  icon?: ReactNode;
  title: string;
  tags?: BrandTagType[];
  links?: ProjectCardLinkProps[];
};

const ProjectCard: FC<ProjectCardProps> = ({
  className,
  icon,
  title,
  children,
  tags,
  links,
}) => {
  return (
    <Card className={cn("flex flex-col h-full justify-between", className)}>
      <div className="flex flex-col h-full">
        <div className="flex flex-row items-center gap-4 border-b border-glass pb-4">
          {icon ? (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-tag border border-glass">
              <div className="skewed-reverse">{icon}</div>
            </div>
          ) : null}
          <div className="skewed-reverse flex flex-col gap-1 min-w-0">
            <h3 className="text-xl md:text-2xl leading-tight">{title}</h3>
            {links?.length ? (
              <div className="flex flex-wrap items-center gap-4 mt-0.5">
                {links.map((link) => (
                  <Link
                    key={link.title}
                    href={link.href}
                    title={link.title}
                    className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium"
                  >
                    <link.icon
                      size="1rem"
                      className="shrink-0"
                    />
                    <span>{link.title}</span>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex-1 py-4">{children}</div>

        {tags?.length ? (
          <div className="pt-4 border-t border-glass">
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <div
                  key={t.name}
                  className="px-2.5 py-1 rounded-xl bg-tag border border-glass flex items-center gap-1.5 select-none"
                >
                  <t.icon
                    size="1.125rem"
                    className="skewed-reverse shrink-0"
                    color={t.color}
                  />
                  <span className="inline-block text-xs font-mono skewed-reverse">
                    {t.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </Card>
  );
};

export default memo(ProjectCard);
