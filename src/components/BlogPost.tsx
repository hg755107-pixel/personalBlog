import { useState, useEffect, MouseEvent, FormEvent } from "react";
import blogCover from "../assets/images/blog_cover_1782983580749.jpg";
import { Heart, Bookmark, Share2, Check, Sparkles, Send, Quote } from "lucide-react";

interface FloatingSpark {
  id: number;
  x: number;
  y: number;
}

export default function BlogPost() {
  const [claps, setClaps] = useState(() => {
    const saved = localStorage.getItem("quiet_canvas_claps");
    return saved ? parseInt(saved, 10) : 42;
  });
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [sparks, setSparks] = useState<FloatingSpark[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Newsletter states
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // AI Summary states
  const [aiSummary, setAiSummary] = useState("");
  const [generatingAi, setGeneratingAi] = useState(false);

  // Scroll Progress Tracking
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClap = (e: MouseEvent<HTMLButtonElement>) => {
    const newClaps = claps + 1;
    setClaps(newClaps);
    localStorage.setItem("quiet_canvas_claps", newClaps.toString());

    // Spawn a beautiful floating particle at the cursor position (relative to the button)
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newSpark: FloatingSpark = {
      id: Date.now() + Math.random(),
      x,
      y,
    };

    setSparks((prev) => [...prev, newSpark]);

    // Cleanup particle after animation finishes
    setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== newSpark.id));
    }, 1000);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert("Article link copied to clipboard! Feel free to share.");
    } else {
      alert("Sharing is in demo mode - link copied implicitly!");
    }
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubscribed(true);
      setEmail("");
    }, 1000);
  };

  const generateAiSummary = async () => {
    setGeneratingAi(true);
    try {
      const text = document.getElementById("post-body")?.innerText || "";
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await response.json();
      if (data.summary) {
        setAiSummary(data.summary);
      }
    } catch (error) {
      console.error("Failed to fetch AI summary:", error);
    } finally {
      setGeneratingAi(false);
    }
  };

  return (
    <article className="relative" id="main-blog-post">
      {/* Top Reading Progress Bar */}
      <div 
        className="fixed top-16 left-0 h-1 bg-amber-500 z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
        id="reading-progress-bar"
      ></div>

      {/* Meta Header */}
      <div className="text-center mt-12 mb-8 animate-fade-in">
        <span className="px-3 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-bold tracking-widest uppercase rounded-xs border border-amber-500/20">
          Mindfulness & Code
        </span>
        <h2 className="font-serif font-light text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight max-w-2xl mx-auto mt-6 px-2" id="post-title">
          The Art of Slowing Down in a <span className="italic text-gray-400">Fast-Paced World</span>
        </h2>
        
        <p className="text-gray-500 font-mono text-xs mt-6 flex items-center justify-center gap-2">
          <span>July 2, 2026</span>
          <span>&mdash;</span>
          <span>6 min read</span>
          <span>&mdash;</span>
          <span className="underline decoration-amber-500/35 text-gray-300">Alex Rivers</span>
        </p>
      </div>

      {/* Featured Cover Image */}
      <div className="relative group overflow-hidden rounded-2xl border border-white/5 shadow-md max-w-3xl mx-auto my-10 aspect-16/10 sm:aspect-16/9">
        <img
          src={blogCover}
          alt="Minimalist desk looking out onto sunrise forest"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          referrerPolicy="no-referrer"
          id="post-cover-image"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0F1115]/80 via-transparent to-transparent opacity-80"></div>
      </div>

      {/* Main Prose Content */}
      <div className="font-serif text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto px-1" id="post-body">
        {/* Dropcap paragraph */}
        <p className="mb-6 first-letter:text-6xl first-letter:font-bold first-letter:text-white first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:h-12 first-letter:mt-1">
          In a society obsessed with speed, instant feedback, and hyper-connectivity, taking a step back is often viewed as a regression. We measure our engineering output in daily commits, our social validity in instant notifications, and our relaxation in short, dopamine-heavy scroll sessions. But at what cost does this perpetual acceleration come?
        </p>

        <p className="mb-6">
          When we design systems, we recognize the fatal flaws of over-utilization. A server running consistently at 99% CPU is a system on the verge of collapse. It lacks the elastic overhead to manage sudden traffic spikes, and it leaves no room for background maintenance or cleaning. Yet, we subject our own minds to this exact 99% utilization model, leaving no empty space for idle thought or deep exploration.
        </p>

        {/* Highlight Quote */}
        <div className="my-10 p-6 bg-white/5 border-l-4 border-amber-500/80 rounded-r-xl relative" id="post-quote-box">
          <Quote className="absolute right-4 top-4 text-white/5" id="quote-icon" size={48} />
          <p className="font-serif italic text-gray-200 text-lg sm:text-xl relative z-10">
            "Digital solitude isn’t about isolating yourself from civilization. It’s about cultivating clean room spaces in your awareness where external algorithms aren't actively organizing your thoughts."
          </p>
        </div>

        <h3 className="font-serif font-bold text-2xl text-white mt-10 mb-4" id="post-heading-1">
          The Myth of Instant Velocity
        </h3>

        <p className="mb-6">
          In high-performance development teams, "velocity" is a standard metric. But physical velocity is a vector—it requires direction, not just speed. Running incredibly fast in a circle yields zero net velocity. 
        </p>
        
        <p className="mb-6">
          The same logic applies to our learning and creation processes. When we consume information too rapidly, we skip the cognitive phase of deep assimilation. We read a tweet, flag an article, watch a video on double speed, and believe we have learned. But learning is an active, slow-forming molecular process. Without reflection, knowledge simply glides across our attention like water on a polished glass pane.
        </p>

        <h3 className="font-serif font-bold text-2xl text-white mt-10 mb-4" id="post-heading-2">
          Designing Your Digital Sanctuary
        </h3>

        <p className="mb-6">
          So how do we transition from perpetual reactivity to deliberate creation? The answer lies in designing conscious constraints into our daily routines:
        </p>

        <ul className="list-disc list-outside space-y-3 mb-8 pl-6 text-sm sm:text-base text-gray-400 font-sans">
          <li>
            <strong className="text-white">Decouple Dev and Comms:</strong> Establish rigid boundaries between writing code or prose and checking messaging clients. Designate small, specific blocks of time for alignment, and shut down chat clients outside of them.
          </li>
          <li>
            <strong className="text-white">The Analog Buffer:</strong> Begin your day with a physical journal or sheet of paper before opening any digital screens. Write down your absolute priorities in ink.
          </li>
          <li>
            <strong className="text-white">Embrace Idle Time:</strong> Allow your mind to roam free during walks, transit, or tea breaks. Avoid reaching for your phone automatically at the first sign of quietness.
          </li>
        </ul>

        <p className="mb-6">
          As builders of digital tools, we hold a unique responsibility. We must design software that respects human cognitive limits, rather than actively hunting for attention metrics. But before we can build calm technology for others, we must learn to cultivate stillness within ourselves.
        </p>

        {/* AI Insight Section */}
        <div className="mt-12 mb-8 p-6 bg-amber-500/5 border border-amber-500/20 rounded-2xl" id="ai-insight">
          <div className="flex items-center gap-2 mb-4 text-amber-500">
            <Sparkles size={18} />
            <h4 className="font-serif font-semibold text-lg">AI Insight</h4>
          </div>

          {aiSummary ? (
            <div className="animate-fade-in">
              <p className="text-gray-300 italic text-base leading-relaxed">
                "{aiSummary}"
              </p>
              <button
                onClick={() => setAiSummary("")}
                className="mt-4 text-[10px] font-mono text-gray-500 hover:text-amber-500 transition-colors uppercase tracking-widest cursor-pointer"
              >
                &mdash; Dismiss Analysis
              </button>
            </div>
          ) : (
            <div>
              <p className="text-gray-400 text-sm mb-5 leading-relaxed">
                Harness the Gemini API to distill this essay's core philosophy into a poetic essence.
              </p>
              <button
                onClick={generateAiSummary}
                disabled={generatingAi}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F1115] border border-amber-500/30 text-amber-500 text-xs font-semibold rounded-lg hover:bg-amber-500/10 transition-all cursor-pointer disabled:opacity-50"
                id="generate-ai-btn"
              >
                {generatingAi ? (
                  <>
                    <div className="w-3 h-3 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={14} />
                    <span>Generate Summary</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Engagement Area */}
      <div className="max-w-2xl mx-auto my-12 border-y border-white/5 py-6 flex items-center justify-between px-2" id="engagement-panel">
        <div className="flex items-center gap-4">
          {/* Delighting Claps Button */}
          <div className="relative">
            <button
              onClick={handleClap}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-white/20 bg-white/5 text-gray-300 shadow-xs hover:bg-white/10 active:scale-95 transition-all group cursor-pointer"
              title="Give this essay some love!"
              id="clap-button"
            >
              <Heart className={`text-red-400 transition-transform group-hover:scale-110 ${claps > 42 ? "fill-red-400" : ""}`} size={16} />
              <span className="font-mono text-xs font-semibold text-gray-300">{claps} Claps</span>
            </button>

            {/* Custom floating particle claps animations */}
            {sparks.map((s) => (
              <span
                key={s.id}
                style={{ left: s.x, top: s.y - 20 }}
                className="absolute pointer-events-none text-amber-400 font-bold font-mono text-xs animate-bounce animate-ping duration-700 flex items-center gap-0.5"
              >
                <Sparkles size={10} className="inline text-amber-400" />
                +1
              </span>
            ))}
          </div>

          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={`p-2.5 rounded-full border transition-all cursor-pointer ${
              isBookmarked
                ? "bg-amber-500 border-amber-500 text-black"
                : "border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/10"
            }`}
            title="Bookmark this post"
            id="bookmark-button"
          >
            <Bookmark size={15} className={isBookmarked ? "fill-black" : ""} />
          </button>
        </div>

        <div>
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 transition-colors text-xs text-gray-300 font-medium cursor-pointer"
            id="share-button"
          >
            <Share2 size={14} />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Newsletter Block */}
      <div className="max-w-2xl mx-auto my-12 bg-[#14171D] text-white border border-white/5 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-sm" id="newsletter">
        {/* Abstract background blobs */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-[#0F1115] rounded-full blur-xl pointer-events-none"></div>

        <div className="relative z-10 text-center sm:text-left">
          <h3 className="font-serif font-light text-xl sm:text-2xl text-white">
            Subscribe to <span className="italic text-gray-400">Digital Solitude</span>
          </h3>
          <p className="text-gray-400 text-sm mt-2 max-w-md leading-relaxed font-light">
            Get a beautifully curated, monthly reflection on minimalist product design, conscious code, and the art of slowing down. No spam, ever.
          </p>

          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="mt-6 flex flex-col sm:flex-row gap-2.5 max-w-lg" id="newsletter-form">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-[#0F1115] border border-white/10 text-white placeholder:text-gray-600 text-sm rounded-lg px-4 py-2.5 focus:outline-hidden focus:border-amber-500/50 transition-all"
                id="newsletter-email-input"
              />
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 bg-amber-500 text-black hover:bg-amber-400 disabled:bg-neutral-700 disabled:text-neutral-500 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                id="newsletter-subscribe-btn"
              >
                {submitting ? (
                  <span>Joining...</span>
                ) : (
                  <>
                    <span>Join Newsletter</span>
                    <Send size={12} />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 animate-fade-in" id="newsletter-success">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                <Check size={16} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">You're on the list!</p>
                <p className="text-xs text-gray-400">Thanks for subscribing. Talk to you on the next quiet moon.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
