import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "./Icons";

type CardContactProps = {
  icon: ReactNode;
  title: string;
  subtitle: string;
  link: string;
  isExternal?: boolean;
};

/** Linha de contato: desliza levemente e realça a seta no hover. */
const CardContact = ({ icon, title, subtitle, link, isExternal = true }: CardContactProps) => {
  return (
    <a
      href={link}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="group relative flex items-center justify-between gap-4 overflow-hidden border-b border-line py-5 sm:py-6"
    >
      <span
        className="absolute inset-0 origin-bottom scale-y-0 bg-surface transition-transform duration-500 ease-out-expo group-hover:scale-y-100"
        aria-hidden="true"
      />
      <span className="relative flex min-w-0 items-center gap-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
        <span className="text-subtle transition-colors duration-500 group-hover:text-accent">
          {icon}
        </span>
        <span className="text-xl font-medium tracking-tight text-fg sm:text-2xl">{title}</span>
      </span>
      <span className="relative flex min-w-0 items-center gap-4 transition-transform duration-500 ease-out-expo group-hover:-translate-x-3">
        <span className="hidden truncate font-mono text-xs text-subtle transition-colors duration-500 group-hover:text-muted sm:block">
          {subtitle}
        </span>
        <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-muted transition-all duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
      </span>
    </a>
  );
};

export default CardContact;
