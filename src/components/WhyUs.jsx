const stats = [
  { num: '683', label: 'Google Reviews' },
  { num: '4.7★', label: 'Average Rating' },
  { num: 'Detail', label: 'What Clients Mention' },
  { num: 'Atmosphere', label: 'What Keeps People Coming Back' },
];

const steps = [
  {
    num: '01',
    title: 'Book',
    desc: 'Reserve your spot with the barber you want, or call the shop if you need help picking the right fit.',
  },
  {
    num: '02',
    title: 'Consult',
    desc: 'Show your barber the look you want and get advice tailored to your hair texture, routine, and style.',
  },
  {
    num: '03',
    title: 'Cut & Detail',
    desc: 'From clean fades to beard lineups and scissor work, the team is known for patience and careful finishing.',
  },
  {
    num: '04',
    title: 'Walk Out Fresh',
    desc: 'The goal is simple: leave the chair looking sharp enough to check yourself in every mirror on the way home.',
  },
];

export default function WhyUs() {
  return (
    <section id="why-us">
      <div className="grid grid-cols-2 border-y border-white/10 bg-black md:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`px-6 py-8 text-center sm:px-8 sm:py-10 ${
              index % 2 === 0 ? 'border-r border-white/7' : ''
            } ${index < 2 ? 'border-b border-white/7 md:border-b-0' : ''} md:border-r md:last:border-r-0`}
          >
            <div className="font-display text-4xl font-light leading-none text-white sm:text-5xl">
              {stat.num}
            </div>
            <div className="mt-2 text-[0.68rem] font-normal uppercase tracking-[0.16em] text-white/58 sm:text-[0.72rem]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-black px-6 pb-20 pt-16 sm:px-10 sm:pb-28 sm:pt-20 md:px-16">
        <div className="section-shell px-0">
          <div className="reveal mb-12 sm:mb-16">
            <div className="section-tag text-white before:bg-white">How We Work</div>
            <h2 className="section-title text-white">
              Built Around
              <br />
              <em className="not-italic text-white/75">Consistency and Client Trust</em>
            </h2>
          </div>

          <div className="flex flex-col gap-8 md:hidden">
            {steps.map((step) => (
              <div key={step.num} className="reveal border-t border-white/10 pt-8">
                <div className="font-display text-5xl font-light leading-none text-white/20">{step.num}</div>
                <h3 className="mt-4 font-display text-2xl font-normal text-white">{step.title}</h3>
                <p className="mt-2 text-sm font-light leading-[1.75] text-white/55">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="hidden border-t border-white/10 md:grid md:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={step.num}
                className={`reveal px-8 pb-12 pt-12 ${index === 0 ? 'pl-0' : ''} ${
                  index < steps.length - 1 ? 'border-r border-white/7' : ''
                }`}
              >
                <div className="font-display text-6xl font-light leading-none text-white/20">{step.num}</div>
                <h3 className="mt-5 font-display text-2xl font-normal text-white">{step.title}</h3>
                <p className="mt-3 text-sm font-light leading-[1.75] text-white/55">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
