import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

// I did something to the next.config.ts regarding the images so please check that out

export default function EventCard({
  title,
  image,
  slug,
  location,
  date,
  time,
}: Props) {
  return (
    <Link href={`/${slug}`} className="w-full h-fit flex flex-col gap-5">
      <div className="w-full aspect-4/3 flex items-center justify-center rounded-2xl relative overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="w-full h-full object-cover object-center"
        />
        <div className="w-8 aspect-square rounded-full absolute top-0 right-0 m-4 bg-neutral-800"></div>
      </div>
      <div className="w-full h-fit flex flex-col gap-2">
        <p className="font-extralight">{location}</p>
        <p className="text-xl font-semibold">{title}</p>
        <div className="w-full h-fit flex items-center gap-6 font-extralight">
          <p>{date}</p>
          <p className="text-neutral-600">|</p>
          <p>{time}</p>
        </div>
      </div>
    </Link>
  );
}
