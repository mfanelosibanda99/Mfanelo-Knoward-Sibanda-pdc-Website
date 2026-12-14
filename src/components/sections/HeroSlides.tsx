"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = ["/images/hero.jpg", "/images/hero-2.jpg", "/images/hero-31.jpg"];

export default function HeroSlides() {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const start = setTimeout(() => setReady(true), 60);
    const id = setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      7000
    );
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, []);

  return (
    <>
      {slides.map((src, i) => (
        <div
          key={src}
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            opacity: i === active ? 1 : 0,
            transform: i === active && ready ? "scale(1.12)" : "scale(1)",
            transition:
              "opacity 1600ms ease-in-out, transform 9000ms ease-out",
          }}
        >
          <Image
            src={src}
            alt=""
            fill
            priority={i === 0}
            quality={85}
            sizes="100vw"
            className="object-cover object-[center_30%]"
          />
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-28 z-20 flex justify-center gap-2 md:bottom-36">
        {slides.map((src, i) => (
          <button
            key={src}
            onClick={() => setActive(i)}
            aria-label={`Show photo ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-500 ${
              i === active ? "w-8 bg-white" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </>
  );
}