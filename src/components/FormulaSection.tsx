import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VideoFrame } from './VideoFrame';
import { SplitTextReveal } from './SplitTextReveal';

gsap.registerPlugin(ScrollTrigger);

/**
 * Interactive Ingredients section.
 * Keep ingredient names and claims as clearly marked placeholders until verified INCI data is provided.
 */
const INGREDIENTS = [
  {
    number: '01',
    name: 'Ingredient Placeholder 01',
    status: 'VERIFIED INCI PENDING',
    description:
      'Water-phase hydration component placeholder—designed for featherlight slip and clean absorption.',
    type: 'image' as const,
    src: '/images/detail-liquid-macro.jpg',
  },
  {
    number: '02',
    name: 'Ingredient Placeholder 02',
    status: 'VERIFIED INCI PENDING',
    description:
      'Botanical extract placeholder—selected to support calm skin comfort and everyday radiance.',
    type: 'video' as const,
    timestamp: 2.2,
    cropFocus: 'caustics' as const,
  },
  {
    number: '03',
    name: 'Ingredient Placeholder 03',
    status: 'VERIFIED INCI PENDING',
    description:
      'Conditioning finish placeholder—leaves a breathable, non-tacky veil beneath daily care.',
    type: 'image' as const,
    src: '/images/detail-cap-macro.jpg',
  },
];

export function FormulaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-ing-word]',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.08,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const current = INGREDIENTS[selectedIdx];

  return (
    <section
      id="formula"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5F2EC] py-20 sm:py-28 md:py-36 text-[#151B24]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        <div className="mb-12 md:mb-16 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end border-b border-[#C7CCD2]/60 pb-8">
          <div className="md:col-span-7">
            <span className="block text-[10px] font-medium tracking-[0.34em] text-[#416C9E] uppercase">
              04 — INGREDIENTS
            </span>
            <SplitTextReveal
              text="Considered Elements."
              as="h2"
              dataAttr="data-ing-word"
              className="mt-3 font-serif-editorial text-[clamp(2.3rem,4.8vw,4.2rem)] leading-[0.98] font-light tracking-[-0.02em]"
            />
          </div>
          <p className="md:col-span-5 text-sm leading-[1.85] font-light text-[#151B24]/70">
            Select an element below. Ingredient titles remain editable
            placeholders until verified formulation details are supplied.
          </p>
        </div>

        {/* Clean Interactive Ingredient Showcase */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Interactive List */}
          <div className="lg:col-span-6 space-y-4">
            {INGREDIENTS.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.number}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left border transition-all duration-300 p-6 md:p-7 ${
                    active
                      ? 'border-[#416C9E] bg-[#FAFAF8] shadow-[0_16px_40px_-24px_rgba(21,27,36,0.14)]'
                      : 'border-[#C7CCD2]/60 bg-transparent hover:bg-[#FAFAF8]/60'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif-editorial text-3xl md:text-4xl font-light text-[#416C9E]">
                        {item.number}
                      </span>
                      <div>
                        <span className="block text-[9px] font-medium tracking-[0.28em] text-[#151B24]/55 uppercase">
                          {item.status}
                        </span>
                        <h3 className="mt-1 font-serif-editorial text-2xl md:text-3xl font-light text-[#151B24]">
                          {item.name}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 pl-11 text-sm leading-[1.75] font-light text-[#151B24]/75">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Individual Ingredient Visual */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-[#C7CCD2]/60 bg-[#FAFAF8]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {INGREDIENTS.map((item, idx) => (
                  <div
                    key={item.number}
                    className={`absolute inset-0 transition-opacity duration-600 ${
                      idx === selectedIdx
                        ? 'opacity-100'
                        : 'pointer-events-none opacity-0'
                    }`}
                  >
                    {item.type === 'video' ? (
                      <VideoFrame
                        timestamp={item.timestamp ?? 2.2}
                        cropFocus={item.cropFocus ?? 'caustics'}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={item.src}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="border-t border-[#C7CCD2]/50 bg-[#FAFAF8] px-6 py-4 flex items-center justify-between text-[10px] tracking-[0.26em] text-[#151B24]/65 uppercase">
                <span>{current.name}</span>
                <span>{current.number} / 03</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
