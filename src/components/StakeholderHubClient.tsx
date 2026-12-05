"use client";

import React, { useState } from "react";
import Link from "next/link";

interface ForumThreadDoc {
  id: number | string;
  persona: string;
  author: string;
  chapterNum?: number | null;
  title: string;
  body: string;
  upvotes?: number | null;
  replies?: { author: string; text: string }[] | null;
}

interface PollOptionDoc {
  id: number | string;
  label: string;
  votes?: number | null;
}

interface ChapterLite {
  num: number;
  slug: string;
  title: string;
}

import type { TeamMemberDoc } from "@/lib/types";

export function StakeholderHubClient({
  initialThreads,
  initialPoll,
  chapters,
  teamMembers,
  directoryContributors,
  directoryOffices,
  pollQuestion,
}: {
  initialThreads: ForumThreadDoc[];
  initialPoll: PollOptionDoc[];
  chapters: ChapterLite[];
  teamMembers: TeamMemberDoc[];
  directoryContributors: string;
  directoryOffices: string;
  pollQuestion: string;
}) {
  const [subtab, setSubtab] = useState<"forum" | "poll" | "directory">("forum");
  const [threads, setThreads] = useState<ForumThreadDoc[]>(initialThreads);
  const [poll, setPoll] = useState<PollOptionDoc[]>(initialPoll);
  const [votedId, setVotedId] = useState<number | string | null>(null);
  const [replyOpenId, setReplyOpenId] = useState<number | string | null>(null);
  const [replyAuthor, setReplyAuthor] = useState("");
  const [replyText, setReplyText] = useState("");

  // Forum form
  const [persona, setPersona] = useState("Brand/Advertiser");
  const [author, setAuthor] = useState("");
  const [chapterNum, setChapterNum] = useState("1");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [posting, setPosting] = useState(false);
  const [forumSubmitted, setForumSubmitted] = useState(false);

  // Feedback form
  const [fbName, setFbName] = useState("");
  const [fbOrg, setFbOrg] = useState("");
  const [fbTopic, setFbTopic] = useState("Request New Sector Playbook");
  const [fbMessage, setFbMessage] = useState("");
  const [fbSaved, setFbSaved] = useState(false);

  async function submitQuestion(e: React.FormEvent) {
    e.preventDefault();
    setPosting(true);
    setForumSubmitted(false);
    try {
      const res = await fetch("/api/forum-threads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          persona,
          author,
          chapterNum: Number(chapterNum),
          title,
          body,
          upvotes: 1,
          replies: [],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.doc?.status === "published") {
          setThreads([data.doc, ...threads]);
        } else {
          setForumSubmitted(true);
        }
        setAuthor("");
        setTitle("");
        setBody("");
      }
    } finally {
      setPosting(false);
    }
  }

  async function submitReply(e: React.FormEvent, threadId: number | string) {
    e.preventDefault();
    if (!replyAuthor.trim() || !replyText.trim()) return;
    const res = await fetch("/api/engage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "reply_forum",
        threadId,
        author: replyAuthor,
        text: replyText,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.replies)) {
        setThreads(
          threads.map((t) => (t.id === threadId ? { ...t, replies: data.replies } : t))
        );
      }
      setReplyOpenId(null);
      setReplyAuthor("");
      setReplyText("");
    }
  }

  async function upvoteThread(thread: ForumThreadDoc) {
    const nextVotes = (thread.upvotes || 0) + 1;
    setThreads(threads.map((t) => (t.id === thread.id ? { ...t, upvotes: nextVotes } : t)));
    await fetch(`/api/forum-threads/${thread.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ upvotes: nextVotes }),
    });
  }

  async function votePoll(opt: PollOptionDoc) {
    if (votedId !== null) return;
    const nextVotes = (opt.votes || 0) + 1;
    setVotedId(opt.id);
    setPoll(poll.map((p) => (p.id === opt.id ? { ...p, votes: nextVotes } : p)));
    await fetch(`/api/poll-options/${opt.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ votes: nextVotes }),
    });
  }

  async function submitFeedback(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/feedback-submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: fbName,
        org: fbOrg,
        topic: fbTopic,
        message: fbMessage,
      }),
    });
    if (res.ok) {
      setFbSaved(true);
      setFbName("");
      setFbOrg("");
      setFbMessage("");
    }
  }

  const totalVotes = poll.reduce((sum, p) => sum + (p.votes || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-teal">
          Collaborative Ecosystem
        </span>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-1">
          Stakeholder Interaction Hub
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Engage with brands, creative agencies, in-house counsel, creators, and media platforms on real-world AdLaw compliance.
        </p>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 mb-6">
        <button
          onClick={() => setSubtab("forum")}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 cursor-pointer ${
            subtab === "forum"
              ? "border-ambercta text-ambercta"
              : "border-transparent text-slate-600 hover:text-navy"
          }`}
        >
          Q&amp;A &amp; Peer Forum
        </button>
        <button
          onClick={() => setSubtab("poll")}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 cursor-pointer ${
            subtab === "poll"
              ? "border-ambercta text-ambercta"
              : "border-transparent text-slate-600 hover:text-navy"
          }`}
        >
          Edition 2.0 Feedback &amp; Polls
        </button>
        <button
          onClick={() => setSubtab("directory")}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 cursor-pointer ${
            subtab === "directory"
              ? "border-ambercta text-ambercta"
              : "border-transparent text-slate-600 hover:text-navy"
          }`}
        >
          Editorial Team &amp; Directory
        </button>
      </div>

      {/* Sub-tab A: Q&A Forum */}
      {subtab === "forum" && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h2 className="font-serif font-bold text-lg text-navy mb-3">
              Ask a Compliance Question
            </h2>
            <form onSubmit={submitQuestion} className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-4">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Your Stakeholder Persona
                </label>
                <select
                  value={persona}
                  onChange={(e) => setPersona(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="Brand/Advertiser">Brand / Advertiser</option>
                  <option value="Creative Agency">Creative Agency</option>
                  <option value="In-House Counsel">In-House Counsel</option>
                  <option value="Influencer/Creator">Influencer / Creator</option>
                  <option value="Media/Platform">Media / Platform</option>
                </select>
              </div>
              <div className="md:col-span-4">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Your Name / Handle
                </label>
                <input
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  type="text"
                  placeholder="e.g., Priya Nair"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div className="md:col-span-4">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Relevant Chapter
                </label>
                <select
                  value={chapterNum}
                  onChange={(e) => setChapterNum(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  {chapters.map((c) => (
                    <option key={c.num} value={c.num}>
                      Ch {String(c.num).padStart(2, "0")}: {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-12 space-y-2">
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  type="text"
                  placeholder="Question headline..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
                <textarea
                  required
                  rows={2}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Provide brief campaign context..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div className="md:col-span-12 flex flex-wrap items-center justify-between gap-3">
                {forumSubmitted ? (
                  <div className="text-xs font-semibold text-teal bg-teal-soft px-3 py-2 rounded-xl">
                    Question submitted for moderator review! It will appear once approved in /admin.
                  </div>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  disabled={posting}
                  className="px-5 py-2 rounded-xl bg-ambercta hover:bg-ambercta-hover text-white font-semibold text-sm cursor-pointer disabled:opacity-50"
                >
                  {posting ? "Posting..." : "Post Question"}
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-4">
            {threads.map((t) => {
              const ch = chapters.find((c) => c.num === t.chapterNum);
              return (
                <div
                  key={t.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-teal-soft text-teal font-semibold">
                        {t.persona}
                      </span>
                      <span className="font-bold text-navy">{t.author}</span>
                      {ch && (
                        <Link
                          href={`/compendium/${ch.slug}`}
                          className="px-2 py-0.5 rounded bg-slate-100 text-navy font-semibold hover:bg-navy hover:text-white"
                        >
                          Ch {String(ch.num).padStart(2, "0")}
                        </Link>
                      )}
                    </div>
                    <button
                      onClick={() => upvoteThread(t)}
                      className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-ambercta-soft text-xs font-bold text-navy cursor-pointer"
                    >
                      ▲ {t.upvotes || 0}
                    </button>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-navy">{t.title}</h3>
                  <p className="text-sm text-slate-600">{t.body}</p>
                  {t.replies && t.replies.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      {t.replies.map((r, i) => (
                        <div key={i} className="bg-slate-50 p-3 rounded-xl text-xs">
                          <span className="font-bold text-navy">{r.author}: </span>
                          <span className="text-slate-700">{r.text}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      onClick={() =>
                        setReplyOpenId(replyOpenId === t.id ? null : t.id)
                      }
                      className="text-xs font-semibold text-teal hover:underline cursor-pointer"
                    >
                      {replyOpenId === t.id ? "Cancel Reply" : "+ Reply to Thread"}
                    </button>
                    {replyOpenId === t.id && (
                      <form
                        onSubmit={(e) => submitReply(e, t.id)}
                        className="mt-2 grid sm:grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200"
                      >
                        <input
                          required
                          value={replyAuthor}
                          onChange={(e) => setReplyAuthor(e.target.value)}
                          placeholder="Your Name / Role"
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                        />
                        <input
                          required
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Write your reply..."
                          className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                        />
                        <div className="sm:col-span-3 flex justify-end">
                          <button
                            type="submit"
                            className="px-3.5 py-1.5 rounded-lg bg-navy text-white text-xs font-semibold cursor-pointer"
                          >
                            Post Reply
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Sub-tab B: Polls & Feedback */}
      {subtab === "poll" && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-teal">
              Live Community Poll
            </span>
            <h2 className="font-serif font-bold text-xl text-navy mt-1 mb-4">
              {pollQuestion}
            </h2>
            <div className="space-y-3">
              {poll.map((p) => {
                const votes = p.votes || 0;
                const pct = totalVotes ? Math.round((votes / totalVotes) * 100) : 0;
                const isSelected = votedId === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => votePoll(p)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                      isSelected
                        ? "border-ambercta bg-ambercta-soft/40"
                        : "border-slate-200 hover:border-teal bg-white"
                    }`}
                  >
                    <div
                      className="absolute inset-y-0 left-0 bg-teal/10 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                    <div className="relative flex items-center justify-between gap-2 text-sm">
                      <span className="font-medium text-navy">{p.label}</span>
                      <span className="font-bold text-teal shrink-0">{pct}%</span>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 text-xs text-slate-500 font-medium">
              {totalVotes} total community votes (saved in database)
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-ambercta">
              Edition 2.0 Co-Creation
            </span>
            <h2 className="font-serif font-bold text-xl text-navy mt-1 mb-2">
              Submit Feedback to ASCI &amp; Khaitan &amp; Co
            </h2>
            <p className="text-xs text-slate-600 mb-4">
              Suggest new sectoral playbooks, emerging case studies, or regulatory clarifications for the next edition.
            </p>
            <form onSubmit={submitFeedback} className="space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  required
                  value={fbName}
                  onChange={(e) => setFbName(e.target.value)}
                  type="text"
                  placeholder="Your Name"
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  required
                  value={fbOrg}
                  onChange={(e) => setFbOrg(e.target.value)}
                  type="text"
                  placeholder="Organization / Role"
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <select
                value={fbTopic}
                onChange={(e) => setFbTopic(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option>Request New Sector Playbook</option>
                <option>Clarification on Existing Chapter</option>
                <option>Report New Regulatory Order / Advisory</option>
                <option>Toolkit / Calculator Feature Suggestion</option>
              </select>
              <textarea
                required
                rows={3}
                value={fbMessage}
                onChange={(e) => setFbMessage(e.target.value)}
                placeholder="Share your inputs and feedback..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white font-semibold text-sm cursor-pointer"
              >
                Submit Feedback
              </button>
              {fbSaved && (
                <div className="text-xs font-semibold text-teal bg-teal-soft p-3 rounded-xl">
                  Feedback submitted and logged in the CMS Admin Dashboard!
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Sub-tab C: Directory */}
      {subtab === "directory" && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teamMembers.map((person) => (
              <div
                key={person.id}
                className={`rounded-2xl border p-5 shadow-sm ${
                  person.highlight
                    ? "bg-teal-soft border-teal/20"
                    : "bg-white border-slate-200"
                }`}
              >
                <div className="font-serif font-bold text-lg text-navy">{person.name}</div>
                <div className="text-xs font-semibold text-teal">{person.role}</div>
                {!person.highlight && (
                  <div className="text-xs text-slate-500 mt-1">{person.organization}</div>
                )}
                {person.bioNote ? (
                  <div className="text-xs text-slate-600 mt-2">{person.bioNote}</div>
                ) : (
                  person.email && (
                    <div className="mt-3 text-xs text-navy font-medium">{person.email}</div>
                  )
                )}
              </div>
            ))}
          </div>
          <div className="bg-navy text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs uppercase tracking-widest text-amber-300 font-bold">
                Other Contributors
              </div>
              <div className="text-sm text-slate-200 mt-1">{directoryContributors}</div>
            </div>
            <div className="text-xs text-slate-300">{directoryOffices}</div>
          </div>
        </div>
      )}
    </div>
  );
}
