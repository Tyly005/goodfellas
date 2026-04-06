const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Book', href: '#contact' },
];

const bookingUrl =
  'https://booksy.com/en-ca/10030_good-fellaz-barbershop_barbershop_964476_kitchener?do=invite&_branch_match_id=1474935916645521811&utm_medium=profile_share_from_profile&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXT07J0UvKz88urtRLzs%2FVDwkNc%2FO38LEM802yrytKTUstKsrMS49PKsovL04tsg1OTEssygQADUfVCjwAAAA%3D#ba_s=seo';

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="section-shell flex h-20 items-center justify-between gap-4 py-2 text-white">
        <a href="#top" className="flex items-center gap-3">
          <img
            src="/goodfellaz/logo.jpg"
            alt="GoodFellaz Barbershop logo"
            className="h-11 w-11 rounded-xl bg-white object-cover p-1 shadow-soft sm:h-12 sm:w-12"
          />
          <div className="min-w-0">
            <div className="text-[0.78rem] font-black uppercase tracking-[0.18em] text-white sm:text-sm sm:tracking-[0.25em]">
              GoodFellaz Barbershop
            </div>
            <div className="text-xs font-semibold text-white/65">Kitchener, Ontario</div>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-white/75 md:flex">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+15195698484"
            className="hidden text-sm font-bold text-white/70 hover:text-white sm:inline-flex"
          >
            (519) 569-8484
          </a>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary hidden rounded-full px-4 py-2.5 sm:inline-flex sm:px-5"
          >
            Book On Booksy
          </a>
        </div>
      </div>
    </header>
  );
}
