const services = [
  {
    name: 'Haircuts & Fades',
    text: 'Sharp skin fades, tapers, lineups, and modern cuts done with the kind of precision clients keep calling out in reviews.',
    items: ['Skin fades and taper fades', 'Scissor work and textured cuts', 'Detailed shape-ups and finishing'],
    image: '/goodfellaz/style-1.jpeg',
  },
  {
    name: 'Beard Grooming',
    text: 'Keep the beard crisp with lineups, shape work, and balanced cleanup that matches the cut instead of feeling like an afterthought.',
    items: ['Beard trims and detailing', 'Lineups and cheek cleanup', 'Balanced blending with your fade'],
    image: '/goodfellaz/style-2.jpeg',
  },
  {
    name: 'Kids & Family Cuts',
    text: 'Families trust the team with younger clients too, with multiple reviews praising the patient, welcoming experience for kids and parents.',
    items: ['Patient barbers for younger clients', 'Comfort-first approach', 'Clean results for school photos and special events'],
    image: '/goodfellaz/style-5.jpeg',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#090909] py-20 text-white sm:py-28">
      <div className="section-shell">
        <div className="reveal max-w-3xl">
          <div className="section-tag text-white before:bg-white">Services</div>
          <h2 className="section-title mt-4">
            The cuts people book again, recommend to friends, and keep driving back for.
          </h2>
          <p className="mt-4 text-lg leading-8 text-white/68">
            Review after review points to the same things: friendly staff, clean atmosphere, strong
            fades, and barbers who take their time getting the details right.
          </p>
        </div>

        <div className="mt-14 space-y-14">
          {services.map((service, index) => (
            <article
              key={service.name}
              className={`reveal grid gap-8 lg:grid-cols-2 lg:items-center ${index % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
            >
              <div className="overflow-hidden rounded-[2rem]">
                <img
                  src={service.image}
                  alt={service.name}
                  className="h-[22rem] w-full object-cover transition duration-700 hover:scale-105 lg:h-[30rem]"
                />
              </div>
              <div className="max-w-xl">
                <div className="text-sm font-medium uppercase tracking-[0.22em] text-white/70">
                  0{index + 1}
                </div>
                <h3 className="mt-4 font-display text-4xl leading-tight text-white sm:text-5xl">
                  {service.name}
                </h3>
                <p className="mt-5 text-lg leading-8 text-white/68">{service.text}</p>
                <ul className="mt-7 space-y-3 text-sm font-semibold text-white/82">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-white" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
