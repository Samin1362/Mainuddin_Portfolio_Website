import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import banner1 from "../../assets/images/banner/banner-1.jpeg";
import banner3 from "../../assets/images/banner/banner-3.jpeg";
import { BTN, FOCUS_ON_BLUE, WRAP, cx } from "./tokens";
import { Kanji } from "./ui";

const SLIDES = [
  {
    img: banner1,
    w: 1040,
    h: 694,
    alt: "Mainuddin Kabir and three fellow karateka in white gis",
    pill: "1st Dan Black Belt",
    title: "Kyokushin Karate Excellence",
    sub: "Strength • Discipline • Mastery",
    desc: "Empowering students through the ultimate martial art of self-discipline and power",
  },
  {
    img: banner3,
    w: 1280,
    h: 853,
    alt: "Mainuddin Kabir kneeling behind a row of lit candles",
    pill: "6+ Years Experience",
    title: "Journey to Black Belt",
    sub: "Dedication • Honor • Excellence",
    desc: "Transform your life through the path of Kyokushin Karate and achieve greatness",
  },
];

const ICON = {
  pause: "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z",
  play: "M7 4.5v15l12-7.5z",
};

const Hero = () => {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const touch = useRef(null);

  const go = useCallback((n) => setCur((n + SLIDES.length) % SLIDES.length), []);

  // A plain fade every 7 seconds. Nothing here reacts to scrolling.
  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => setCur((c) => (c + 1) % SLIDES.length), 7000);
    return () => clearInterval(timer);
  }, [paused, cur]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => mq.matches && setPaused(true);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const onPointerDown = (e) => {
    touch.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (touch.current === null) return;
    const d = e.clientX - touch.current;
    touch.current = null;
    if (Math.abs(d) > 40) go(cur + (d < 0 ? 1 : -1));
  };

  const icoBtn = `w-11 h-11 grid place-items-center rounded-full transition-colors duration-200 hover:bg-blue-800 ${FOCUS_ON_BLUE}`;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Introduction"
      className="relative bg-blue-900 text-white overflow-hidden"
    >
      <div
        className={cx(
          WRAP,
          "relative grid gap-6 pt-5 pb-8",
          "min-[900px]:grid-cols-[5fr_7fr] min-[900px]:gap-[clamp(2rem,4vw,4rem)]",
          "min-[900px]:items-center min-[900px]:py-10",
          "min-[900px]:min-h-[min(44rem,calc(100svh-4rem))] min-[1100px]:min-h-[min(44rem,calc(100svh-5rem))]"
        )}
      >
        <Kanji className="absolute h-[120%] -top-[10%] -right-8 text-blue-800 opacity-65 pointer-events-none min-[900px]:right-auto min-[900px]:left-[24%]" />

        {/* Photos show whole: each keeps its own proportions, nothing is cropped. */}
        <div
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (touch.current = null)}
          onDragStart={(e) => e.preventDefault()}
          className={cx(
            "relative grid place-items-center w-full touch-pan-y",
            "aspect-[5/4] max-h-[52vh]",
            "min-[900px]:order-2 min-[900px]:aspect-auto min-[900px]:max-h-none",
            "min-[900px]:h-[min(39rem,calc(100svh-4rem-5rem))] min-[900px]:min-h-[26rem]",
            "min-[1100px]:h-[min(39rem,calc(100svh-5rem-5rem))]"
          )}
        >
          {SLIDES.map((s, i) => (
            <img
              key={s.img}
              src={s.img}
              width={s.w}
              height={s.h}
              alt={s.alt}
              loading={i === 0 ? "eager" : "lazy"}
              className={cx(
                "absolute inset-0 m-auto w-auto h-auto max-w-full max-h-full rounded-2xl min-[900px]:rounded-3xl",
                i === cur
                  ? "opacity-100 visible transition-opacity duration-[600ms]"
                  : "opacity-0 invisible"
              )}
              style={
                i === cur ? undefined : { transition: "opacity .6s, visibility 0s .6s" }
              }
            />
          ))}
        </div>

        <div className="relative">
          <div className="grid">
            {SLIDES.map((s, i) => {
              const Title = i === 0 ? "h1" : "p";
              return (
                <div
                  key={s.title}
                  aria-hidden={i !== cur}
                  className={cx(
                    "[grid-area:1/1] flex flex-col items-start gap-4",
                    "min-[900px]:gap-5 min-[900px]:justify-end",
                    i === cur
                      ? "opacity-100 visible transition-opacity duration-[600ms]"
                      : "opacity-0 invisible"
                  )}
                >
                  <span className="inline-flex items-center bg-yellow-400 text-blue-900 font-bold text-sm leading-[1.25] px-[1.125rem] py-2 rounded-full">
                    {s.pill}
                  </span>
                  <Title className="text-[clamp(2.25rem,10.2vw,3.5rem)] min-[900px]:text-[clamp(2.75rem,min(4.6vw,9.5vh),4.5rem)] leading-[1.02] font-bold tracking-[-0.03em] text-balance">
                    {s.title}
                  </Title>
                  <p className="text-yellow-400 font-semibold text-[clamp(1rem,4.4vw,1.25rem)] min-[900px]:text-[clamp(1.125rem,1.6vw,1.5rem)] leading-[1.3]">
                    {s.sub}
                  </p>
                  <p className="text-blue-100 max-w-[34rem] min-[900px]:max-w-[27rem] text-[1.0625rem] min-[900px]:text-lg">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3 mt-7">
            <Link to="/contact" className={`${BTN.yellow} flex-[1_1_9.5rem] min-[900px]:flex-none`}>
              Get in Touch
            </Link>
            <Link to="/gallery" className={`${BTN.line} flex-[1_1_9.5rem] min-[900px]:flex-none`}>
              View Gallery
            </Link>
          </div>

          <div className="flex items-center gap-1 mt-5 -ml-2.5">
            <button type="button" aria-label="Previous slide" onClick={() => go(cur - 1)} className={icoBtn}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>

            {SLIDES.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Slide ${i + 1}`}
                aria-current={i === cur ? true : undefined}
                onClick={() => go(i)}
                className={`w-11 h-11 px-1 grid place-items-center ${FOCUS_ON_BLUE}`}
              >
                <i className={cx("block w-full h-1 rounded", i === cur ? "bg-yellow-400" : "bg-blue-400")} />
              </button>
            ))}

            <button type="button" aria-label="Next slide" onClick={() => go(cur + 1)} className={icoBtn}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              type="button"
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              onClick={() => setPaused((p) => !p)}
              className={icoBtn}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d={paused ? ICON.play : ICON.pause} />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
