const looks = [
  {
    title: 'Signature Fade',
    location: 'Sharp detail work',
    image: '/goodfellaz/style-1.jpeg',
  },
  {
    title: 'Clean Beard Blend',
    location: 'Balanced finish',
    image: '/goodfellaz/style-2.jpeg',
  },
  {
    title: 'Textured Crop',
    location: 'Soft taper finish',
    image: '/goodfellaz/style-3.jpg',
  },
  {
    title: 'Designed Pattern Work',
    location: 'Personalized line detail',
    image: '/goodfellaz/style-4.jpeg',
  },
  {
    title: 'Barber Shop Finish',
    location: 'Crisp blend and texture',
    image: '/goodfellaz/style-5.jpeg',
  },
  {
    title: 'Natural Taper',
    location: 'Clean neckline',
    image: '/goodfellaz/style-6.jpeg',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-black py-20 text-white sm:py-28">
      <div className="section-shell">
        <div className="reveal max-w-3xl">
          <div className="section-tag text-white before:bg-white">Gallery</div>
          <h2 className="section-title mt-4">
            The look, the finish, and the shop feel clients keep talking about.
          </h2>
          <p className="mt-4 text-lg leading-8 text-white/68">
            Reviews mention the atmosphere, the detail, and how fresh people feel walking out. This
            section turns that reputation into something visual before someone books.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {looks.map((look, index) => (
            <article
              key={look.title}
              className={`reveal overflow-hidden rounded-[1.75rem] border border-white/8 bg-[#101010] ${
                index === 0 ? 'sm:col-span-2 xl:col-span-1' : ''
              }`}
            >
              <div className="aspect-[0.9] overflow-hidden">
                <img
                  src={look.image}
                  alt={look.title}
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
              <div className="border-t border-white/8 p-5">
                <div className="text-lg font-bold text-white">{look.title}</div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-white/45">
                  {look.location}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
