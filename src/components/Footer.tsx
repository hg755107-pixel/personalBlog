import { Feather } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-[#0F1115]/50 mt-20" id="site-footer">
      <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Branding & Tagline */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 font-serif font-light text-white text-sm tracking-widest uppercase">
            <Feather size={12} className="text-amber-500" />
            <span>The Quiet <span className="font-bold text-amber-500">Canvas</span></span>
          </div>
          <p className="text-xs text-gray-500 mt-2 font-light">
            Deliberate thoughts on technology, design, and slowing down.
          </p>
        </div>

        {/* Right: Fine-print & Copyright */}
        <div className="text-center md:text-right text-[10px] font-mono text-gray-600 tracking-widest uppercase space-y-1">
          <p>© {currentYear} Alex Rivers &bull; All Rights Reserved</p>
          <p className="text-[9px] text-gray-700 font-sans tracking-normal lowercase italic">
            Designed with absolute care. Powered by React & Tailwind.
          </p>
        </div>
      </div>
    </footer>
  );
}
