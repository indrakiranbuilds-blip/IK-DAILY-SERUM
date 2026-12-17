import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VideoFrame } from './VideoFrame';
import { SplitTextReveal } from './SplitTextReveal';

gsap.registerPlugin(ScrollTrigger);

const RITUAL_SCENES = [
  {
    number: '01',
    label: 'PREPARE',
    title: 'Morning Stillness',
    copy: 'Begin with freshly cleansed skin, calm and receptive to hydration.',
    type: 'video' as const,
    timestamp: 0.45,
    cropFocus: 'caustics' as const,
  },
  {
    number: '02',
    label: 'APPLY',
    title: 'Measured Precision',
    copy: 'Warm two to three drops between fingertips and press gently into skin.',
    type: 'image' as const,
    src: '/images/ritual-application.jpg',
  },
  {
    number: '03',
    label: 'EXPERIENCE',
    title: 'Pure Luminosity',
    copy: 'A weightless, crystal-clear finish—quiet radiance throughout the day.',
    type: 'video' as const,
    timestamp: 3.4,
    cropFocus: 'ring' as const,
  },
];

export function RitualSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-ritual-word]',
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

      gsap.utils.toArray<HTMLElement>('[data-ritual-img]').forEach((img) => {
        gsap.fromTo(
          img,
          { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.35 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: img,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="ritual"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAFAF8] py-20 sm:py-28 md:py-36 text-[#151B24]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        <div className="mb-12 md:mb-16 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end border-b border-[#C7CCD2]/60 pb-8">
          <div className="md:col-span-7">
            <span className="block text-[10px] font-medium tracking-[0.34em] text-[#416C9E] uppercase">
              05 — DAILY RITUAL
            </span>
            <SplitTextReveal
              text="Three Quiet Moments."
              as="h2"
              dataAttr="data-ritual-word"
              className="mt-3 font-serif-editorial text-[clamp(2.3rem,4.8vw,4.2rem)] leading-[0.98] font-light tracking-[-0.02em]"
            />
          </div>
          <p className="md:col-span-5 text-sm leading-[1.85] font-light text-[#151B24]/70">
            Morning and evening, an unhurried ritual designed to return focus
            to the skin.
          </p>
        </div>

        {/* Creative Overlapping & Asymmetric Lifestyle Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* 01 — PREPARE */}
          <article className="lg:col-span-7 space-y-4">
            <div
              data-ritual-img
              className="overflow-hidden border border-[#C7CCD2]/50 bg-[#F5F2EC]"
            >
              <VideoFrame
                timestamp={RITUAL_SCENES[0].timestamp ?? 0.45}
                cropFocus={RITUAL_SCENES[0].cropFocus ?? 'caustics'}
                alt="01 — Prepare morning light and water caustics"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="flex items-baseline justify-between gap-4 pt-1">
              <div>
                <span className="text-[10px] font-medium tracking-[0.3em] text-[#416C9E] uppercase">
                  {RITUAL_SCENES[0].number} — {RITUAL_SCENES[0].label}
                </span>
                <h3 className="mt-1 font-serif-editorial text-2xl md:text-3xl font-light">
                  {RITUAL_SCENES[0].title}
                </h3>
                <p className="mt-1.5 max-w-md text-sm leading-[1.75] font-light text-[#151B24]/75">
                  {RITUAL_SCENES[0].copy}
                </p>
              </div>
              <span className="font-serif-editorial text-4xl font-light text-[#151B24]/18">
                01
              </span>
            </div>
          </article>

          {/* 02 — APPLY */}
          <article className="lg:col-span-5 lg:pt-16 space-y-4">
            <div
              data-ritual-img
              className="overflow-hidden border border-[#C7CCD2]/50 bg-[#F5F2EC]"
            >
              <img
                src={RITUAL_SCENES[1].src}
                alt="02 — Apply serum droplet on radiant skin"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="flex items-baseline justify-between gap-4 pt-1">
              <div>
                <span className="text-[10px] font-medium tracking-[0.3em] text-[#416C9E] uppercase">
                  {RITUAL_SCENES[1].number} — {RITUAL_SCENES[1].label}
                </span>
                <h3 className="mt-1 font-serif-editorial text-2xl md:text-3xl font-light">
                  {RITUAL_SCENES[1].title}
                </h3>
                <p className="mt-1.5 max-w-sm text-sm leading-[1.75] font-light text-[#151B24]/75">
                  {RITUAL_SCENES[1].copy}
                </p>
              </div>
              <span className="font-serif-editorial text-4xl font-light text-[#151B24]/18">
                02
              </span>
            </div>
          </article>

          {/* 03 — EXPERIENCE */}
          <article className="lg:col-span-8 lg:col-start-3 space-y-4">
            <div
              data-ritual-img
              className="overflow-hidden border border-[#C7CCD2]/50 bg-[#F5F2EC]"
            >
              <VideoFrame
                timestamp={RITUAL_SCENES[2].timestamp ?? 3.4}
                cropFocus={RITUAL_SCENES[2].cropFocus ?? 'ring'}
                alt="03 — Experience pure luminous clarity"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="flex items-baseline justify-between gap-4 pt-1">
              <div>
                <span className="text-[10px] font-medium tracking-[0.3em] text-[#416C9E] uppercase">
                  {RITUAL_SCENES[2].number} — {RITUAL_SCENES[2].label}
                </span>
                <h3 className="mt-1 font-serif-editorial text-2xl md:text-3xl font-light">
                  {RITUAL_SCENES[2].title}
                </h3>
                <p className="mt-1.5 max-w-md text-sm leading-[1.75] font-light text-[#151B24]/75">
                  {RITUAL_SCENES[2].copy}
                </p>
              </div>
              <span className="font-serif-editorial text-4xl font-light text-[#151B24]/18">
                03
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
