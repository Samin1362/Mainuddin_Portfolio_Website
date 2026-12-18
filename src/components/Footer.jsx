import React from "react";
import { Link } from "react-router";
import { FOCUS } from "./home/tokens";
import { Wrap } from "./home/ui";

const COLS = [
  {
    title: "Quick Links",
    links: [
      { to: "/experience", label: "Experience" },
      { to: "/skills", label: "Skills" },
      { to: "/certifications", label: "Certifications" },
      { to: "/education", label: "Education" },
    ],
  },
  {
    title: "Explore",
    links: [
      { to: "/accomplishments", label: "Accomplishments" },
      { to: "/gallery", label: "Gallery" },
      { to: "/contact", label: "Contact" },
    ],
  },
];

const linkCls = `inline-block py-1.5 text-gray-600 hover:text-blue-600 ${FOCUS}`;

const Footer = () => (
  <div className="bg-white">
    <Wrap className="grid gap-8 py-12 min-[900px]:grid-cols-[5fr_7fr] min-[900px]:py-16">
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Mainuddin Kabir</h3>
        <p className="text-gray-600 max-w-[26rem]">
          Dedicated Kyokushin Karate instructor committed to building strength,
          discipline, and spirit.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-8 min-[640px]:grid-cols-3">
        {COLS.map((c) => (
          <div key={c.title}>
            <h3 className="text-base font-bold text-gray-800 mb-2">{c.title}</h3>
            <ul>
              {c.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="text-base font-bold text-gray-800 mb-2">Connect</h3>
          <ul>
            <li>
              <a href="tel:+8801897033959" className={linkCls}>
                Phone
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/8801897033959"
                target="_blank"
                rel="noopener noreferrer"
                className={linkCls}
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Wrap>

    <div className="border-t border-gray-200 py-5 text-sm text-gray-600">
      <Wrap>© {new Date().getFullYear()} Mainuddin Kabir. All rights reserved.</Wrap>
    </div>
  </div>
);

export default Footer;
