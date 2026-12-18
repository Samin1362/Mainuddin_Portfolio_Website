import React from "react";
import { Link } from "react-router";
import g26 from "../../assets/images/gallery/26.jpeg";
import g35 from "../../assets/images/gallery/35.jpeg";
import g20 from "../../assets/images/gallery/20.jpeg";
import g31 from "../../assets/images/gallery/31.jpeg";
import g33 from "../../assets/images/gallery/33.jpeg";
import g53 from "../../assets/images/gallery/53.jpeg";
import g27 from "../../assets/images/gallery/27.jpeg";
import g30 from "../../assets/images/gallery/30.jpeg";
import { BTN, H2, SECTION } from "./tokens";
import { Wrap } from "./ui";

/* Every photo keeps its own proportions; `r` is its width / height. */
const SHOTS = [
  { img: g26, r: 1.502, alt: "Three black belts in a forest" },
  { img: g35, r: 0.563, alt: "Meditating on the beach", pos: "50% 60%" },
  { img: g20, r: 2.151, alt: "A large training camp group on the beach" },
  { img: g31, r: 0.666, alt: "Mainuddin Kabir with a katana", pos: "50% 20%" },
  { img: g33, r: 1.333, alt: "Karateka lined up under a blue sky" },
  { img: g53, r: 0.75, alt: "Training under a waterfall" },
  { img: g27, r: 1.502, alt: "Kneeling with a staff in the forest" },
  { img: g30, r: 1.333, alt: "Black belt giving ceremony" },
];

const HomeGallery = () => (
  <section className={`bg-blue-900 text-white ${SECTION}`}>
    <Wrap className="grid gap-8">
      <div className="flex flex-wrap justify-between items-center gap-5">
        <h2 className={`${H2} text-white`}>Moments of Excellence</h2>
        <Link to="/gallery" className={BTN.line}>
          View Full Gallery
        </Link>
      </div>

      <ul className="flex flex-wrap gap-3 min-[700px]:gap-4 [--h:8.5rem] min-[700px]:[--h:13rem] min-[900px]:[--h:min(15rem,16.5vw)]">
        {SHOTS.map((s) => (
          <li
            key={s.img}
            style={{ "--r": s.r }}
            className="flex-[var(--r)_1_calc(var(--r)*var(--h))] aspect-[var(--r)] overflow-hidden rounded-xl min-[700px]:rounded-2xl"
          >
            <img
              src={s.img}
              alt={s.alt}
              loading="lazy"
              style={s.pos ? { objectPosition: s.pos } : undefined}
              className="w-full h-full object-cover"
            />
          </li>
        ))}
      </ul>
    </Wrap>
  </section>
);

export default HomeGallery;
