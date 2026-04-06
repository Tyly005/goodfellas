export default function StickyCallButton() {
  return (
    <a
      href="tel:+15195698484"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-3.5 text-sm font-medium tracking-wide text-black shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-200 hover:shadow-xl"
      aria-label="Call GoodFellaz Barbershop"
    >
      <span className="text-base leading-none">☎</span>
      <span className="hidden sm:inline">(519) 569-8484</span>
    </a>
  );
}
