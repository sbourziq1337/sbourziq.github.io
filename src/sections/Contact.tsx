import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personal } from "@/data/personal";
import { Mail, Phone, Github, Linkedin, Send, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll(".animate-item") || [], {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormState({ name: "", email: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 lg:py-36 px-6 lg:px-20"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <span className="animate-item block font-mono text-xs text-muted-gray tracking-widest uppercase mb-4">
              Contact
            </span>
            <h2 className="animate-item font-sans font-semibold text-off-white text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight mb-6">
              Let's connect.
            </h2>
            <p className="animate-item text-muted-gray text-base leading-relaxed mb-10">
              Open for internships, collaborations, and ambitious projects.
              Whether you want to discuss infrastructure, AI systems, or startup
              ideas — I'm always interested.
            </p>

            <div className="animate-item space-y-5">
              <a
                href={`mailto:${personal.email}`}
                className="group flex items-center gap-4 text-off-white hover:text-cyan transition-colors"
              >
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-cyan/40 transition-colors">
                  <Mail size={18} />
                </div>
                <span className="font-mono text-sm">{personal.email}</span>
                <ArrowUpRight
                  size={14}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </a>

              <a
                href={`tel:${personal.phone.replace(/\s/g, "")}`}
                className="group flex items-center gap-4 text-off-white hover:text-cyan transition-colors"
              >
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-cyan/40 transition-colors">
                  <Phone size={18} />
                </div>
                <span className="font-mono text-sm">{personal.phone}</span>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 text-off-white hover:text-cyan transition-colors"
              >
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-cyan/40 transition-colors">
                  <Github size={18} />
                </div>
                <span className="font-mono text-sm">
                  github.com/sbourziq1337
                </span>
                <ArrowUpRight
                  size={14}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 text-off-white hover:text-cyan transition-colors"
              >
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-cyan/40 transition-colors">
                  <Linkedin size={18} />
                </div>
                <span className="font-mono text-sm">
                  linkedin.com/in/soufiane-bourziq
                </span>
                <ArrowUpRight
                  size={14}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </a>
            </div>
          </div>

          <div className="animate-item">
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl border border-white/5 bg-charcoal-light/30"
            >
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-xs text-muted-gray uppercase tracking-wider mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    className="w-full bg-transparent border-b border-muted-gray/30 py-3 text-off-white focus:border-cyan outline-none transition-colors"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-xs text-muted-gray uppercase tracking-wider mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    className="w-full bg-transparent border-b border-muted-gray/30 py-3 text-off-white focus:border-cyan outline-none transition-colors"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-xs text-muted-gray uppercase tracking-wider mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    rows={4}
                    className="w-full bg-transparent border-b border-muted-gray/30 py-3 text-off-white focus:border-cyan outline-none transition-colors resize-none"
                    placeholder="Tell me about your project..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className={`w-full py-4 rounded-full font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                    submitted
                      ? "bg-violet text-off-white"
                      : "bg-cyan text-charcoal hover:shadow-glow"
                  }`}
                >
                  {submitted ? (
                    <>Message sent!</>
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
