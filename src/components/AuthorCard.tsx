import authorAvatar from "../assets/images/author_avatar_1782983594865.jpg";
import { Twitter, Github, Linkedin, ExternalLink } from "lucide-react";

export default function AuthorCard() {
  return (
    <div className="bg-[#14171D] border border-white/5 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-center md:items-start transition-all hover:border-white/10" id="author-card">
      {/* Avatar portrait with decorative amber gradient ring */}
      <div className="relative shrink-0">
        <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-amber-500 to-orange-300 opacity-70 blur-xs"></div>
        <img
          src={authorAvatar}
          alt="Alex Rivers portrait"
          className="relative w-20 h-20 rounded-full object-cover border-2 border-[#14171D] shadow-md"
          referrerPolicy="no-referrer"
          id="author-avatar"
        />
      </div>

      {/* Author Details */}
      <div className="flex-1 text-center md:text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono font-semibold tracking-widest text-gray-500 uppercase">
              About the Author
            </span>
            <h3 className="font-serif font-semibold text-lg text-white mt-0.5" id="author-name">
              Alex Rivers
            </h3>
          </div>
          
          {/* Social connections */}
          <div className="flex items-center justify-center md:justify-start gap-2.5 text-gray-400 mt-1 sm:mt-0">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-full hover:bg-white/5 hover:text-white transition-colors"
              aria-label="Twitter Profile"
              id="author-twitter-link"
            >
              <Twitter size={15} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-full hover:bg-white/5 hover:text-white transition-colors"
              aria-label="GitHub Profile"
              id="author-github-link"
            >
              <Github size={15} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-full hover:bg-white/5 hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
              id="author-linkedin-link"
            >
              <Linkedin size={15} />
            </a>
          </div>
        </div>

        <p className="text-gray-400 text-sm mt-3 leading-relaxed font-light">
          Alex is a developer, minimalist product designer, and slow-living advocate. He spends his days crafting high-contrast digital experiences, drinking oolong tea, and observing the intersections between digital speed and analog slowness.
        </p>

        {/* Highlighted projects / badges */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mt-4 text-xs">
          <span className="px-2.5 py-1 rounded-sm bg-white/5 border border-white/10 text-gray-300 font-mono text-[10px]">
            #minimal-tech
          </span>
          <span className="px-2.5 py-1 rounded-sm bg-white/5 border border-white/10 text-gray-300 font-mono text-[10px]">
            #digital-solitude
          </span>
          <a
            href="https://alexrivers.dev"
            className="inline-flex items-center gap-1 text-gray-400 hover:text-white font-mono text-[10px] ml-1 transition-colors group"
            id="author-portfolio-link"
          >
            alexrivers.dev
            <ExternalLink size={10} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
