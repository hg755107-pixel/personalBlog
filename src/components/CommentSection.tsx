import { useState, useEffect, FormEvent } from "react";
import { MessageSquare, Send, ThumbsUp, Calendar, Trash2 } from "lucide-react";

interface Comment {
  id: string;
  name: string;
  avatarColor: string;
  text: string;
  date: string;
  likes: number;
  isUserCreated?: boolean;
}

const DEFAULT_COMMENTS: Comment[] = [
  {
    id: "comment-1",
    name: "Clara Vance",
    avatarColor: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",
    text: "This resonates deeply. As a remote engineer, the constant ping of notifications feels like continuous mental context switching. Your recommendation of scheduling asynchronous 'stillness breaks' is exactly what my schedule is missing.",
    date: "July 2, 2026",
    likes: 24,
  },
  {
    id: "comment-2",
    name: "Marcus K.",
    avatarColor: "bg-amber-500/15 text-amber-400 border border-amber-500/20",
    text: "The phrase 'The Myth of Instant Velocity' is fantastic. We mistake being busy for being productive, and we mistake being always available for being helpful. Beautifully written, Alex.",
    date: "July 1, 2026",
    likes: 18,
  },
  {
    id: "comment-3",
    name: "Sienna Chen",
    avatarColor: "bg-blue-500/15 text-blue-400 border border-blue-500/20",
    text: "Do you have any recommendations for books that expand on digital solitude or conscious computing? I would love to read more on this philosophy.",
    date: "June 29, 2026",
    likes: 9,
  }
];

const AVATAR_COLORS = [
  "bg-red-500/15 text-red-400 border border-red-500/20",
  "bg-pink-500/15 text-pink-400 border border-pink-500/20",
  "bg-purple-500/15 text-purple-400 border border-purple-500/20",
  "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20",
  "bg-blue-500/15 text-blue-400 border border-blue-500/20",
  "bg-teal-500/15 text-teal-400 border border-teal-500/20",
  "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",
  "bg-amber-500/15 text-amber-400 border border-amber-500/20",
  "bg-orange-500/15 text-orange-400 border border-orange-500/20",
];

