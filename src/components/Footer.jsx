export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black text-white">
      <div className="section-shell flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <img
            src="/goodfellaz/logo.jpg"
            alt="GoodFellaz Barbershop logo"
            className="h-14 w-14 rounded-xl bg-white object-cover p-1"
          />
          <div>
            <div className="text-sm font-black uppercase tracking-[0.25em] text-white">
              GoodFellaz Barbershop
            </div>
            <div className="mt-1 text-sm text-white/60">
            1201 Fischer-Hallman Rd, Kitchener, ON N2N 4X8, Canada
            </div>
          </div>
        </div>
        <div className="text-sm font-semibold text-white/60">
          Precision fades, beard work, kids cuts, and barbershop service worth recommending.
        </div>
      </div>
    </footer>
  );
}
