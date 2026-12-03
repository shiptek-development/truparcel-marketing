import { useEffect, useRef } from 'react';

const clients = [
  'Red Bull',
  'Land Rover',
  'Target',
  'Westin',
  'McDonald\'s',
  'Porsche',
  'Fiji Water',
  'Indian Motorcycle',
  'Petco',
  'Lulus',
  'Gatorade',
  'Welldyne',
  'Dunkin\' Donuts',
  'Shimano',
  'Monkey Sports',
  'Windsor',
  'Yakima',
  'Home Depot',
  'Chuck E. Cheese',
  'Google',
  'Carnival',
  'Princess Cruises',
  'Cunard',
  'Kate Spade',
  'AT&T',
  'Marriott Bonvoy',
];

// Shuffle once at module load, then triplicate for seamless loop
const shuffled = [...clients].sort(() => Math.random() - 0.5);
const ticker = [...shuffled, ...shuffled, ...shuffled];

export default function ClientsTickerSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animationId: number;
    let pos = 0;
    const speed = 0.6;

    const step = () => {
      if (!pausedRef.current) {
        pos -= speed;
        const third = track.scrollWidth / 3;
        if (Math.abs(pos) >= third) {
          pos = 0;
        }
        track.style.transform = `translateX(${pos}px)`;
      }
      animationId = requestAnimationFrame(step);
    };

    animationId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <section className="bg-white border-y border-gray-100 py-6 overflow-hidden">
      {/* Framing label */}
      <p className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-gray-300 mb-4 select-none">
        In good company
      </p>

      <div
        className="relative overflow-hidden"
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { pausedRef.current = false; }}
      >
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-white to-transparent" />

        <div ref={trackRef} className="flex items-center gap-0 whitespace-nowrap will-change-transform">
          {ticker.map((name, i) => (
            <div key={i} className="flex items-center">
              <span className="px-10 text-sm font-semibold tracking-widest uppercase text-gray-400 hover:text-gray-700 transition-colors duration-200 cursor-default">
                {name}
              </span>
              <span className="text-gray-200 text-lg select-none">•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
