import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitTextReveal } from './SplitTextReveal';

gsap.registerPlugin(ScrollTrigger);

export function BrandStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-story-word]',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.08,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        }
      );

      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { clipPath: 'inset(10% 0% 10% 0%)', scale: 1.06, opacity: 0.35 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 1.25,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: photoRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );

        if (window.innerWidth >= 768) {
          gsap.to(photoRef.current, {
            yPercent: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5F2EC] py-20 sm:py-28 md:py-36 text-[#151B24]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        {/* Top Editorial Label */}
        <div className="mb-10 md:mb-14 flex items-center justify-between border-b border-[#C7CCD2]/60 pb-4">
          <span className="text-[10px] font-medium tracking-[0.34em] text-[#416C9E] uppercase">
            01 — BRAND STORY
          </span>
          <span className="text-[10px] tracking-[0.28em] text-[#151B24]/55 uppercase">
            THE ART OF CLARITY
          </span>
        </div>

        {/* Asymmetric Full-Bleed Human Skincare Composition */}
        <div className="relative">
          {/* Desktop: Overlapping Editorial Headline & Full-Bleed Frame */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-10 md:col-start-3">
              <div
                ref={photoRef}
                className="overflow-hidden border border-[#C7CCD2]/50 bg-[#FAFAF8]"
              >
                <img
                  src="/images/ritual-application.jpg"
                  alt="Human skincare portrait with luminous serum droplet"
                  loading="lazy"
                  className="aspect-[4/3] sm:aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Overlapping Editorial Headline Card (Clean Porcelain Mat on Desktop, Clean Below on Mobile) */}
          <div className="mt-8 md:mt-0 md:absolute md:left-0 md:bottom-10 md:max-w-lg md:bg-[#FAFAF8]/94 md:backdrop-blur-md md:p-10 md:border md:border-[#C7CCD2]/50">
            <SplitTextReveal
              text="THE ART"
              as="h2"
              dataAttr="data-story-word"
              className="font-serif-editorial text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.94] font-light tracking-[-0.02em] text-[#151B24]"
            />
            <SplitTextReveal
              text="OF PURE CLARITY."
              as="div"
              dataAttr="data-story-word"
              className="font-serif-editorial text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.96] font-light tracking-[-0.02em]"
              wordClassName="italic font-normal text-[#416C9E]"
            />

            <p className="mt-5 text-sm leading-[1.85] font-light text-[#151B24]/75">
              True beauty is quiet. We believe daily skincare should feel
              unhurried, luminous, and stripped of all unnecessary noise.
            </p>
            <span className="mt-5 block text-[10px] tracking-[0.28em] text-[#416C9E] uppercase">
              HUMAN TOUCH · NATURAL RADIANCE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
