import { useMemo, useState } from 'react';

const bookingUrl =
  'https://booksy.com/en-ca/10030_good-fellaz-barbershop_barbershop_964476_kitchener?do=invite&_branch_match_id=1474935916645521811&utm_medium=profile_share_from_profile&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXT07J0UvKz88urtRLzs%2FVDwkNc%2FO38LEM802yrytKTUstKsrMS49PKsovL04tsg1OTEssygQADUfVCjwAAAA%3D#ba_s=seo';

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Haircut & fade',
    barber: 'No preference',
    details: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`General Inquiry - ${form.service}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Phone: ${form.phone}`,
        `Email: ${form.email}`,
        `Service: ${form.service}`,
        `Preferred barber: ${form.barber}`,
        '',
        form.details,
      ].join('\n'),
    );

    return `mailto:goodfellaz1201@gmail.com?subject=${subject}&body=${body}`;
  }, [form]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    window.location.href = mailtoHref;
  }

  return (
    <section id="contact" className="pb-20 sm:pb-28">
      <div className="section-shell">
        <div className="grid gap-8 rounded-[2rem] bg-hero-radial p-6 text-white shadow-soft sm:p-8 lg:grid-cols-[0.92fr_1.08fr] lg:p-10">
          <div className="reveal">
            <div className="section-tag border-none bg-transparent px-0 py-0 text-gold shadow-none before:bg-gold">
              Book Or Ask A Question
            </div>
            <h2 className="mt-4 font-display text-4xl leading-tight text-white sm:text-5xl">
              Book fast on Booksy, or use the form for questions before your visit.
            </h2>
            <p className="mt-4 text-lg leading-8 text-sand-100/80">
              The easiest way to reserve your chair is through Booksy. If you need help choosing a
              barber, have a question about services, or want to reach the team directly, use the
              form or call the shop.
            </p>

            <div className="mt-8">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary rounded-full"
              >
                Book On Booksy
              </a>
            </div>

            <div className="mt-8 space-y-4 rounded-[1.75rem] border border-white/10 bg-white/8 p-6 backdrop-blur">
              <div>
                <div className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
                  Address
                </div>
                <p className="mt-2 text-sm leading-7 text-sand-100/72">
                  1201 Fischer-Hallman Rd, Kitchener, ON N2N 4X8, Canada
                </p>
              </div>
              <div>
                <div className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
                  Call or email
                </div>
                <div className="mt-2 flex flex-col gap-2 text-sm font-semibold text-sand-100/80">
                  <a href="tel:+15195698484" className="hover:text-white">
                    (519) 569-8484
                  </a>
                  <a href="mailto:goodfellaz1201@gmail.com" className="hover:text-white">
                    goodfellaz1201@gmail.com
                  </a>
                </div>
              </div>
              <div>
                <div className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
                  Social proof
                </div>
                <p className="mt-2 text-sm leading-7 text-sand-100/72">
                  4.7 stars from 683 Google reviews
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="reveal rounded-[1.75rem] border border-white/10 bg-white/8 p-6 shadow-soft backdrop-blur sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-bold text-white/80">
                Name
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-sm font-medium text-white placeholder:text-white/35 focus:border-gold"
                />
              </label>
              <label className="space-y-2 text-sm font-bold text-white/80">
                Phone
                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="(519) 569-8484"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-sm font-medium text-white placeholder:text-white/35 focus:border-gold"
                />
              </label>
              <label className="space-y-2 text-sm font-bold text-white/80 sm:col-span-2">
                Email
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-sm font-medium text-white placeholder:text-white/35 focus:border-gold"
                />
              </label>
              <label className="space-y-2 text-sm font-bold text-white/80">
                Service
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-sm font-medium text-white focus:border-gold"
                >
                  <option>Haircut & fade</option>
                  <option>Haircut & beard</option>
                  <option>Kids cut</option>
                  <option>Lineup / cleanup</option>
                </select>
              </label>
              <label className="space-y-2 text-sm font-bold text-white/80">
                Preferred barber
                <select
                  name="barber"
                  value={form.barber}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-sm font-medium text-white focus:border-gold"
                >
                  <option>No preference</option>
                  <option>Khalil</option>
                  <option>Ahmed</option>
                  <option>Sheelan</option>
                  <option>Mustafa</option>
                  <option>Ayden</option>
                </select>
              </label>
              <label className="space-y-2 text-sm font-bold text-white/80 sm:col-span-2">
                Message
                <textarea
                  required
                  name="details"
                  rows="5"
                  placeholder="Ask about services, mention your preferred look, or leave any notes for the team."
                  value={form.details}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-sm font-medium text-white placeholder:text-white/35 focus:border-gold"
                />
              </label>
            </div>

            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-6 text-sand-100/62">
                Submitting opens a prefilled email so your message is ready to send right away.
              </p>
              <button type="submit" className="btn-primary rounded-full">
                Send Message
              </button>
            </div>

            {submitted ? (
              <div className="mt-4 rounded-2xl border border-gold/20 bg-gold/10 px-4 py-3 text-sm font-semibold text-white">
                Your message is ready to send from your email app.
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
