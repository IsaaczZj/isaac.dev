import { experiences } from "../data/portfolio";
import { MapPinIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import Tag from "./Tag";

const Experience = () => {
  return (
    <section id="experiencia" className="relative border-t border-line py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          label="Experiência"
          title={
            <>
              Software para o setor público,{" "}
              <em className="font-serif font-normal text-muted">com IA no centro.</em>
            </>
          }
        />

        {experiences.map((exp) => (
          <div key={exp.organization} className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Coluna fixa com o cargo */}
            <aside className="lg:col-span-4">
              <Reveal className="lg:sticky lg:top-28">
                <div className="flex items-center gap-2 font-mono text-xs text-muted">
                  {exp.current && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  )}
                  {exp.period}
                </div>

                <h3 className="mt-4 text-4xl font-medium tracking-[-0.04em] text-fg">
                  {exp.organizationShort}
                </h3>
                <p className="mt-1 text-sm text-muted">{exp.organization}</p>

                <p className="mt-6 text-base leading-snug text-fg">{exp.role}</p>
                <p className="mt-2 text-sm text-subtle">{exp.unit}</p>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-subtle">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  {exp.location}
                </p>

                <p className="text-pretty mt-6 border-l border-line-strong pl-4 text-sm leading-relaxed text-muted">
                  {exp.summary}
                </p>
              </Reveal>
            </aside>

            {/* Projetos */}
            <ol className="space-y-4 lg:col-span-8">
              {exp.projects.map((project, i) => (
                <Reveal as="li" key={project.id} delay={i * 80}>
                  <article className="group relative overflow-hidden rounded-2xl border border-line bg-surface/50 p-6 transition-[border-color,background-color,translate] duration-500 ease-out-expo hover:-translate-y-1 hover:border-line-strong hover:bg-surface sm:p-8">
                    {/* brilho sutil no hover */}
                    <div
                      className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                      aria-hidden="true"
                    />

                    <header className="relative flex items-start justify-between gap-6">
                      <div>
                        <h4 className="text-xl font-medium tracking-tight text-fg sm:text-2xl">
                          {project.title}
                        </h4>
                        <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
                      </div>
                      <span className="font-mono text-xs text-subtle transition-colors duration-500 group-hover:text-accent">
                        {project.id}
                      </span>
                    </header>

                    <ul className="relative mt-6 space-y-3">
                      {project.highlights.map((text) => (
                        <li
                          key={text}
                          className="text-pretty flex gap-3 text-[15px] leading-relaxed text-muted"
                        >
                          <span
                            className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong transition-[width,background-color] duration-500 group-hover:w-4 group-hover:bg-accent/70"
                            aria-hidden="true"
                          />
                          <span>{text}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="relative mt-7 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
