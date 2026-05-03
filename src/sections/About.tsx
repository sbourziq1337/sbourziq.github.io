import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personal } from "@/data/personal";
import { Download } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current?.querySelectorAll(".animate-item") || [], {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(imageRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 lg:py-36 px-6 lg:px-20"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          <div ref={textRef} className="lg:col-span-3">
            <span className="animate-item block font-mono text-xs text-muted-gray tracking-widest uppercase mb-6">
              About
            </span>
            <h2 className="animate-item font-sans font-semibold text-off-white text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight mb-8">
              Building systems
              <br />
              <span className="gradient-text">that matter.</span>
            </h2>
            <p className="animate-item text-muted-gray text-base leading-relaxed mb-6">
              I'm a Software Engineering student at{" "}
              <span className="text-off-white">{personal.school}</span>, deep in
              the craft of backend systems, infrastructure automation, and
              AI-enabled applications. From low-level C++ systems to
              Docker-based deployments and LLM orchestration — I build things
              that work, scale, and ship.
            </p>
            <p className="animate-item text-muted-gray text-base leading-relaxed mb-8">
              My focus is on reliable backend architecture, DevOps pipelines,
              and the intersection of AI with real-world systems. I'm actively
              seeking a PFE internship where I can contribute to production
              infrastructure and grow as an engineer.
            </p>
            <a
              href="#contact"
              className="animate-item inline-flex items-center gap-2 px-6 py-3 border border-muted-gray text-off-white text-sm rounded-full hover:border-cyan hover:text-cyan hover:shadow-glow transition-all duration-300"
            >
              <Download size={16} />
              Download CV
            </a>
          </div>

          <div ref={imageRef} className="lg:col-span-2">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-cyan/20 to-violet/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img
                src="/images/about-portrait.jpg"
                alt="Soufiane Bourziq"
                className="relative w-full aspect-[3/4] object-cover rounded-2xl"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-charcoal/80 backdrop-blur-md rounded-xl border border-white/5">
                <p className="font-mono text-xs text-cyan">{personal.school}</p>
                <p className="font-mono text-xs text-muted-gray mt-1">
                  {personal.schoolLevel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
