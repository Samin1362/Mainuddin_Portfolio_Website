import React from "react";
import mark from "../../assets/mark.png";
import { WRAP } from "./tokens";

export const Wrap = ({ className = "", children, ...rest }) => (
  <div className={`${WRAP} ${className}`} {...rest}>
    {children}
  </div>
);

/* The Kyokushin mark, drawn as a mask so it takes the current text colour. */
export const Kanji = ({ className = "" }) => (
  <span
    aria-hidden="true"
    className={`block aspect-[483/1024] bg-current ${className}`}
    style={{
      WebkitMask: `url(${mark}) center/contain no-repeat`,
      mask: `url(${mark}) center/contain no-repeat`,
    }}
  />
);
