import { personal } from "@/data/personal";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6 lg:px-20">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted-gray">
          © 2026 {personal.name}. All rights reserved.
        </p>
        <p className="font-mono text-xs text-muted-gray">
          Built with React + Three.js + Tailwind
        </p>
      </div>
    </footer>
  );
}
