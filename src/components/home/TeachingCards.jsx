import React from "react";
import imgExpertise from "../../assets/images/gallery/25.jpeg";
import imgTeaching from "../../assets/images/gallery/48.jpeg";
import imgPhilosophy from "../../assets/images/gallery/6.jpeg";
import { cx } from "./tokens";
import { Wrap } from "./ui";

const CARDS = [
  {
    img: imgExpertise,
    alt: "Practising with a wooden staff in a forest",
    pos: "50% 34%",
    title: "Expertise",
    text: "Self-defense, fighting techniques, and diverse strength training programs",
    bg: "bg-blue-600",
    body: "text-blue-50",
  },
  {
    img: imgTeaching,
    alt: "Students in fighting stance at the dojo",
    pos: "50% 40%",
    title: "Teaching Style",
    text: "Managing multiple class levels simultaneously with hands-on approach",
    bg: "bg-blue-800",
    body: "text-blue-100",
  },
  {
    img: imgPhilosophy,
    alt: "Seated meditation on the beach",
    pos: "52% 30%",
    title: "Philosophy",
    text: "Promoting martial arts principles, fitness development, and safe practice",
    bg: "bg-gray-900",
    body: "text-blue-100",
  },
];

const TeachingCards = () => (
  <section aria-label="How he teaches" className="pb-[clamp(4rem,9vw,8rem)]">
    <Wrap>
      <ul className="grid gap-6 min-[900px]:grid-cols-3">
        {CARDS.map((c) => (
          <li
            key={c.title}
            className={cx(
              "flex flex-col overflow-hidden rounded-3xl text-white",
              c.bg,
              // between 600 and 900 the photo sits beside the words
              "min-[600px]:max-[900px]:flex-row min-[600px]:max-[900px]:items-center"
            )}
          >
            <div
              className={cx(
                "overflow-hidden aspect-[4/3]",
                "[clip-path:polygon(0_0,100%_0,100%_calc(100%-1.75rem),0_100%)]",
                "min-[600px]:max-[900px]:flex-[0_0_46%]",
                "min-[600px]:max-[900px]:[clip-path:polygon(0_0,100%_0,calc(100%-2rem)_100%,0_100%)]"
              )}
            >
              <img
                src={c.img}
                alt={c.alt}
                loading="lazy"
                style={{ objectPosition: c.pos }}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-6 pt-5 pb-8">
              <h3 className="text-[clamp(1.625rem,2.4vw,2.25rem)] leading-[1.1] font-bold tracking-[-0.02em]">
                {c.title}
              </h3>
              <p className={`mt-2.5 text-[1.0625rem] leading-[1.5] ${c.body}`}>{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Wrap>
  </section>
);

export default TeachingCards;
