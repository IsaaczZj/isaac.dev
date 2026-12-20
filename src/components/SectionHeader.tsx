import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: ReactNode;
  description?: string;
};

const SectionHeader = ({ index, label, title, description }: SectionHeaderProps) => {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <Reveal className="lg:col-span-4">
        <div className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-subtle uppercase">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
          <span>{label}</span>
        </div>
      </Reveal>

      <div className="lg:col-span-8">
        <Reveal delay={80}>
          <h2 className="text-balance text-3xl font-medium tracking-[-0.03em] text-fg sm:text-4xl md:text-5xl">
            {title}
          </h2>
        </Reveal>
        {description && (
          <Reveal delay={160}>
            <p className="text-pretty mt-4 max-w-xl text-base leading-relaxed text-muted">
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </div>
  );
};

export default SectionHeader;
