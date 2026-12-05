import { NextResponse } from "next/server";
import { getPayloadClient } from "@/lib/payload";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const payload = await getPayloadClient();

    if (body.action === "like_article" && body.articleId) {
      const art = await payload.findByID({
        collection: "articles",
        id: body.articleId,
      });
      const nextLikes = (Number(art.likes) || 0) + 1;
      await payload.update({
        collection: "articles",
        id: body.articleId,
        data: { likes: nextLikes },
      });
      return NextResponse.json({ likes: nextLikes });
    }

    if (body.action === "comment_article" && body.articleId && body.author && body.text) {
      const art = await payload.findByID({
        collection: "articles",
        id: body.articleId,
      });
      const existing = Array.isArray(art.comments) ? art.comments : [];
      const nextComments = [
        ...existing,
        { author: String(body.author).trim(), text: String(body.text).trim() },
      ];
      await payload.update({
        collection: "articles",
        id: body.articleId,
        data: { comments: nextComments },
      });
      return NextResponse.json({ comments: nextComments });
    }

    if (body.action === "reply_forum" && body.threadId && body.author && body.text) {
      const thread = await payload.findByID({
        collection: "forum-threads",
        id: body.threadId,
      });
      const existing = Array.isArray(thread.replies) ? thread.replies : [];
      const nextReplies = [
        ...existing,
        { author: String(body.author).trim(), text: String(body.text).trim() },
      ];
      await payload.update({
        collection: "forum-threads",
        id: body.threadId,
        data: { replies: nextReplies },
      });
      return NextResponse.json({ replies: nextReplies });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error" },
      { status: 500 }
    );
  }
}
