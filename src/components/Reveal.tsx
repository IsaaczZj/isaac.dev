import { useEffect, useRef, useState } from "react";
import type { ElementType, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Atraso da animação em ms. */
  delay?: number;
  as?: ElementType;
};

/** Revela o conteúdo com fade + leve deslocamento quando entra na tela. */
const Reveal = ({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: RevealProps) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,translate,filter] duration-[1100ms] ease-out-expo ${
        visible
          ? "translate-y-0 opacity-100 blur-[0px]"
          : "translate-y-8 opacity-0 blur-[3px]"
      } ${className}`}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
