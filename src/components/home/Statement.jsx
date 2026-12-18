import React from "react";
import { Wrap } from "./ui";

/* The marquee sentence, now still. */
const Statement = () => (
  <section className="bg-yellow-400 text-blue-900 py-4">
    <Wrap>
      <p className="text-center text-balance font-bold text-[clamp(1rem,1.45vw,1.25rem)] leading-[1.4]">
        Dedicated Kyokushin Karate instructor committed to building strength,
        discipline, and spirit through traditional full-contact training.
      </p>
    </Wrap>
  </section>
);

export default Statement;
