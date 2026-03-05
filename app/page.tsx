"use client";

import Link from "next/link";
import posthog from "posthog-js";
import EventCard from "./components/EventCard";

const events = [
  {
    title: "Event 01",
    image: "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg",
    slug: "slug-1",
    location: "Location-1",
    date: "date-1",
    time: "time-1",
  },
  {
    title: "Event 02",
    image: "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg",
    slug: "slug-2",
    location: "Location-2",
    date: "date-2",
    time: "time-2",
  },
];

export default function Home() {
  return (
    <div className="w-full h-full flex flex-col items-center px-8">
      <main className="w-full max-w-3xl h-fit flex flex-col items-center gap-5 pt-24 pb-16">
        <h1 className="text-6xl text-center font-semibold">
          The Hub For Every Dev Event You Can&apos;t Miss
        </h1>
        <h2 className="text-xl text-center font-extralight">
          Hackathons, Meetups and Conferences... All in One Place.
        </h2>
        <Link
          href={"#events"}
          className="w-fit h-fit px-6 py-3 rounded-full bg-neutral-900/50 backdrop-blur-2xl"
          onClick={() => posthog.capture("explore_events_clicked")}
        >
          Explore Events
        </Link>
      </main>
      <div id="events" className="w-full h-full flex flex-col gap-8 py-8">
        <p className="text-2xl font-semibold">Featured Events</p>
        <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {events.map((event, index) => (
            <div
              key={index}
              className="w-full h-fit flex items-center justify-center"
            >
              <EventCard {...event} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
