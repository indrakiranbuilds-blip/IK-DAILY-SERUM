import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const refractionVeilRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [videoReady, setVideoReady] = useState(false);
  const [scrollPhase, setScrollPhase] = useState<'01' | '02' | '03'>('01');

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    const video = videoRef.current;
    const textGroup = textGroupRef.current;
    const refractionVeil = refractionVeilRef.current;
    const progressBar = progressBarRef.current;

    if (!section || !pinEl || !video) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let targetTime = 0;
    let rafId = 0;
    let isSeekingActive = false;

    const primeVideo = () => {
      video.pause();
      if (video.readyState >= 1) {
        video.currentTime = 0.02;
        setVideoReady(true);
      }
    };

    const onLoadedMetadata = () => {
      primeVideo();
    };

    const onCanPlay = () => {
      setVideoReady(true);
    };

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('canplay', onCanPlay);

    if (video.readyState >= 1) {
      primeVideo();
    }

    const introCtx = gsap.context(() => {
      if (!prefersReducedMotion && textGroup) {
        const items = textGroup.querySelectorAll('[data-hero-stagger]');
        gsap.fromTo(
          items,
          { y: 26, opacity: 0, filter: 'blur(6px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.05,
            stagger: 0.13,
            ease: 'power3.out',
            delay: 0.15,
          }
        );
      }
    }, section);

    if (prefersReducedMotion) {
      return () => {
        introCtx.revert();
        video.removeEventListener('loadedmetadata', onLoadedMetadata);
        video.removeEventListener('canplay', onCanPlay);
      };
    }

    // Smooth rAF video scrubbing loop
    const tickVideo = () => {
      if (
        isSeekingActive &&
        video.readyState >= 2 &&
        !video.seeking &&
        Number.isFinite(video.duration) &&
        video.duration > 0
      ) {
        const diff = targetTime - video.currentTime;
        if (Math.abs(diff) > 0.012) {
          video.currentTime = video.currentTime + diff * 0.22;
        }
      }
      rafId = requestAnimationFrame(tickVideo);
    };
    isSeekingActive = true;
    rafId = requestAnimationFrame(tickVideo);

    const isMobile = window.innerWidth < 768;

    const stCtx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: isMobile ? '+=170%' : '+=240%',
        pin: pinEl,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          const dur =
            Number.isFinite(video.duration) && video.duration > 0
              ? video.duration
              : 7.8;

          targetTime = Math.min(Math.max(p * (dur - 0.05), 0.01), dur - 0.05);

          if (progressBar) {
            progressBar.style.transform = `scaleX(${Math.max(p, 0.04)})`;
          }

          if (p < 0.33) {
            setScrollPhase('01');
          } else if (p < 0.72) {
            setScrollPhase('02');
          } else {
            setScrollPhase('03');
          }

          if (textGroup) {
            const exitProgress = Math.max(0, (p - 0.76) / 0.24);
            gsap.set(textGroup, {
              y: -p * (isMobile ? 16 : 38),
              opacity: 1 - exitProgress * 0.85,
              filter: `blur(${exitProgress * 8}px)`,
            });
          }

          if (refractionVeil) {
            const veilOpacity = Math.max(0, (p - 0.72) / 0.28);
            gsap.set(refractionVeil, {
              opacity: veilOpacity,
            });
          }
        },
      });
    }, section);

    return () => {
      isSeekingActive = false;
      cancelAnimationFrame(rafId);
      introCtx.revert();
      stCtx.revert();
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('canplay', onCanPlay);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-30 w-full overflow-hidden bg-[#dbe7f4]"
    >
      <div
        ref={pinRef}
        className="relative flex h-[100svh] w-full flex-col justify-end md:flex-row md:items-center overflow-hidden"
      >
        {/* Background Video Stage — right-weighted on desktop, crisp full-width upper stage on mobile */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#e7f0fa] via-[#d5e4f3] to-[#c4d8ee]">
          <video
            ref={videoRef}
            src="/serum-video.mp4"
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            aria-label="IK Daily Serum rotating crystal glass bottle"
            className={`h-full w-full object-cover object-[76%_28%] md:object-[68%_center] transition-opacity duration-700 ${
              videoReady ? 'opacity-100' : 'opacity-95'
            }`}
          />

          {/* Left 40% soft atmospheric readability scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden md:block bg-gradient-to-r from-[#eaf2fb]/92 via-[#eaf2fb]/55 via-38% to-transparent to-58%"
          />

          {/* Mobile bottom-up frosted scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 md:hidden bg-gradient-to-t from-[#eaf2fb] via-[#eaf2fb]/82 via-38% to-transparent to-64%"
          />

          {/* Top nav legibility gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#eaf2fb]/60 to-transparent"
          />
        </div>

        {/* Left 40% Editorial Typography */}
        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 pb-10 pt-24 md:px-12 md:py-0">
          <div
            ref={textGroupRef}
            className="w-full md:w-[41%] lg:w-[39%] max-w-xl"
          >
            <div
              data-hero-stagger
              className="mb-4 md:mb-5 flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#1b4d9e]/60" />
              <span className="text-[11px] font-medium tracking-[0.34em] text-[#1b4d9e] uppercase">
                IK SKINCARE
              </span>
            </div>

            <h1
              data-hero-stagger
              className="font-serif-editorial text-[2.65rem] leading-[1.02] font-light tracking-[-0.02em] text-[#0b192c] sm:text-5xl md:text-6xl lg:text-[4.4rem]"
            >
              The Art of{' '}
              <span className="italic font-normal text-[#1b4d9e]">Pure</span>{' '}
              Radiance.
            </h1>

            <p
              data-hero-stagger
              className="mt-4 md:mt-6 max-w-md text-sm md:text-[15px] leading-[1.75] font-light text-[#3b526e]"
            >
              A new dimension of daily skincare. Experience clarity, precision
              and the beauty of simplicity.
            </p>

            <div
              data-hero-stagger
              className="mt-7 md:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <MagneticButton
                type="button"
                onClick={() => scrollToSection('#the-serum')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0b192c] px-6 py-3.5 text-[11px] font-medium tracking-[0.22em] text-white uppercase shadow-[0_14px_30px_-10px_rgba(11,25,44,0.45)] transition-colors duration-300 hover:bg-[#1b4d9e]"
              >
                <span>EXPLORE THE SERUM</span>
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => scrollToSection('#formula')}
                className="inline-flex items-center rounded-full border border-[#82a0c6]/50 bg-white/55 px-6 py-3.5 text-[11px] font-medium tracking-[0.22em] text-[#0b192c] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#1b4d9e]/60 hover:bg-white/85"
              >
                DISCOVER THE FORMULA
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Choreography Indicator */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 hidden md:flex items-center justify-between mx-auto max-w-[1440px] px-12">
          <div className="flex items-center gap-4 text-[10px] tracking-[0.28em] text-[#475e7b] uppercase">
            <span>{scrollPhase} / 03</span>
            <div className="h-[1px] w-28 overflow-hidden bg-[#82a0c6]/30">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left scale-x-[0.04] bg-[#1b4d9e] transition-transform duration-75"
              />
            </div>
            <span>SCROLL TO ROTATE</span>
          </div>
          <span className="text-[10px] tracking-[0.28em] text-[#475e7b] uppercase">
            IK DAILY SERUM
          </span>
        </div>

        {/* Smooth Warm Ivory Transition Veil into Brand Story */}
        <div
          ref={refractionVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 opacity-0 bg-gradient-to-b from-[#DCEAF5]/40 via-[#F5F2EC]/80 to-[#F5F2EC] backdrop-blur-sm"
        />
      </div>
    </section>
  );
}
