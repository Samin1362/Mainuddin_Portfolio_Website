/* Shared design tokens from home-page-redesign.md, as Tailwind class strings.
   Breakpoints are the four the brief names: 600, 700, 900 and 1100px. */

export const GUTTER = "px-[clamp(1rem,4vw,2.5rem)]";
export const WRAP = `w-full max-w-[calc(80rem+2*clamp(1rem,4vw,2.5rem))] mx-auto ${GUTTER}`;
export const SECTION = "py-[clamp(4rem,9vw,8rem)]";

export const H2 =
  "text-[clamp(2rem,4.6vw,3.75rem)] leading-[1.05] font-bold tracking-[-0.025em] text-balance text-gray-800";

export const FOCUS =
  "focus-visible:outline-[3px] focus-visible:outline-blue-600 focus-visible:outline-offset-[3px] focus-visible:rounded-[4px]";
export const FOCUS_ON_BLUE =
  "focus-visible:outline-[3px] focus-visible:outline-yellow-400 focus-visible:outline-offset-[3px] focus-visible:rounded-[4px]";

const BTN_BASE =
  "relative inline-flex items-center justify-center gap-2.5 min-h-[3.25rem] px-7 py-3 rounded-full font-bold leading-[1.2] whitespace-nowrap transition-colors duration-200";

export const BTN = {
  yellow: `${BTN_BASE} bg-yellow-400 text-blue-900 hover:bg-white ${FOCUS_ON_BLUE}`,
  line: `${BTN_BASE} border-2 border-white text-white hover:bg-white hover:text-blue-900 ${FOCUS_ON_BLUE}`,
  blue: `${BTN_BASE} bg-blue-600 text-white hover:bg-blue-800 ${FOCUS_ON_BLUE}`,
};

export const PILL =
  "inline-flex items-center bg-yellow-400 text-blue-900 font-bold text-sm leading-[1.25] px-[1.125rem] py-2 rounded-full";

export const cx = (...parts) => parts.filter(Boolean).join(" ");
