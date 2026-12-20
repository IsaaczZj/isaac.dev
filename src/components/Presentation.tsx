import { useEffect, useRef } from "react";
import type { CSSProperties, MouseEvent } from "react";
import foto from "../assets/foto.png";
import { marqueeStack, profile } from "../data/portfolio";
import { ArrowRightIcon, ArrowUpRightIcon, GithubIcon, LinkedinIcon } from "./Icons";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

const Presentation = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);

  // Parallax leve na foto enquanto a página rola
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.min(window.scrollY, 800);
      if (photoRef.current) {
        photoRef.current.style.transform = `translate3d(0, ${y * 0.08}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Holofote que acompanha o cursor
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28 sm:pt-32"
      style={{ "--mx": "50%", "--my": "30%" } as CSSProperties}
    >
      {/* Fundo: grade + brilho + holofote */}
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx) var(--my), rgb(255 255 255 / 0.045), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          {/* Status */}
          <div
            className="inline-flex animate-fade items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pr-4 pl-3 text-xs text-muted backdrop-blur-sm"
            style={delay(100)}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inset-0 animate-pulse-dot rounded-full bg-accent" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            Atualmente no {profile.status}
          </div>

          {/* Nome */}
          <h1 className="mt-8 text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.92] font-medium tracking-[-0.055em] text-fg">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="block animate-rise" style={delay(180)}>
                {profile.firstName}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="block animate-rise text-muted/70" style={delay(280)}>
                {profile.lastName}
                <span className="text-accent">.</span>
              </span>
            </span>
          </h1>

          {/* Cargo */}
          <p
            className="mt-8 max-w-xl animate-fade text-xl leading-snug tracking-tight text-fg sm:text-2xl"
            style={delay(450)}
          >
            Engenheiro de Software{" "}
            <em className="font-serif text-[1.18em] font-normal text-accent-strong">
              Full Stack
            </em>
            , criando sistemas resilientes com foco em back-end.
          </p>

          <ul
            className="mt-5 flex animate-fade flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-subtle"
            style={delay(550)}
          >
            {profile.focus.map((item, i) => (
              <li key={item} className="flex items-center gap-4">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-line-strong" aria-hidden="true" />}
                {item}
              </li>
            ))}
          </ul>

          {/* Ações */}
          <div
            className="mt-10 flex animate-fade flex-wrap items-center gap-3"
            style={delay(650)}
          >
            <a
              href="#experiencia"
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-ink transition-all duration-300 hover:bg-white hover:shadow-[0_8px_30px_-10px_rgb(255_255_255/0.35)]"
            >
              Ver experiência
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm text-fg transition-colors duration-300 hover:border-fg/40 hover:bg-elevated"
            >
              Currículo (PDF)
              <ArrowUpRightIcon className="h-4 w-4 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
            </a>

            <div className="ml-1 flex items-center gap-1">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full text-muted transition-all duration-300 hover:-translate-y-0.5 hover:bg-elevated hover:text-fg"
              >
                <GithubIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full text-muted transition-all duration-300 hover:-translate-y-0.5 hover:bg-elevated hover:text-fg"
              >
                <LinkedinIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>

        {/* Foto + ficha */}
        <div className="animate-fade lg:col-span-4" style={delay(500)}>
          <div ref={photoRef} className="mx-auto w-full max-w-[300px] will-change-transform lg:ml-auto">
            <figure className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-2">
              <div className="overflow-hidden rounded-xl">
                <img
                  src={foto}
                  alt={`Foto de ${profile.name}`}
                  className="aspect-[4/4.5] w-full object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="flex items-center justify-between px-2 pt-3 pb-1 font-mono text-[11px] text-subtle">
                <span>isaac.medeiros</span>
                <span>{profile.location}</span>
              </figcaption>
            </figure>

            <dl className="mt-4 divide-y divide-line rounded-2xl border border-line bg-surface/60 px-4 font-mono text-xs backdrop-blur-sm">
              {[
                ["atual", "TRE-CE"],
                ["foco", "Back-end · DevOps"],
                ["stack", "Java · Node · React · Docker"],
              ].map(([key, value]) => (
                <div key={key} className="flex items-center justify-between py-2.5">
                  <dt className="text-subtle">{key}</dt>
                  <dd className="text-muted">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Letreiro de tecnologias */}
      <div
        className="relative mt-16 animate-fade border-y border-line/70 bg-surface/30 py-5"
        style={delay(800)}
      >
        <div className="fade-x group flex overflow-hidden">
          <div className="flex w-max shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused]">
            {[...marqueeStack, ...marqueeStack].map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                aria-hidden={i >= marqueeStack.length}
                className="flex items-center gap-10 pr-10 font-mono text-sm text-subtle transition-colors duration-300 hover:text-fg"
              >
                {tech}
                <span className="h-1 w-1 rounded-full bg-line-strong" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Presentation;
