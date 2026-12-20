import type { PersonalProject } from "../data/portfolio";
import { ArrowUpRightIcon } from "./Icons";

type CardProps = PersonalProject & { index: number };

/** Card de projeto pessoal com moldura de "janela" e zoom suave no hover. */
const Card = ({ img, title, description, projectLink, kind, category, index }: CardProps) => {
  return (
    <a
      href={projectLink}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-2xl border border-line bg-surface/50 p-2 transition-[border-color,background-color,translate] duration-500 ease-out-expo hover:-translate-y-1 hover:border-line-strong hover:bg-surface"
    >
      <div className="relative overflow-hidden rounded-xl border border-line/70 bg-elevated">
        <div className="flex items-center gap-1.5 border-b border-line/70 px-3 py-2.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="ml-auto font-mono text-[10px] text-subtle">{category}</span>
        </div>
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={img}
            alt={`Prévia do projeto ${title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top opacity-80 saturate-[0.85] transition-[scale,opacity,filter] duration-700 ease-out-expo group-hover:scale-[1.05] group-hover:opacity-100 group-hover:saturate-100"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-medium tracking-tight text-fg">{title}</h3>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-all duration-500 ease-out-expo group-hover:-rotate-45 group-hover:border-fg group-hover:bg-fg group-hover:text-ink">
            <ArrowUpRightIcon className="h-3.5 w-3.5 rotate-45" />
          </span>
        </div>
        <p className="text-pretty mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>
        <div className="mt-5 flex items-center justify-between font-mono text-[11px] text-subtle">
          <span>{kind === "Repositório" ? "Repositório" : "Demo online"}</span>
          <span>{String(index + 1).padStart(2, "0")}</span>
        </div>
      </div>
    </a>
  );
};

export default Card;
