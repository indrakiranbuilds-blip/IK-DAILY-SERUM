export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative bg-[#151B24] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:px-12 md:py-24">
        <div className="flex flex-col gap-8 border-b border-white/12 pb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-[10px] font-medium tracking-[0.34em] text-[#C7CCD2] uppercase">
              IK DAILY SERUM · THE ART OF CLARITY
            </span>
            <p className="mt-4 max-w-xl font-serif-editorial text-3xl md:text-4xl font-light leading-[1.15] text-white">
              Clarity, precision, and the quiet{' '}
              <span className="italic text-[#DCEAF5]">
                beauty of simplicity.
              </span>
            </p>
          </div>

          <span className="font-serif-editorial text-5xl md:text-6xl font-light tracking-[0.16em] text-[#C7CCD2]">
            IK
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <p className="text-[10px] font-medium tracking-[0.3em] text-[#C7CCD2] uppercase">
              NAVIGATION
            </p>
            <ul className="mt-4 space-y-2.5 text-xs tracking-[0.2em] text-white/75 uppercase">
              {[
                { label: 'Story', href: '#story' },
                { label: 'Philosophy', href: '#philosophy' },
                { label: 'The Serum', href: '#the-serum' },
                { label: 'Ingredients', href: '#formula' },
                { label: 'Ritual', href: '#ritual' },
                { label: 'Shop', href: '#shop' },
              ].map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.href)}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-medium tracking-[0.3em] text-[#C7CCD2] uppercase">
              CONNECT
            </p>
            <ul className="mt-4 space-y-2.5 text-xs tracking-[0.2em] text-white/75 uppercase">
              <li>
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#hero');
                  }}
                  className="transition-colors hover:text-white"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#hero');
                  }}
                  className="transition-colors hover:text-white"
                >
                  Journal
                </a>
              </li>
              <li>
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#hero');
                  }}
                  className="transition-colors hover:text-white"
                >
                  Concierge
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-medium tracking-[0.3em] text-[#C7CCD2] uppercase">
              STUDIO
            </p>
            <p className="mt-4 text-xs leading-[1.85] font-light tracking-[0.14em] text-[#C7CCD2]/80 uppercase">
              PARIS · TOKYO · NEW YORK
            </p>
            <p className="mt-2 text-xs font-light text-[#C7CCD2]/60">
              IK Daily Serum — Crystal Edition.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-[10px] tracking-[0.24em] text-[#C7CCD2]/55 uppercase sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} IK SKINCARE. ALL RIGHTS RESERVED.</span>
          <span>PRIVACY · TERMS</span>
        </div>
      </div>
    </footer>
  );
}
