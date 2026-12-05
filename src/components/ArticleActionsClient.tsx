"use client";

import React, { useState } from "react";

interface CommentItem {
  author: string;
  text: string;
}

export function ArticleActionsClient({
  articleId,
  initialLikes,
  initialComments,
}: {
  articleId: number | string;
  initialLikes: number;
  initialComments: CommentItem[];
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<CommentItem[]>(initialComments);
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleLike() {
    if (liked) return;
    setLiked(true);
    setLikes((n) => n + 1);
    const res = await fetch("/api/engage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "like_article", articleId }),
    });
    if (res.ok) {
      const data = await res.json();
      if (typeof data.likes === "number") setLikes(data.likes);
    }
  }

  async function handleComment(e: React.FormEvent) {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/engage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "comment_article",
          articleId,
          author,
          text,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.comments)) setComments(data.comments);
        setAuthor("");
        setText("");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pt-6 border-t border-slate-200 space-y-6">
      {/* Like Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={handleLike}
          disabled={liked}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            liked
              ? "bg-ambercta text-white"
              : "bg-slate-100 hover:bg-ambercta-soft text-navy"
          }`}
        >
          <span>♥</span>
          <span>{liked ? "Helpful" : "Mark Helpful"}</span>
          <span className="px-1.5 py-0.5 rounded bg-black/10">{likes}</span>
        </button>
        <span className="text-xs text-slate-500">
          {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
        </span>
      </div>

      {/* Comments List */}
      <div className="space-y-3">
        <h2 className="font-serif font-bold text-lg text-navy">
          Reader Commentary ({comments.length})
        </h2>
        {comments.map((c, idx) => (
          <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
            <div className="text-xs font-bold text-navy mb-1">{c.author}</div>
            <div className="text-sm text-slate-600">{c.text}</div>
          </div>
        ))}
      </div>

      {/* Add Comment Form */}
      <form onSubmit={handleComment} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-teal">
          Add Commentary
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <input
            required
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Your Name / Role"
            className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
          />
          <input
            required
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share your perspective..."
            className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 rounded-xl bg-navy hover:bg-navy-light text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            {submitting ? "Posting..." : "Post Comment"}
          </button>
        </div>
      </form>
    </div>
  );
}
