import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile } from "../data/portfolio";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "./Icons";

const navItems = [
  { id: "sobre", label: "Sobre" },
  { id: "experiencia", label: "Experiência" },
  { id: "projetos", label: "Projetos" },
  { id: "stack", label: "Stack" },
  { id: "contato", label: "Contato" },
] as const;

type Indicator = { left: number; width: number; visible: boolean };

const Navbar = () => {
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState<Indicator>({
    left: 0,
    width: 0,
    visible: false,
  });

  const progressRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Barra de progresso + estado "rolado"
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
      setScrolled(window.scrollY > 24);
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

  // Seção ativa
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    const hero = document.getElementById("inicio");
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) setActiveId("");
      },
      { threshold: [0.5] }
    );
    if (hero) heroObserver.observe(hero);

    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, []);

  // Indicador deslizante sob o link ativo
  useLayoutEffect(() => {
    const measure = () => {
      const el = activeId ? linkRefs.current[activeId] : null;
      if (!el) {
        setIndicator((prev) => ({ ...prev, visible: false }));
        return;
      }
      setIndicator({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeId]);

  // Fecha o menu mobile com Esc
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        ref={progressRef}
        className="h-px origin-left scale-x-0 bg-accent/80"
        aria-hidden="true"
      />

      <div
        className={`transition-[background-color,border-color,backdrop-filter] duration-500 ${
          menuOpen
            ? "border-b border-line bg-ink/95 backdrop-blur-xl"
            : scrolled
              ? "border-b border-line/80 bg-ink/70 backdrop-blur-xl"
              : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#inicio"
            className="group flex items-center gap-2.5"
            aria-label="Ir para o início"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-elevated font-mono text-[11px] font-medium text-fg transition-colors duration-300 group-hover:border-accent/60 group-hover:text-accent">
              IM
            </span>
            <span className="text-sm font-medium tracking-tight text-fg">
              {profile.name}
            </span>
          </a>

          <nav
            className="relative hidden items-center md:flex"
            aria-label="Navegação principal"
          >
            <span
              className={`absolute top-1/2 h-8 -translate-y-1/2 rounded-full bg-elevated ring-1 ring-line transition-all duration-500 ease-out-expo ${
                indicator.visible ? "opacity-100" : "opacity-0"
              }`}
              style={{ left: indicator.left, width: indicator.width }}
              aria-hidden="true"
            />
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative z-10 rounded-full px-4 py-1.5 text-sm transition-colors duration-300 ${
                    isActive ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-1.5 rounded-full border border-line-strong px-4 py-1.5 text-sm text-fg transition-colors duration-300 hover:border-fg/40 hover:bg-elevated sm:inline-flex"
            >
              Currículo
              <ArrowUpRightIcon className="h-3.5 w-3.5 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-muted transition-colors hover:text-fg md:hidden"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
            >
              {menuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        <div
          id="menu-mobile"
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo md:hidden ${
            menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <nav className="overflow-hidden" aria-label="Navegação mobile">
            <ul className="flex flex-col px-5 pt-2 pb-6">
              {navItems.map((item, i) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    tabIndex={menuOpen ? 0 : -1}
                    className={`flex items-baseline justify-between border-b border-line py-4 text-2xl tracking-tight transition-colors ${
                      activeId === item.id ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {item.label}
                    <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-ink"
                >
                  Ver currículo (PDF)
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
