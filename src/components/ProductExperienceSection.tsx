import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VideoFrame } from './VideoFrame';
import { SplitTextReveal } from './SplitTextReveal';

gsap.registerPlugin(ScrollTrigger);

const SHOWCASE_VIEWS = [
  {
    id: 'vessel',
    index: '01',
    title: 'Complete Crystal Vessel',
    subtitle: 'FULL BOTTLE COMPOSITION',
    description:
      'Thick-walled optical glass resting on its bevelled plinth, framed with soft cobalt reflections and brushed-silver hardware.',
    type: 'video' as const,
    timestamp: 5.6,
  },
  {
    id: 'cap',
    index: '02',
    title: 'Brushed-Silver Closure',
    subtitle: 'METALLIC DETAIL',
    description:
      'Fine vertical brushed silver engineered for cool weight and quiet tactile precision.',
    type: 'image' as const,
    src: '/images/detail-cap-macro.jpg',
  },
  {
    id: 'liquid',
    index: '03',
    title: 'Inner Liquid & Base',
    subtitle: 'OPTICAL REFRACTION',
    description:
      'Crystal-clear suspension inside heavy-base glass, catching soft studio light.',
    type: 'image' as const,
    src: '/images/detail-liquid-macro.jpg',
  },
];

export function ProductExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState('vessel');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-showcase-word]',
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

  const activeView =
    SHOWCASE_VIEWS.find((v) => v.id === activeId) || SHOWCASE_VIEWS[0];

  return (
    <section
      id="the-serum"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#DCEAF5] py-20 sm:py-28 md:py-36 text-[#151B24]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        <div className="mb-12 md:mb-16 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end border-b border-[#151B24]/12 pb-8">
          <div className="md:col-span-7">
            <span className="block text-[10px] font-medium tracking-[0.34em] text-[#416C9E] uppercase">
              03 — PRODUCT SHOWCASE
            </span>
            <SplitTextReveal
              text="IK Daily Serum."
              as="h2"
              dataAttr="data-showcase-word"
              className="mt-3 font-serif-editorial text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.96] font-light tracking-[-0.02em]"
            />
          </div>
          <p className="md:col-span-5 text-sm leading-[1.85] font-light text-[#151B24]/75">
            Inspect the complete crystal vessel and its material details in soft
            icy-blue studio light.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Studio Product Inspection Stage */}
          <div className="lg:col-span-7">
            <div className="group relative overflow-hidden border border-white/80 bg-[#FAFAF8] shadow-[0_28px_64px_-28px_rgba(21,27,36,0.16)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {SHOWCASE_VIEWS.map((view) => {
                  const isActive = view.id === activeView.id;
                  return (
                    <div
                      key={view.id}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${
                        isActive
                          ? 'opacity-100 group-hover:scale-[1.02]'
                          : 'pointer-events-none opacity-0'
                      }`}
                    >
                      {view.type === 'video' ? (
                        <VideoFrame
                          timestamp={view.timestamp ?? 5.6}
                          cropFocus="bottle"
                          alt={view.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <img
                          src={view.src}
                          alt={view.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Interactive Inspection Tabs */}
          <div className="lg:col-span-5 divide-y divide-[#151B24]/12 border-t border-b border-[#151B24]/12">
            {SHOWCASE_VIEWS.map((view) => {
              const selected = view.id === activeView.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  onClick={() => setActiveId(view.id)}
                  className={`w-full py-6 px-4 text-left transition-colors duration-300 ${
                    selected ? 'bg-[#FAFAF8]/85' : 'hover:bg-[#FAFAF8]/45'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium tracking-[0.28em] text-[#416C9E] uppercase">
                      {view.index} — {view.subtitle}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        selected ? 'bg-[#416C9E]' : 'bg-[#151B24]/20'
                      }`}
                    />
                  </div>
                  <h3 className="mt-2 font-serif-editorial text-2xl md:text-3xl font-light text-[#151B24]">
                    {view.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.75] font-light text-[#151B24]/75">
                    {view.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
