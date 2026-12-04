import { FC } from "react";
import Link from "@/components/Link";
import { ANCHOR_START } from "@/utils/anchor";
import { SECTION_WIDTH_CLASSES } from "@/components/SectionContainer";
import { cn } from "@/utils/tailwind";

const Footer: FC = () => (
  <footer className="w-full mt-16 md:mt-24 flex justify-center print:hidden">
    <div
      className={cn(
        SECTION_WIDTH_CLASSES,
        "bg-foreground text-background rounded-t-2xl md:rounded-t-3xl rounded-b-none shadow-2xl px-6 pt-6 pb-28 lg:py-6 skewed border-t border-x border-background/10 text-center",
      )}
    >
      <div className="skewed-reverse flex flex-col items-center gap-3">
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-sm md:text-base font-medium">
          <span>
            &copy;&nbsp;{new Date().getFullYear()}&nbsp;Dominik Baurecht
          </span>
          <span>&middot;</span>
          <Link
            title="Kontakt"
            href={ANCHOR_START}
            target="_self"
            className="text-background"
          >
            Kontakt
          </Link>
        </div>
        <code className="italic font-light text-xs md:text-sm text-muted">
          &#123;/* version: {process.env.NEXT_PUBLIC_VERSION}, built with React
          and Next.js */&#125;
        </code>
      </div>
    </div>
  </footer>
);

export default Footer;
