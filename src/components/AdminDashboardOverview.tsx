import React from "react";
import Link from "next/link";
import { getPayloadClient } from "@/lib/payload";

export async function AdminDashboardOverview() {
  const payload = await getPayloadClient();

  const [chapters, caseLaws, articles, forum, feedback] = await Promise.all([
    payload.count({ collection: "chapters" }),
    payload.count({ collection: "case-laws" }),
    payload.count({ collection: "articles" }),
    payload.count({ collection: "forum-threads" }),
    payload.count({ collection: "feedback-submissions" }),
  ]);

  const recentFeedback = await payload.find({
    collection: "feedback-submissions",
    sort: "-createdAt",
    limit: 3,
  });

  const stats = [
    {
      label: "Compendium Chapters",
      count: chapters.totalDocs,
      href: "/admin/collections/chapters",
      color: "#0F2537",
    },
    {
      label: "Case Laws & Orders",
      count: caseLaws.totalDocs,
      href: "/admin/collections/case-laws",
      color: "#E06319",
    },
    {
      label: "Blogs & Articles",
      count: articles.totalDocs,
      href: "/admin/collections/articles",
      color: "#0D7377",
    },
    {
      label: "Forum Q&A Threads",
      count: forum.totalDocs,
      href: "/admin/collections/forum-threads",
      color: "#1A3A54",
    },
    {
      label: "Edition 2.0 Feedback",
      count: feedback.totalDocs,
      href: "/admin/collections/feedback-submissions",
      color: "#C75310",
    },
  ];

  return (
    <div
      style={{
        marginBottom: "28px",
        padding: "24px",
        borderRadius: "14px",
        background: "linear-gradient(135deg, #0F2537 0%, #1A3A54 100%)",
        color: "#FFFFFF",
        border: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#FCD34D",
              marginBottom: "4px",
            }}
          >
            ASCI × Khaitan &amp; Co · Content Management
          </div>
          <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 700, color: "#FFFFFF" }}>
            The AdLaw Compendium — Admin Overview
          </h2>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <Link
            href="/admin/collections/chapters/create"
            style={{
              padding: "8px 14px",
              borderRadius: "8px",
              backgroundColor: "#E06319",
              color: "#FFFFFF",
              fontSize: "12px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            + New Chapter
          </Link>
          <Link
            href="/admin/collections/case-laws/create"
            style={{
              padding: "8px 14px",
              borderRadius: "8px",
              backgroundColor: "#0D7377",
              color: "#FFFFFF",
              fontSize: "12px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            + New Case Law
          </Link>
          <Link
            href="/admin/collections/articles/create"
            style={{
              padding: "8px 14px",
              borderRadius: "8px",
              backgroundColor: "rgba(255,255,255,0.14)",
              color: "#FFFFFF",
              fontSize: "12px",
              fontWeight: 600,
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            + Write Article
          </Link>
          <Link
            href="/"
            target="_blank"
            style={{
              padding: "8px 14px",
              borderRadius: "8px",
              backgroundColor: "#FFFFFF",
              color: "#0F2537",
              fontSize: "12px",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            View Live Website ↗
          </Link>
        </div>
      </div>

      {/* Stats Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "12px",
        }}
      >
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            style={{
              display: "block",
              padding: "14px 16px",
              borderRadius: "10px",
              backgroundColor: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.14)",
              textDecoration: "none",
              color: "#FFFFFF",
            }}
          >
            <div style={{ fontSize: "24px", fontWeight: 800, lineHeight: 1.1 }}>{s.count}</div>
            <div style={{ fontSize: "12px", color: "#CBD5E1", marginTop: "4px" }}>{s.label}</div>
          </Link>
        ))}
      </div>

      {recentFeedback.docs.length > 0 && (
        <div
          style={{
            marginTop: "16px",
            paddingTop: "14px",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            fontSize: "12px",
            color: "#E2E8F0",
          }}
        >
          <strong style={{ color: "#FCD34D" }}>Latest Edition 2.0 Feedback:</strong>{" "}
          {recentFeedback.docs.map((fb, idx) => (
            <span key={fb.id}>
              {idx > 0 ? " · " : ""}
              {String(fb.name)} ({String(fb.topic)})
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
