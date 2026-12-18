import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { BTN, FOCUS, GUTTER, WRAP, cx } from "./home/tokens";
import { Kanji } from "./home/ui";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/experience", label: "Experience" },
  { to: "/skills", label: "Skills" },
  { to: "/certifications", label: "Certifications" },
  { to: "/education", label: "Education" },
  { to: "/accomplishments", label: "Accomplishments" },
  { to: "/gallery", label: "Gallery" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Escape closes it; so does growing past the desktop breakpoint.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width:1100px)");
    const onChange = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  // Lock the page behind the full-screen menu.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const deskLink = ({ isActive }) =>
    cx(
      "relative py-2 text-[0.9375rem] font-medium transition-colors duration-200",
      "after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-blue-600",
      "after:transition-transform after:duration-[350ms] after:ease-[cubic-bezier(.65,0,.2,1)]",
      "hover:text-blue-600 hover:after:scale-x-100 hover:after:origin-left",
      FOCUS,
      isActive
        ? "text-blue-600 after:scale-x-100 after:origin-left"
        : "text-gray-700 after:scale-x-0 after:origin-right"
    );

  const menuLink = ({ isActive }) =>
    cx(
      "block py-2.5 text-2xl leading-[1.3] font-bold border-b border-blue-800",
      "focus-visible:outline-[3px] focus-visible:outline-yellow-400 focus-visible:outline-offset-[3px]",
      isActive ? "text-yellow-400" : "text-white"
    );

  return (
    <div className="relative h-16 bg-white border-b border-gray-200 min-[1100px]:h-20">
      <div className={`${WRAP} h-full flex items-center justify-between gap-4`}>
        <Link
          to="/"
          aria-label="Mainuddin Kabir, home"
          className={`flex items-center gap-3 text-lg min-[1100px]:text-xl font-bold leading-[1.1] text-gray-800 whitespace-nowrap ${FOCUS}`}
        >
          <Kanji className="h-10 min-[1100px]:h-[3.25rem] text-blue-600" />
          <span>
            Mainuddin
            <br />
            Kabir
          </span>
        </Link>

        <nav aria-label="Main" className="hidden min-[1100px]:block">
          <ul className="flex gap-[clamp(1rem,2vw,1.875rem)]">
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end} className={deskLink}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          to="/contact"
          className={`${BTN.blue} max-[1100px]:hidden min-h-11 px-6 py-2 text-[0.9375rem]`}
        >
          Contact
        </Link>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className={`w-11 h-11 -mr-2 grid place-items-center text-gray-800 min-[1100px]:hidden ${FOCUS}`}
        >
          <span
            className={cx(
              "block w-6 h-0.5 bg-current transition-transform duration-300",
              "before:content-[''] before:block before:w-6 before:h-0.5 before:bg-current before:transition-transform before:duration-300",
              open ? "rotate-45 before:-rotate-90" : "-translate-y-1 before:translate-y-2"
            )}
          />
        </button>
      </div>

      <div
        id="menu"
        className={cx(
          "absolute inset-x-0 top-full h-[calc(100svh-4rem)] overflow-auto",
          "bg-blue-900 text-white pt-6 pb-8",
          GUTTER,
          "flex flex-col justify-between gap-8 min-[1100px]:hidden",
          open
            ? "visible [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]"
            : "invisible [clip-path:polygon(0_0,100%_0,100%_0,0_0)]"
        )}
        style={{
          transition: open
            ? "clip-path .5s cubic-bezier(.65,0,.2,1), visibility 0s"
            : "clip-path .5s cubic-bezier(.65,0,.2,1), visibility 0s .5s",
        }}
      >
        <ul>
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} className={menuLink}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link to="/contact" className={BTN.yellow}>
          Get in Touch
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
