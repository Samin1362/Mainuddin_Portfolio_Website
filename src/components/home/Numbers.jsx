import React from "react";
import { cx } from "./tokens";
import { Wrap } from "./ui";

const STATS = [
  { label: "Major Awards", value: "8" },
  { label: "Years Training", value: "6+" },
  { label: "Years Teaching", value: "4+" },
  { label: "Students Trained", value: "100+" },
];

const Numbers = () => (
  <section aria-label="In numbers" className="bg-blue-700 text-white">
    <Wrap>
      <dl className="grid grid-cols-2 min-[700px]:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={cx(
              "py-6 min-[700px]:py-8 flex flex-col-reverse justify-end",
              // two columns: a rule down the middle and between the rows
              i % 2 === 1 && "pl-5 border-l border-blue-600",
              i >= 2 && "border-t border-blue-600 min-[700px]:border-t-0",
              // four columns: a rule before every item but the first
              i >= 1 &&
                "min-[700px]:pl-[clamp(1.25rem,3vw,2.5rem)] min-[700px]:border-l min-[700px]:border-blue-600"
            )}
          >
            <dt className="mt-1.5 text-[0.9375rem] font-semibold text-blue-100">{s.label}</dt>
            <dd className="text-[clamp(2.25rem,5vw,3.5rem)] leading-none font-bold tracking-[-0.02em] text-yellow-400 tabular-nums">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </Wrap>
  </section>
);

export default Numbers;
