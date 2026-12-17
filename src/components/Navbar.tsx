import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { label: 'STORY', href: '#story' },
  { label: 'PHILOSOPHY', href: '#philosophy' },
  { label: 'THE SERUM', href: '#the-serum' },
  { label: 'INGREDIENTS', href: '#formula' },
  { label: 'RITUAL', href: '#ritual' },
];

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      '#hero',
      '#story',
      '#philosophy',
      '#the-serum',
      '#formula',
      '#ritual',
      '#shop',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.querySelector(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FAFAF8]/88 backdrop-blur-xl border-b border-[#C7CCD2]/45 shadow-[0_10px_30px_-18px_rgba(21,27,36,0.1)] py-3.5'
            : 'bg-transparent py-5 md:py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 md:px-12">
          {/* Left: IK Logo */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="group relative flex items-center gap-3 focus:outline-none"
            aria-label="IK Daily Serum Home"
          >
            <div className="relative flex items-baseline">
              <span className="font-serif-editorial text-2xl md:text-[28px] font-normal tracking-[0.18em] text-[#151B24]">
                IK
              </span>
              <svg
                viewBox="0 0 36 12"
                className="pointer-events-none absolute -top-1 -right-2 h-3 w-8 text-[#416C9E] opacity-80 transition-transform duration-500 group-hover:scale-110"
                fill="none"
              >
                <path
                  d="M2 10C11 2 24 1 34 6"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="hidden sm:inline-block text-[10px] font-medium tracking-[0.34em] text-[#151B24]/65 uppercase">
              SKINCARE
            </span>
          </a>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`group relative text-[11px] font-medium tracking-[0.24em] transition-colors duration-300 ${
                    isActive
                      ? 'text-[#416C9E]'
                      : 'text-[#151B24]/75 hover:text-[#416C9E]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-[1px] bg-[#416C9E] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Shop & Bag */}
          <div className="flex items-center gap-4 md:gap-6">
            <a
              href="#shop"
              onClick={(e) => handleLinkClick(e, '#shop')}
              className={`hidden sm:inline-block text-[11px] font-medium tracking-[0.24em] transition-colors duration-300 ${
                activeHref === '#shop'
                  ? 'text-[#416C9E]'
                  : 'text-[#151B24]/85 hover:text-[#416C9E]'
              }`}
            >
              SHOP
            </a>

            <button
              type="button"
              onClick={onOpenBag}
              className="group flex items-center gap-2 rounded-full border border-[#C7CCD2] bg-white/75 px-4 py-2 text-[11px] font-medium tracking-[0.2em] text-[#151B24] backdrop-blur-md transition-all duration-300 hover:border-[#416C9E] hover:bg-white"
              aria-label={`Open shopping bag, ${bagCount} items`}
            >
              <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5] text-[#416C9E] transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span>BAG</span>
              <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#151B24] px-1 text-[9px] font-semibold text-white">
                {bagCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-full p-2 text-[#151B24] lg:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5 stroke-[1.5]" />
              ) : (
                <Menu className="h-5 w-5 stroke-[1.5]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#FAFAF8]/98 backdrop-blur-xl px-7 pt-28 pb-10 transition-all duration-500 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-6">
          {[...NAV_LINKS, { label: 'SHOP THE SERUM', href: '#shop' }].map(
            (item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                style={{ transitionDelay: `${idx * 40}ms` }}
                className={`font-serif-editorial text-3xl sm:text-4xl font-light tracking-[0.04em] text-[#151B24] transition-all duration-500 ${
                  mobileOpen
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-4 opacity-0'
                }`}
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="border-t border-[#C7CCD2]/60 pt-5">
          <p className="text-[10px] tracking-[0.3em] text-[#416C9E] uppercase">
            IK DAILY SERUM · THE ART OF CLARITY
          </p>
        </div>
      </div>
    </>
  );
}
