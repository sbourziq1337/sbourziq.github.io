import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline } from "@/data/timeline";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.from(lineRef.current, {
          scaleY: 0,
          transformOrigin: "top",
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        });
      }

      gsap.from(itemsRef.current?.querySelectorAll(".timeline-item") || [], {
        x: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: itemsRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-28 lg:py-36 px-6 lg:px-20 bg-charcoal-light/30"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-16">
          <span className="block font-mono text-xs text-muted-gray tracking-widest uppercase mb-4">
            Journey
          </span>
          <h2 className="font-sans font-semibold text-off-white text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight">
            The path so far
          </h2>
        </div>

        <div className="relative">
          <div
            ref={lineRef}
            className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan via-violet to-transparent"
          />

          <div ref={itemsRef} className="space-y-12">
            {timeline.map((item, i) => (
              <div
                key={i}
                className="timeline-item relative pl-8 md:pl-20"
              >
                <div className="absolute left-0 md:left-8 top-1 -translate-x-1/2 w-3 h-3 rounded-full bg-charcoal border-2 border-cyan" />

                <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-8">
                  <span className="font-mono text-sm text-cyan whitespace-nowrap min-w-[140px]">
                    {item.date}
                  </span>
                  <div>
                    <h3 className="font-sans font-semibold text-lg text-off-white">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="font-mono text-xs text-muted-gray mt-1">
                        {item.subtitle}
                      </p>
                    )}
                    <p className="text-muted-gray text-sm leading-relaxed mt-2 max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-cyan text-charcoal font-medium rounded-full hover:shadow-glow transition-all duration-300"
          >
            Let's build something together
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
