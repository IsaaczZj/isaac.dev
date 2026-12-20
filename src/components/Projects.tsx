import { personalProjects, profile } from "../data/portfolio";
import Card from "./Card";
import { ArrowUpRightIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const Projects = () => {
  return (
    <section id="projetos" className="relative border-t border-line py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          label="Projetos"
          title={
            <>
              Projetos pessoais,{" "}
              <em className="font-serif font-normal text-muted">feitos para aprender construindo.</em>
            </>
          }
          description="Aplicações full stack e front-end desenvolvidas para explorar arquitetura, usabilidade e novas tecnologias."
        />

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {personalProjects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 3) * 90} className="h-full">
              <Card {...project} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-fg"
          >
            <span className="border-b border-line-strong pb-0.5 transition-colors duration-300 group-hover:border-fg">
              Mais projetos no GitHub
            </span>
            <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
