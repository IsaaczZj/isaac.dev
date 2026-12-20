type LogoProps = {
  className?: string;
};

/**
 * Monograma "IM": quadrado arredondado escuro, letras em traço e o ponto de acento.
 * Mesmo desenho do favicon (public/favicon.svg). Anima no hover de um `.group` pai.
 */
const Logo = ({ className = "h-8 w-8" }: LogoProps) => {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="14"
        className="fill-elevated stroke-line-strong transition-[stroke] duration-500 group-hover:stroke-accent/60"
        strokeWidth="2"
      />
      <g
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-fg"
      >
        <path d="M15 20v24" />
        <path
          d="M24 44V20l9 14 9-14v24"
          pathLength={1}
          className="[stroke-dasharray:1] [stroke-dashoffset:0] group-hover:animate-[logo-draw_0.9s_var(--ease-out-expo)]"
        />
      </g>
      <circle
        cx="50"
        cy="41.5"
        r="3.5"
        className="origin-[50px_41.5px] fill-accent transition-transform duration-500 ease-out-expo group-hover:scale-125"
      />
    </svg>
  );
};

export default Logo;
