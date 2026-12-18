import React from "react";
import { Link } from "react-router";
import { BTN } from "./tokens";
import { Kanji, Wrap } from "./ui";

const ClosingCta = () => (
  <section className="relative bg-blue-700 text-white overflow-hidden">
    <Kanji className="absolute right-[clamp(-3rem,4vw,5rem)] top-1/2 h-[125%] -translate-y-1/2 text-blue-800 min-[900px]:h-[84%] min-[900px]:text-yellow-400" />

    <Wrap className="relative grid items-center gap-8 py-[clamp(4.5rem,11vw,9rem)]">
      <div>
        <h2 className="text-[clamp(2.25rem,7vw,5.5rem)] leading-none font-bold tracking-[-0.025em] text-wrap text-white min-[600px]:max-w-[11ch]">
          Begin Your Martial Arts Journey
        </h2>
        <p className="mt-5 text-blue-100 text-[clamp(1.0625rem,1.5vw,1.25rem)] max-w-[32rem]">
          Join us in the pursuit of strength, discipline, and personal growth
          through the art of Kyokushin Karate
        </p>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link to="/contact" className={`${BTN.yellow} flex-[1_1_9.5rem] min-[900px]:flex-none`}>
            Get in Touch
          </Link>
          <Link to="/gallery" className={`${BTN.line} flex-[1_1_9.5rem] min-[900px]:flex-none`}>
            View Gallery
          </Link>
        </div>
      </div>
    </Wrap>
  </section>
);

export default ClosingCta;
