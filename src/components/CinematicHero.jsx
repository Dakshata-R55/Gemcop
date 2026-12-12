import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cta, site } from "../data/site.js";
import Button from "./Button.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicHero() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set([".cine-anim", ".cine-copy"], { clearProps: "all" });
    });

    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=8%",
          pin: true,
          scrub: 0.25,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      tl.to(".cine-anim", { y: 6, ease: "none" }, 0);
    });

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=8%",
          pin: true,
          scrub: 0.25,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      tl.to(".cine-anim", { y: -8, scale: 0.98, ease: "none" }, 0);
      tl.to(".cine-copy", { y: -6, ease: "none" }, 0);
    });

    ScrollTrigger.refresh();

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative overflow-hidden">
      <div className="relative flex min-h-[86svh] lg:min-h-[88svh] items-center overflow-hidden pt-24 pb-10 sm:pt-28 lg:pt-28 lg:pb-12">
        <div className="container-site relative z-20 grid w-full items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
          <div className="cine-copy max-w-xl lg:max-w-[36rem]">
            <h1 className="display-title text-[clamp(2.4rem,5.5vw,5.2rem)]">
              {site.brandLine}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">
              Structured growth systems — not isolated marketing output.
            </p>
            <div className="mt-7 flex flex-wrap gap-4 sm:mt-8">
              <Button to={cta.to} variant="gold" className="rounded-full">
                {cta.label}
              </Button>
              <Button to="/case-studies" variant="secondary" className="rounded-full">
                Explore Our Work
              </Button>
            </div>
          </div>

          {/* Animated Golden Logo GIF positioned below navbar */}
          <div
            aria-hidden="true"
            className="cine-anim pointer-events-none flex items-center justify-center lg:justify-end"
          >
            <img
              src="/assets/gemcop-animation.gif"
              alt=""
              className="h-auto max-h-[min(42svh,20rem)] w-auto max-w-full object-contain mix-blend-screen opacity-90 sm:max-h-[min(48svh,24rem)] lg:max-h-[min(58svh,32rem)] select-none"
              style={{
                maskImage: "radial-gradient(circle at center, black 65%, transparent 98%)",
                WebkitMaskImage: "radial-gradient(circle at center, black 65%, transparent 98%)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
