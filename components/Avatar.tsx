/**
 * Round profile picture in the header. Shows initials if PHOTO is null:
 * the photo is a 160px copy of the favicon portrait.
 */
import Image from "next/image";

const PHOTO: string | null = "/assets/profile.jpg";

export function Avatar() {
  return (
    <span className="relative block h-10 w-10 overflow-hidden rounded-full ring-1 ring-mono-200 transition duration-300 ease-settle group-hover:ring-2 group-hover:ring-accent-amber motion-safe:group-hover:scale-105 dark:ring-mono-700">
      {PHOTO ? (
        <Image src={PHOTO} alt="Roshan Lal Yogi" fill sizes="40px" preload className="object-cover" />
      ) : (
        <span className="flex h-full w-full items-center justify-center bg-mono-100 font-display text-sm text-mono-950 dark:bg-mono-800 dark:text-mono-50">
          RY
        </span>
      )}
    </span>
  );
}