export default function CommentSection() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [likedComments, setLikedComments] = useState<string[]>([]);

  // Load comments and likes from local storage on mount
  useEffect(() => {
    const savedComments = localStorage.getItem("quiet_canvas_comments");
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    } else {
      setComments(DEFAULT_COMMENTS);
    }

    const savedLikes = localStorage.getItem("quiet_canvas_comment_likes");
    if (savedLikes) {
      setLikedComments(JSON.parse(savedLikes));
    }
  }, []);

  // Save comments when state changes
  const saveCommentsToStorage = (updatedComments: Comment[]) => {
    setComments(updatedComments);
    localStorage.setItem("quiet_canvas_comments", JSON.stringify(updatedComments));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !commentText.trim()) return;

    // Pick random background for avatar
    const randomColor = AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];

    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      name: name.trim(),
      avatarColor: randomColor,
      text: commentText.trim(),
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
      likes: 0,
      isUserCreated: true,
    };

    const updated = [newComment, ...comments];
    saveCommentsToStorage(updated);
    setName("");
    setCommentText("");
  };

  const handleLike = (id: string) => {
    let updatedLikes = [...likedComments];
    const hasLiked = likedComments.includes(id);

    const updatedComments = comments.map((c) => {
      if (c.id === id) {
        if (hasLiked) {
          updatedLikes = updatedLikes.filter((item) => item !== id);
          return { ...c, likes: c.likes - 1 };
        } else {
          updatedLikes.push(id);
          return { ...c, likes: c.likes + 1 };
        }
      }
      return c;
    });

    setLikedComments(updatedLikes);
    localStorage.setItem("quiet_canvas_comment_likes", JSON.stringify(updatedLikes));
    saveCommentsToStorage(updatedComments);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete your comment?")) {
      const updated = comments.filter((c) => c.id !== id);
      saveCommentsToStorage(updated);
    }
  };

  const getInitials = (fullName: string) => {
    return fullName
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <section className="mt-16 border-t border-white/5 pt-10" id="comments-section">
      <div className="flex items-center gap-2.5 mb-8">
        <MessageSquare className="text-gray-400" size={18} />
        <h3 className="font-serif font-light text-xl text-white">
          Discussions <span className="text-gray-500 font-mono text-xs">({comments.length})</span>
        </h3>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="bg-[#14171D] border border-white/5 rounded-xl p-5 mb-8 shadow-sm" id="comment-form">
        <h4 className="font-medium text-xs font-mono uppercase tracking-wider text-gray-400 mb-3">Join the conversation</h4>
        <div className="space-y-3">
          <div>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full text-sm px-3 py-2 rounded-lg border border-white/10 bg-[#0F1115] text-white placeholder:text-gray-600 focus:border-amber-500/50 focus:outline-hidden transition-all duration-200"
              maxLength={40}
              id="comment-name-input"
            />
          </div>
          <div>
            <textarea
              placeholder="Share your thoughts on conscious digital design or slowing down..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              required
              rows={3}
              className="w-full text-sm px-3 py-2 rounded-lg border border-white/10 bg-[#0F1115] text-white placeholder:text-gray-600 focus:border-amber-500/50 focus:outline-hidden transition-all duration-200 resize-none"
              maxLength={500}
              id="comment-text-input"
            ></textarea>
          </div>
          <div className="flex justify-between items-center pt-1">
            <span className="text-[10px] font-mono text-gray-500">
              Max 500 characters
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-amber-500 text-black text-xs font-semibold hover:bg-amber-400 transition-colors duration-200 cursor-pointer shadow-xs"
              id="comment-submit-btn"
            >
              <span>Post Comment</span>
              <Send size={11} />
            </button>
          </div>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-6" id="comments-list">
        {comments.length === 0 ? (
          <div className="text-center py-8 bg-white/5 rounded-xl border border-dashed border-white/10">
            <p className="text-gray-500 text-sm">No discussions yet. Be the first to comment!</p>
          </div>
        ) : (
          comments.map((comment) => {
            const hasLiked = likedComments.includes(comment.id);
            return (
              <div
                key={comment.id}
                className="flex gap-4 p-4 rounded-xl border border-white/5 hover:bg-white/5 transition-colors"
                id={`comment-item-${comment.id}`}
              >
                {/* User initials bubble */}
                <div
                  className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center font-mono text-xs font-semibold ${comment.avatarColor}`}
                >
                  {getInitials(comment.name)}
                </div>

                {/* Comment Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h5 className="font-semibold text-sm text-white font-serif truncate">
                      {comment.name}
                    </h5>
                    <div className="flex items-center gap-1.5 text-gray-500 shrink-0">
                      <Calendar size={10} />
                      <span className="text-[9px] font-mono">{comment.date}</span>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm mt-1.5 leading-relaxed font-light whitespace-pre-wrap">
                    {comment.text}
                  </p>

                  {/* Actions (Like, Delete if user-created) */}
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/5">
                    <button
                      onClick={() => handleLike(comment.id)}
                      className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border transition-all cursor-pointer ${
                        hasLiked
                          ? "bg-amber-500 border-amber-500 text-black font-semibold"
                          : "border-white/10 bg-white/5 hover:bg-white/10 text-gray-400"
                      }`}
                      id={`like-comment-btn-${comment.id}`}
                    >
                      <ThumbsUp size={10} />
                      <span className="font-mono text-[9px]">{comment.likes}</span>
                    </button>

                    {comment.isUserCreated && (
                      <button
                        onClick={() => handleDelete(comment.id)}
                        className="text-gray-500 hover:text-red-400 p-1 rounded-sm transition-colors cursor-pointer"
                        title="Delete Comment"
                        id={`delete-comment-btn-${comment.id}`}
                      >
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
