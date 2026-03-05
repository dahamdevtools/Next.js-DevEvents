"use client";

import Link from "next/link";
import posthog from "posthog-js";

export default function Header() {
  return (
    <header className="w-full h-fix flex items-center justify-center p-2 pb-0">
      <nav className="w-full h-fit flex items-center justify-between rounded-full gap-8 p-2 bg-neutral-900/50 backdrop-blur-2xl">
        <Link
          href={"/"}
          className="w-fit h-fit flex items-center gap-2 text-lg font-semibold"
        >
          <div className="w-12 aspect-square flex items-center justify-center">
            <div className="w-8 aspect-square rounded-full bg-neutral-800"></div>
          </div>
          DevEvents
        </Link>
        <div className="w-fit h-fit flex items-center gap-8">
          <Link href={"/"}>Home</Link>
          <Link href={"/"}>Events</Link>
          <Link
            href={"/"}
            className="w-fit h-12 flex items-center justify-center px-6 rounded-full bg-neutral-800/70 backdrop-blur-2xl"
            onClick={() => posthog.capture("create_event_clicked")}
          >
            Create Event
          </Link>
        </div>
      </nav>
    </header>
  );
}
