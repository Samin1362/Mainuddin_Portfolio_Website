import React from "react";
import belt from "../../assets/images/gallery/23.jpeg";
import imgAsia from "../../assets/images/gallery/38.jpeg";
import imgLion from "../../assets/images/gallery/36.jpeg";
import imgBangladesh from "../../assets/images/gallery/46.jpeg";
import imgKata from "../../assets/images/gallery/24.jpeg";
import { H2, SECTION, cx } from "./tokens";
import { Wrap } from "./ui";

const AWARDS = [
  {
    img: imgAsia,
    alt: "Holding a tournament trophy and certificate",
    pos: "30% 22%",
    title: "5th Place",
    text: "13th All Asia Full Contact Karate Championship",
    year: "2026",
  },
  {
    img: imgLion,
    alt: "Three karateka with trophies on the mat",
    pos: "50% 32%",
    title: "1st Runner Up",
    text: "10th Young Lion Karate Tournament",
    year: "2025",
  },
  {
    img: imgBangladesh,
    alt: "Receiving a certificate at the dojo",
    pos: "50% 42%",
    title: "3rd Runner Up",
    text: "12th All Bangladesh Karate Tournament",
    year: "2024",
  },
  {
    img: imgKata,
    alt: "Practising form in a forest",
    pos: "60% 45%",
    title: "Best in Kata Award",
    text: "Outstanding performance in traditional forms",
    year: "2024",
  },
];

const AboutMe = () => (
  <section className={`bg-gray-50 ${SECTION}`}>
    <Wrap>
      <div className="max-w-[44rem]">
        <h2 className={H2}>
          About <em className="not-italic text-blue-600">Me</em>
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          A journey of dedication, discipline, and excellence in Kyokushin Karate
        </p>
      </div>

      <div className="mt-8 grid gap-4 min-[900px]:mt-12 min-[900px]:grid-cols-[5fr_6fr] min-[900px]:gap-[clamp(2.5rem,5vw,5rem)]">
        <figure className="flex flex-col overflow-hidden rounded-3xl bg-blue-700 text-white">
          <img
            src={belt}
            alt="Mainuddin Kabir wearing his black belt"
            loading="lazy"
            className="w-full aspect-square object-cover object-[50%_25%] min-[900px]:aspect-auto min-[900px]:flex-1 min-[900px]:min-h-[24rem]"
          />
          <figcaption className="p-6">
            <h3 className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.1] font-bold tracking-[-0.02em]">
              Kyokushin Karate Black Belt
            </h3>
            <p className="mt-2 text-blue-100">
              Achieved the prestigious Black Belt rank in Kyokushin Karate
            </p>
          </figcaption>
        </figure>

        <ol className="min-[900px]:grid min-[900px]:content-between">
          {AWARDS.map((a, i) => (
            <li
              key={a.title + a.year}
              className={cx(
                "grid grid-cols-[5.5rem_1fr_auto] gap-4 items-center py-5 border-b border-gray-300",
                "min-[900px]:grid-cols-[8.5rem_1fr_auto] min-[900px]:gap-6",
                i === 0 && "min-[900px]:pt-0",
                i === AWARDS.length - 1 && "min-[900px]:border-b-0 min-[900px]:pb-0"
              )}
            >
              <img
                src={a.img}
                alt={a.alt}
                loading="lazy"
                style={{ objectPosition: a.pos }}
                className="w-full aspect-square object-cover rounded-xl"
              />
              <div>
                <h3 className="text-[clamp(1.1875rem,2.2vw,1.75rem)] leading-[1.15] font-bold tracking-[-0.015em] text-gray-800">
                  {a.title}
                </h3>
                <p className="mt-1 text-gray-600 leading-[1.45]">{a.text}</p>
              </div>
              <time className="self-start font-bold text-blue-600 tabular-nums min-[900px]:self-center min-[900px]:text-lg">
                {a.year}
              </time>
            </li>
          ))}
        </ol>
      </div>
    </Wrap>
  </section>
);

export default AboutMe;
