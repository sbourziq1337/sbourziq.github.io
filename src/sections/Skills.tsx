import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills, skillCategories } from "@/data/skills";

gsap.registerPlugin(ScrollTrigger);

function SkillCarousel3D() {
  const [rotation, setRotation] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    let lastTime = 0;
    const speed = 0.3;

    const animate = (time: number) => {
      if (!lastTime) lastTime = time;
      const delta = time - lastTime;
      lastTime = time;

      if (!isHovered) {
        setRotation((prev) => prev + speed * (delta / 16));
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isHovered]);

  const count = skills.length;
  const radius = 280;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[400px] flex items-center justify-center perspective-[1000px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="relative w-[180px] h-[180px] preserve-3d transition-transform duration-100"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateY(${rotation}deg)`,
        }}
      >
        {skills.map((skill, i) => {
          const angle = (360 / count) * i;
          const isCyan = skill.borderColor === "cyan";
          return (
            <div
              key={skill.name}
              className={`absolute inset-0 w-[180px] h-[180px] rounded-xl border ${
                isCyan ? "border-cyan/40" : "border-violet/40"
              } bg-charcoal-light/80 backdrop-blur-sm flex flex-col items-center justify-center gap-2 hover:shadow-glow transition-shadow duration-300`}
              style={{
                transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                backfaceVisibility: "hidden",
              }}
            >
              <span
                className={`font-mono text-lg font-bold ${
                  isCyan ? "text-cyan" : "text-violet"
                }`}
              >
                {skill.name}
              </span>
              <span className="font-mono text-xs text-muted-gray">
                {skill.category}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current?.querySelectorAll(".skill-card") || [], {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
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
      id="skills"
      ref={sectionRef}
      className="relative py-28 lg:py-36 px-6 lg:px-20 bg-charcoal-light/30"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <span className="block font-mono text-xs text-muted-gray tracking-widest uppercase mb-4">
            Expertise
          </span>
          <h2 className="font-sans font-semibold text-off-white text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight">
            Skills & Technologies
          </h2>
        </div>

        <div className="hidden md:block mb-20">
          <SkillCarousel3D />
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="skill-card group p-6 rounded-xl border border-white/5 bg-charcoal-light/50 hover:border-cyan/30 hover:shadow-glow transition-all duration-300"
            >
              <h3 className="font-mono text-sm font-medium text-off-white mb-4">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full text-xs font-mono bg-white/5 text-muted-gray group-hover:text-cyan group-hover:bg-cyan/10 transition-colors duration-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
