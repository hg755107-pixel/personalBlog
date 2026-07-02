import { useState, useEffect } from "react";
import { Feather, Github, Twitter, Mail, Rss, Search } from "lucide-react";

export default function Header() {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    // Elegant localized current time
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        timeZoneName: "short",
      };
      setCurrentTime(new Date().toLocaleTimeString("en-US", options));
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0F1115]/80 border-b border-white/5 transition-all duration-300">
      <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo / Brand */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-amber-500 text-black flex items-center justify-center transition-all group-hover:rotate-12 duration-300 shadow-sm shadow-amber-500/15">
            <Feather size={14} id="logo-icon" />
          </div>
          <div>
            <h1 className="font-serif font-light text-base tracking-widest uppercase text-white">
              The Quiet <span className="font-bold text-amber-500">Canvas</span>
            </h1>
            <p className="text-[9px] font-mono text-gray-400 tracking-[0.15em] -mt-1 uppercase">
              Digital Essays
            </p>
          </div>
        </div>

        {/* Dynamic Context Panel */}
        <div className="hidden sm:flex items-center gap-3 text-[10px] font-mono text-gray-400 border-l border-white/5 pl-4">
          <span>{new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
          <span className="text-white/10">•</span>
          <span>{currentTime}</span>
        </div>

        {/* Action Items */}
        <div className="flex items-center gap-4 text-gray-400">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
            aria-label="GitHub Profile"
            id="header-github-btn"
          >
            <Github size={16} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
            aria-label="Twitter Profile"
            id="header-twitter-btn"
          >
            <Twitter size={16} />
          </a>
          <a
            href="#newsletter"
            className="hover:text-white transition-colors duration-200"
            aria-label="Subscribe Newsletter"
            id="header-newsletter-btn"
          >
            <Mail size={16} />
          </a>
          <span className="text-white/10 hidden xs:inline">|</span>
          <button 
            className="hidden xs:flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 hover:border-white/20 bg-white/5 text-[10px] font-mono tracking-wider text-gray-300 transition-all hover:bg-white/10 cursor-pointer"
            onClick={() => alert("Search is in demo mode - feel free to read our premium feature article below!")}
            id="header-search-btn"
          >
            <Search size={11} />
            <span>Search</span>
          </button>
        </div>
      </div>
    </header>
  );
}
