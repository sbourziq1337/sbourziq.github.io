import { useEffect, useState } from "react";
import HeroScene from "@/components/HeroScene";
import { personal } from "@/data/personal";
import { ChevronDown } from "lucide-react";

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

function useTextScramble(text: string, delay: number = 0) {
  const [display, setDisplay] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 30;
    const finalText = text;
    let raf: number;

    const timeout = setTimeout(() => {
      const animate = () => {
        frame++;
        const progress = frame / totalFrames;
        let result = "";
        for (let i = 0; i < finalText.length; i++) {
          if (finalText[i] === " ") {
            result += " ";
          } else if (i < progress * finalText.length) {
            result += finalText[i];
          } else {
            result += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        setDisplay(result);
        if (frame < totalFrames) {
          raf = requestAnimationFrame(animate);
        } else {
          setDisplay(finalText);
          setDone(true);
        }
      };
      raf = requestAnimationFrame(animate);
    }, delay);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [text, delay]);

  return { display, done };
}

function useTypewriter(text: string, delay: number = 0, speed: number = 40) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let i = 0;
    let raf: number;
    const timeout = setTimeout(() => {
      const type = () => {
        if (i <= text.length) {
          setDisplay(text.slice(0, i));
          i++;
          raf = setTimeout(type, speed) as unknown as number;
        }
      };
      type();
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearTimeout(raf);
    };
  }, [text, delay, speed]);

  return display;
}

export default function Hero() {
  const { display: firstName } = useTextScramble("SOUFIANE", 300);
  const { display: lastName } = useTextScramble("BOURZIQ", 600);
  const subtitle = useTypewriter(personal.title, 1200, 35);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-end overflow-hidden"
    >
      <HeroScene />

      <div className="relative z-10 w-full px-6 lg:px-20 pb-20 lg:pb-28 pt-32">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-6">
            <span className="font-mono text-xs text-muted-gray tracking-widest uppercase">
              Portfolio 2026
            </span>
          </div>

          <h1 className="font-sans font-bold text-off-white leading-[0.95] tracking-tight">
            <span className="block text-[clamp(3rem,10vw,7rem)]">{firstName}</span>
            <span className="block text-[clamp(3rem,10vw,7rem)] gradient-text">
              {lastName}
            </span>
          </h1>

          <div className="mt-6 h-8">
            <p className="font-mono text-sm md:text-base text-muted-gray">
              {subtitle}
              <span className="inline-block w-2 h-4 bg-cyan ml-1 animate-pulse align-middle" />
            </p>
          </div>

          <div className="mt-10 flex items-center gap-6">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 px-6 py-3 bg-cyan text-charcoal font-medium text-sm rounded-full overflow-hidden transition-all hover:shadow-glow"
            >
              <span className="relative z-10">Get in touch</span>
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 text-sm text-muted-gray hover:text-off-white transition-colors"
            >
              View projects <ChevronDown size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-cyan to-transparent animate-pulse-glow" />
      </div>
    </section>
  );
}
