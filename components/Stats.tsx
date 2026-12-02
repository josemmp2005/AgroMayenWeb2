import React, { useState, useEffect } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface StatProps {
  value: number;
  suffix: string;
  label: string;
}

const StatItem: React.FC<StatProps> = ({ value, suffix, label }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;
    if (reduce) {
      setCount(value);
      return;
    }
    const duration = 1500;
    let startTime: number | null = null;
    let frame = 0;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      // easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * value));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value, reduce]);

  return (
    <div ref={ref} className="py-8 lg:py-10 px-5 lg:px-6 [&:nth-child(odd)]:pl-0 lg:[&:nth-child(odd)]:pl-6 lg:first:!pl-0 border-line [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 [&:nth-child(2n)]:border-l lg:border-l lg:first:border-l-0">
      <div className="font-display font-bold text-4xl lg:text-5xl text-ink tabular leading-none">
        {count}{suffix}
      </div>
      <div className="mt-3 text-[15px] text-warm-gray leading-snug">
        {label}
      </div>
    </div>
  );
};

const Stats: React.FC = () => {
  const stats = [
    { value: 15, suffix: '+', label: 'Años de experiencia' },
    { value: 500, suffix: '+', label: 'Clientes en la región' },
    { value: 1200, suffix: '+', label: 'Tratamientos realizados' },
    { value: 100, suffix: '%', label: 'Eficacia y Compromiso' }
  ];

  return (
    <section className="bg-white border-b border-line" aria-label="AgroMayen en cifras">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatItem key={i} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
