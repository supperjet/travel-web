import { gsap } from "gsap";
import { useLayoutEffect, type RefObject } from "react";

export function useEntrance(scope: RefObject<HTMLElement | null>, selector: string, axis: "x" | "y" = "y") {
  useLayoutEffect(() => {
    if (!scope.current) return;
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(selector, {
        opacity: 0.3,
        [axis]: 18,
        duration: 0.5,
        stagger: 0.09,
        ease: "power2.out",
      });
    }, scope.current);
    return () => motion.revert();
  }, [axis, scope, selector]);
}
