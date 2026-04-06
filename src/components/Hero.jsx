const bookingUrl =
  'https://booksy.com/en-ca/10030_good-fellaz-barbershop_barbershop_964476_kitchener?do=invite&_branch_match_id=1474935916645521811&utm_medium=profile_share_from_profile&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXT07J0UvKz88urtRLzs%2FVDwkNc%2FO38LEM802yrytKTUstKsrMS49PKsovL04tsg1OTEssygQADUfVCjwAAAA%3D#ba_s=seo';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden text-white"
      style={{
        backgroundImage:
          "linear-gradient(100deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.78) 34%, rgba(0,0,0,0.42) 62%, rgba(0,0,0,0.3) 100%), url('/goodfellaz/hero-alt-1.jpg')",
        backgroundPosition: 'center center',
        backgroundSize: 'cover',
      }}
    >
      <div className="absolute inset-0 hero-zoom bg-[radial-gradient(circle_at_78%_16%,rgba(255,255,255,0.08),transparent_22%)]" />
      <div className="section-shell relative flex min-h-[100svh] items-end py-14 pt-28 sm:min-h-screen sm:items-center sm:py-32 lg:py-36">
        <div className="reveal fade-up max-w-[21rem] sm:max-w-3xl">
          <div className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/58 sm:hidden">
            Kitchener, Ontario
          </div>
          <div className="section-tag mb-3 mt-3 border-none bg-transparent px-0 py-0 text-white shadow-none before:bg-white sm:mb-4 sm:mt-0">
            Kitchener&apos;s Sharpest Cuts
          </div>
          <h1 className="max-w-[10ch] font-display text-[2.95rem] font-light leading-[0.92] tracking-[-0.03em] text-white sm:mt-6 sm:max-w-4xl sm:text-6xl sm:leading-[0.98] lg:text-7xl">
            <span className="block whitespace-nowrap">Sharp Cuts.</span>
            <span className="block whitespace-nowrap text-white/78">Clean Fades.</span>
            <span className="block whitespace-nowrap text-white/92">GoodFellaz.</span>
          </h1>
          <p className="mt-4 max-w-[17rem] text-[0.95rem] leading-6 text-white/68 sm:mt-8 sm:max-w-xl sm:text-lg sm:leading-7">
            Precision cuts, beard work, and consistent detail in Kitchener.
          </p>

          <div className="mt-6 sm:mt-10">
            <a href={bookingUrl} target="_blank" rel="noreferrer" className="btn-primary rounded-full">
              Book On Booksy
            </a>
          </div>
          <div className="mt-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white/48 sm:mt-12 sm:text-sm sm:leading-6 sm:normal-case sm:tracking-normal sm:text-white/52">
            1201 Fischer-Hallman Rd
          </div>
        </div>
      </div>
    </section>
  );
}
