"use client";

import { useState, type FormEvent } from "react";
import { Image as ImageIcon, ListChecks, Smile, Video } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { SEED_USERS } from "@/data/seed/app";

export function Composer() {
  const me = SEED_USERS[0];
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [posted, setPosted] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;
    setPosted(true);
    setText("");
    setOpen(false);
  }

  return (
    <div className="fb-card mb-4 p-4">
      <form onSubmit={submit}>
        <div className="flex items-center gap-3">
          <Avatar initials={me.initials} color={me.color} size="lg" label={me.name} />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="h-11 flex-1 rounded-full bg-fb-hover px-4 text-left text-[0.9375rem] text-fb-text2"
          >
            What&apos;s on your mind, Christpor?
          </button>
        </div>
        {open && (
          <div className="mt-3">
            <label className="sr-only" htmlFor="composer-text">Post text</label>
            <textarea
              id="composer-text"
              className="fb-input min-h-[96px] resize-y"
              placeholder="Write something..."
              value={text}
              onChange={(e) => { setText(e.target.value); setPosted(false); }}
              autoFocus
            />
          </div>
        )}
        <div className="mt-3 flex items-center justify-between border-t border-fb-border pt-3">
          <div className="flex items-center gap-1 text-sm font-semibold text-fb-text2">
            <button type="button" className="flex min-h-11 items-center gap-2 rounded-md px-2 hover:bg-fb-hover"><Video size={20} className="text-red-500" strokeWidth={1.6} /><span className="hidden sm:inline">Live video</span></button>
            <button type="button" className="flex min-h-11 items-center gap-2 rounded-md px-2 hover:bg-fb-hover"><ImageIcon size={20} className="text-green-600" strokeWidth={1.6} /><span className="hidden sm:inline">Photo/video</span></button>
            <button type="button" className="flex min-h-11 items-center gap-2 rounded-md px-2 hover:bg-fb-hover"><Smile size={20} className="text-amber-500" strokeWidth={1.6} /><span className="hidden sm:inline">Feeling/activity</span></button>
            <button type="button" className="hidden min-h-11 items-center gap-2 rounded-md px-2 hover:bg-fb-hover lg:flex"><ListChecks size={20} className="text-blue-600" strokeWidth={1.6} /> Tagged</button>
          </div>
          {open && <Button type="submit" className="text-sm">Post</Button>}
        </div>
      </form>
      {posted && <p role="status" className="mt-3 rounded-md bg-green-50 px-3 py-2 text-sm text-green-800">Demo post saved locally only; nothing was published.</p>}
    </div>
  );
}
