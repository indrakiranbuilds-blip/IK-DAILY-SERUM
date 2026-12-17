import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VideoFrame } from './VideoFrame';
import { SplitTextReveal } from './SplitTextReveal';

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-phil-word]',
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

      gsap.utils.toArray<HTMLElement>('[data-phil-img]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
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
      id="philosophy"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAFAF8] py-20 sm:py-28 md:py-36 text-[#151B24]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        <div className="mb-12 md:mb-16 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end border-b border-[#C7CCD2]/60 pb-8">
          <div className="md:col-span-7">
            <span className="block text-[10px] font-medium tracking-[0.34em] text-[#416C9E] uppercase">
              02 — PRODUCT PHILOSOPHY
            </span>
            <SplitTextReveal
              text="Architecture in Glass."
              as="h2"
              dataAttr="data-phil-word"
              className="mt-3 font-serif-editorial text-[clamp(2.3rem,4.8vw,4.2rem)] leading-[0.98] font-light tracking-[-0.02em]"
            />
          </div>
          <p className="md:col-span-5 text-sm leading-[1.85] font-light text-[#151B24]/70">
            Designed as a calm physical object—heavy optical glass, natural
            silver reflections, and quiet restraint.
          </p>
        </div>

        {/* Asymmetric Architectural Composition with Large Negative Space */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <div
              data-phil-img
              className="overflow-hidden border border-[#C7CCD2]/50 bg-[#F5F2EC]"
            >
              <VideoFrame
                timestamp={1.25}
                cropFocus="bottle"
                alt="Architectural side profile of IK Daily Serum showing liquid meniscus"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
            <p className="mt-4 text-[10px] tracking-[0.28em] text-[#151B24]/55 uppercase">
              SILHOUETTE STUDY · MEASURED PROPORTION
            </p>
          </div>

          <div className="md:col-span-4 md:col-start-9 md:pt-16 space-y-6">
            <div
              data-phil-img
              className="overflow-hidden border border-[#C7CCD2]/50 bg-[#F5F2EC]"
            >
              <VideoFrame
                timestamp={2.6}
                cropFocus="caustics"
                alt="Natural silver-blue water light reflections"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="border-l border-[#416C9E]/40 pl-5">
              <p className="font-serif-editorial text-xl leading-relaxed font-light text-[#151B24]">
                “Simplicity is the final form of precision—nothing added that
                does not serve clarity.”
              </p>
              <span className="mt-3 block text-[10px] tracking-[0.28em] text-[#416C9E] uppercase">
                IK STUDIO
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

