import { education, personalInterests, techStack } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import Tag from "./Tag";

const SkillsAndEducation = () => {
  return (
    <section id="stack" className="relative border-t border-line py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          label="Stack & Formação"
          title={
            <>
              Ferramentas do dia a dia{" "}
              <em className="font-serif font-normal text-muted">e a base por trás delas.</em>
            </>
          }
        />

        {/* Stack técnica em linhas */}
        <div className="mt-16 border-t border-line">
          {techStack.map((group, i) => (
            <Reveal key={group.title} delay={i * 70}>
              <div className="group relative grid gap-4 border-b border-line py-7 transition-colors duration-500 hover:bg-surface/40 sm:grid-cols-12 sm:items-center sm:px-4">
                <span
                  className="absolute top-0 bottom-0 left-0 w-px origin-top scale-y-0 bg-accent transition-transform duration-500 ease-out-expo group-hover:scale-y-100"
                  aria-hidden="true"
                />
                <div className="flex items-baseline gap-4 sm:col-span-4">
                  <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                  <h3 className="text-lg font-medium tracking-tight text-fg transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 sm:col-span-8">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Formação + Pessoal */}
        <div className="mt-24 grid gap-16 lg:grid-cols-2 lg:gap-10">
          <div>
            <Reveal>
              <h3 className="font-mono text-xs tracking-[0.18em] text-subtle uppercase">
                Educação
              </h3>
            </Reveal>
            <ul className="mt-8 space-y-10">
              {education.map((edu, i) => (
                <Reveal as="li" key={edu.institution} delay={i * 90}>
                  <p className="text-xl font-medium tracking-tight text-fg">{edu.institution}</p>
                  <ul className="mt-3 space-y-2">
                    {edu.courses.map((course) => (
                      <li key={course} className="flex gap-3 text-[15px] text-muted">
                        <span className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" aria-hidden="true" />
                        {course}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ul>
          </div>

          <div>
            <Reveal>
              <h3 className="font-mono text-xs tracking-[0.18em] text-subtle uppercase">
                Além do código
              </h3>
            </Reveal>
            <ul className="mt-8 grid gap-4">
              {personalInterests.map((item, i) => (
                <Reveal as="li" key={item.title} delay={i * 90}>
                  <div className="group rounded-2xl border border-line bg-surface/40 p-6 transition-[border-color,background-color] duration-500 hover:border-line-strong hover:bg-surface">
                    <p className="font-serif text-2xl text-fg italic transition-colors duration-500 group-hover:text-accent-strong">
                      {item.title}
                    </p>
                    <p className="text-pretty mt-2 text-[15px] leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsAndEducation;
