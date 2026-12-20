import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Rolagem suave (inércia) para a página inteira, incluindo links âncora (#secao).
 * Desativada para quem prefere movimento reduzido.
 */
export const useSmoothScroll = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: { offset: -72 },
      autoRaf: true,
    });

    return () => lenis.destroy();
  }, []);
};
