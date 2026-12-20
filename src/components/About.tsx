import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";

/**
 * Texto que "acende" palavra por palavra conforme a seção atravessa a tela.
 * O progresso é passado via CSS var (--p) para evitar re-renderizações.
 */
const ScrollLitText = ({ text }: { text: string }) => {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // começa quando o topo chega a 85% da tela, termina quando o fim chega a 55%
      const start = vh * 0.85;
      const end = vh * 0.55;
      const total = rect.height + (start - end);
      const progress = Math.min(Math.max((start - rect.top) / total, 0), 1);
      el.style.setProperty("--p", progress.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <p
      ref={ref}
      className="text-pretty text-2xl leading-[1.35] font-normal tracking-[-0.02em] text-fg sm:text-3xl md:text-[2.4rem]"
      style={{ "--p": 0 } as CSSProperties}
    >
      {words.map((word, i) => (
        <span
          key={i}
          className="transition-opacity duration-200"
          style={{
            opacity: `clamp(0.16, calc(var(--p) * ${words.length + 4} - ${i}), 1)`,
          }}
        >
          {word}{" "}
        </span>
      ))}
    </p>
  );
};

const About = () => {
  return (
    <section id="sobre" className="relative py-28 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-subtle uppercase">
            <span className="text-accent">01</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
            <span>Sobre mim</span>
          </div>
        </Reveal>

        <div className="lg:col-span-8">
          <ScrollLitText text={profile.about} />
        </div>
      </div>
    </section>
  );
};

export default About;
