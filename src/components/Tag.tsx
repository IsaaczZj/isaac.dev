import type { ReactNode } from "react";

/** Etiqueta discreta para tecnologias. */
const Tag = ({ children }: { children: ReactNode }) => {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-ink/60 px-3 py-1 font-mono text-[11px] text-muted transition-colors duration-300 hover:border-line-strong hover:text-fg">
      {children}
    </span>
  );
};

export default Tag;
