import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/projects";
import { ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      if (imageRef.current) {
        gsap.from(imageRef.current, {
          scale: 1.1,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        });
      }
    }, cardRef);

    return () => ctx.revert();
  }, []);

  const widths = ["lg:col-span-7", "lg:col-span-5 lg:col-start-8", "lg:col-span-6 lg:col-start-4"];
  const widthClass = widths[index % 3];

  return (
    <div
      ref={cardRef}
      className={`${widthClass} group relative rounded-2xl overflow-hidden bg-charcoal-light border border-white/5 hover:border-cyan/20 hover:-translate-y-2 hover:shadow-glow-lg transition-all duration-500`}
    >
      <div ref={imageRef} className="relative aspect-video overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-light via-transparent to-transparent" />
        {project.featured && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-cyan/20 backdrop-blur-sm rounded-full border border-cyan/30">
            <span className="font-mono text-xs text-cyan font-medium">
              Featured
            </span>
          </div>
        )}
      </div>

      <div className="p-6 lg:p-8">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <h3 className="font-sans font-semibold text-xl text-off-white group-hover:text-cyan transition-colors">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-muted-gray mt-1">
              {project.subtitle}
            </p>
          </div>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-gray hover:text-cyan transition-colors"
              aria-label={`View ${project.title}`}
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>

        <p className="text-muted-gray text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-xs font-mono bg-cyan/10 text-cyan border border-cyan/20"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current?.querySelectorAll(".animate-item") || [], {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className="relative py-28 lg:py-36 px-6 lg:px-20">
      <div className="max-w-[1200px] mx-auto">
        <div ref={headerRef} className="mb-16">
          <span className="animate-item block font-mono text-xs text-muted-gray tracking-widest uppercase mb-4">
            Selected Work
          </span>
          <h2 className="animate-item font-sans font-semibold text-off-white text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight">
            Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
