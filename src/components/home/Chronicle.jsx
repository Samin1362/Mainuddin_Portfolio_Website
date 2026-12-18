import React from "react";
import lead from "../../assets/images/gallery/55.jpeg";
import side1 from "../../assets/images/gallery/28.jpeg";
import side2 from "../../assets/images/gallery/21.jpeg";
import { SECTION } from "./tokens";
import { Kanji, Wrap } from "./ui";

const SERIF = "font-[Georgia,serif]";

const SIDE = [
  {
    img: side1,
    alt: "Two black belts at the belt giving ceremony",
    pos: "50% 10%",
    title: "Fifth at the All Asia Championship",
    text: "The only Bangladeshi to place at the 13th All Asia Full Contact Karate Championship in Dhaka.",
    date: "2026-11-21",
    label: "Nov 21, 2026",
  },
  {
    img: side2,
    alt: "Presenting a certificate",
    pos: "50% 30%",
    title: "Leading Next Generation",
    text: "Inspiring and training future Kyokushin champions.",
    date: "2025-08-20",
    label: "Aug 20, 2025",
  },
];

const Chronicle = () => (
  <section className={SECTION}>
    <Wrap>
      <div
        className={`${SERIF} bg-gray-900 text-white border-b-4 border-blue-600 px-4 pt-7 pb-6 flex items-center justify-center gap-[clamp(.75rem,2vw,1.75rem)]`}
      >
        <Kanji className="h-[clamp(3.5rem,8vw,6.5rem)] text-white" />
        <h2 className="text-[clamp(1.75rem,6.4vw,5rem)] leading-none font-bold">
          The Karate Chronicle
        </h2>
      </div>

      <p className={`${SERIF} italic text-center text-gray-600 py-3 border-b border-gray-300 text-[0.9375rem]`}>
        Excellence in Martial Arts • Est. 2025
      </p>

      <div className="grid gap-8 mt-8 min-[900px]:grid-cols-[7fr_5fr] min-[900px]:gap-0 min-[900px]:mt-10">
        <article className="min-[900px]:pr-10">
          <div className="overflow-hidden aspect-[16/10]">
            <img
              src={lead}
              alt="Karateka with trophies and certificates at a full-contact tournament"
              loading="lazy"
              style={{ objectPosition: "50% 42%" }}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className={`${SERIF} mt-5 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.15] font-bold text-gray-900`}>
            Selected for the World Karate Championship in Japan
          </h3>
          <p className="mt-2 text-gray-600">
            Qualified to represent Bangladesh at the 14th World Karate
            Championship, to be held in Japan in October 2027.
          </p>
          <time dateTime="2026-11-28" className="block mt-2 text-sm font-semibold text-blue-600">
            Nov 28, 2026
          </time>
        </article>

        <div className="grid gap-8 min-[900px]:pl-10 min-[900px]:border-l min-[900px]:border-gray-300 min-[900px]:content-between">
          {SIDE.map((s, i) => (
            <article
              key={s.title}
              className={`grid gap-4 border-t border-gray-300 pt-8 min-[600px]:grid-cols-[2fr_3fr] min-[600px]:items-start min-[900px]:grid-cols-1 ${
                i === 0 ? "min-[900px]:border-t-0 min-[900px]:pt-0" : ""
              }`}
            >
              <div className="overflow-hidden aspect-[16/8] min-[600px]:aspect-[4/3] min-[900px]:aspect-[16/7]">
                <img
                  src={s.img}
                  alt={s.alt}
                  loading="lazy"
                  style={{ objectPosition: s.pos }}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className={`${SERIF} text-2xl leading-[1.15] font-bold text-gray-900`}>{s.title}</h3>
                <p className="mt-2 text-gray-600">{s.text}</p>
                <time dateTime={s.date} className="block mt-2 text-sm font-semibold text-blue-600">
                  {s.label}
                </time>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Wrap>
  </section>
);

export default Chronicle;
