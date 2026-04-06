const testimonials = [
  {
    quote:
      "Couldn't stop looking in the mirror after the haircut.",
    name: 'Tyler Houmphavong',
    city: 'Google Review',
  },
  {
    quote:
      'Best haircut ever. Real professional and very talented barbers. Best in the Kitchener area.',
    name: 'Sean McElroy',
    city: 'Google Review',
  },
  {
    quote:
      'Everyone there is so friendly. They always make me feel comfortable and taken care of.',
    name: 'Collin',
    city: 'Google Review',
  },
  {
    quote:
      'Aiden is patient and kind with my elderly father. He leaves with a smile and that means more than words can express.',
    name: 'Natalie Hovinga',
    city: 'Google Review',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#090909] py-20 text-white sm:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="reveal max-w-2xl">
          <div className="section-tag text-white before:bg-white">Testimonials</div>
          <h2 className="section-title mt-4">
            Real reviews from clients who keep coming back.
          </h2>
          <p className="mt-4 text-lg leading-8 text-white/68">
            GoodFellaz already has the kind of proof most barbershops wish they had: hundreds of
            public reviews pointing to skill, atmosphere, and consistent service.
          </p>
        </div>

        <div className="reveal grid gap-8">
          {testimonials.map((item) => (
            <figure key={item.name} className="border-t border-white/10 pt-6">
              <blockquote className="text-xl leading-8 text-white">"{item.quote}"</blockquote>
              <figcaption className="mt-5 flex items-center justify-between gap-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/45">
                <div>{item.name}</div>
                <div>{item.city}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
