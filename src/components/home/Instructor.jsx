import React from "react";
import portrait from "../../assets/images/gallery/2.jpeg";
import { H2, PILL, SECTION } from "./tokens";
import { Wrap } from "./ui";

const Instructor = () => (
  <section className={`${SECTION} overflow-hidden`}>
    <Wrap className="grid gap-10 min-[900px]:grid-cols-[5fr_7fr] min-[900px]:gap-[clamp(3rem,6vw,6rem)] min-[900px]:items-center">
      <div className="relative w-full max-w-[26rem] min-[900px]:max-w-none [clip-path:polygon(0_0,100%_0,100%_calc(100%-3rem),0_100%)]">
        <img
          src={portrait}
          alt="Portrait of Mainuddin Kabir in a white gi with the Kyokushin mark"
          loading="lazy"
          className="w-full aspect-[1/1.05] object-cover object-[50%_20%]"
        />
      </div>

      <div>
        <span className={PILL}>4+ Years Teaching Experience</span>
        <h2 className={`${H2} mt-5 mb-6`}>Kyokushin Karate Instructor</h2>
        <p className="text-[clamp(1.25rem,2.5vw,2rem)] leading-[1.4] font-semibold tracking-[-0.01em] text-gray-800">
          Recognized for successfully managing and teaching multiple class
          levels simultaneously. A hands-on, caring instructor committed to
          ensuring the safe practice of martial arts while helping students of
          all ages achieve their personal fitness goals.
        </p>
      </div>
    </Wrap>
  </section>
);

export default Instructor;
