"use client";

import { useState } from "react";
import { Heart, MessageCircle, Send, Smile, ThumbsUp } from "lucide-react";
import type { SeedPost } from "@/data/seed/app";
import { Avatar } from "@/components/ui/Avatar";

export function PostCard({ post }: { post: SeedPost }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="fb-card mb-4 overflow-hidden">
      <header className="flex items-start gap-3 p-4">
        <Avatar initials={post.initials} color={post.color} size="lg" label={post.author} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold leading-tight">{post.author}</p>
          <p className="text-xs text-fb-text2">{post.time} · {post.audience}</p>
        </div>
        <button type="button" aria-label="More options" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-fb-hover">···</button>
      </header>
      <p className="px-4 pb-3 text-[0.9375rem] leading-relaxed">{post.text}</p>
      {post.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.image} alt="Illustration accompanying the post" className="w-full object-cover" loading="lazy" />
      )}
      <div className="mx-4 flex items-center justify-between border-b border-fb-border py-2 text-xs text-fb-text2">
        <span className="flex items-center gap-1"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-fb-blue text-[0.625rem] text-white"><ThumbsUp size={11} /></span>{post.likes + (liked ? 1 : 0)}</span>
        <span>{post.comments} comments · {post.shares} shares</span>
      </div>
      <div className="grid grid-cols-3 gap-1 p-2">
        <button type="button" onClick={() => setLiked((v) => !v)} aria-pressed={liked} className="flex min-h-11 items-center justify-center gap-2 rounded-md font-semibold text-fb-text2 hover:bg-fb-hover">
          <Heart size={20} strokeWidth={1.7} className={liked ? "fill-fb-blue text-fb-blue" : ""} /> Like
        </button>
        <button type="button" className="flex min-h-11 items-center justify-center gap-2 rounded-md font-semibold text-fb-text2 hover:bg-fb-hover"><MessageCircle size={20} strokeWidth={1.7} /> Comment</button>
        <button type="button" className="flex min-h-11 items-center justify-center gap-2 rounded-md font-semibold text-fb-text2 hover:bg-fb-hover"><Send size={20} strokeWidth={1.7} /> Share</button>
      </div>
      <div className="hidden px-4 pb-4 sm:block">
        <button type="button" aria-label="Add reaction" className="mr-1 inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-fb-hover"><Smile size={18} strokeWidth={1.5} /></button>
        <div className="inline-flex w-[calc(100%-3rem)] items-center rounded-full bg-fb-hover px-4 py-2 text-sm text-fb-text2">Write a comment...</div>
      </div>
    </article>
  );
}
