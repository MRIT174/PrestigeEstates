"use client";

import { useEffect, useState, useRef } from "react";

const stats = [
  { value: 15000, label: "Properties Listed", suffix: "+" },
  { value: 8500, label: "Happy Clients", suffix: "+" },
  { value: 120, label: "Cities Covered", suffix: "" },
  { value: 350, label: "Expert Agents", suffix: "+" },
];

const AnimatedNumber = ({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const increment = value / (duration / 16);

          const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div
      ref={ref}
      className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary"
    >
      {count.toLocaleString()}
      {suffix}
    </div>
  );
};

const Statistics = () => {
  return (
    <section className="py-20 px-4 md:px-10 bg-base-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center bg-base-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition duration-300"
            >
              <AnimatedNumber
                value={stat.value}
                suffix={stat.suffix}
              />
              <p className="mt-3 text-gray-500 font-medium text-sm md:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
