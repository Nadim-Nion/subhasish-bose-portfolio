import { useEffect, useRef } from "react";
export const PointerHalo = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const halo = ref.current!;
    const enabled = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    let frame = 0;
    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      halo.hidden = true;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !enabled.matches) return hide();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        halo.hidden = false;
        halo.style.transform =
          "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
        halo.classList.toggle(
          "over",
          !!(event.target as Element)?.closest?.("a,button,article"),
        );
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    enabled.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      enabled.removeEventListener("change", hide);
    };
  }, []);
  return <div ref={ref} hidden aria-hidden className="halo" />;
};
