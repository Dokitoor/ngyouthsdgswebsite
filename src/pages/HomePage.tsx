import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Download,
  Users,
} from 'lucide-react';
import { HOME_DATA, PARTNERS, PLACEHOLDER_IMAGES } from '../content/data';
import { useRouter } from '../lib/router';
import { NigeriaMap } from '../components/NigeriaMap';
import { AnimatedH3, CountUpNumber, RevealSection } from '../components/MotionPrimitives';

export function HomePage() {
  const { navigate } = useRouter();
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const activeTestimonial = HOME_DATA.testimonials[testimonialIdx];

  return (
    <div>
      {/* 1. Hero Section — Full-bleed photo with dark gradient overlay matching Figma */}
      <section className="relative isolate overflow-hidden bg-gray-900">
        <img
          src={PLACEHOLDER_IMAGES.heroTeam}
          alt="Young people at an NGYouthSDGs programme"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-gray-950/90 via-gray-950/70 to-gray-900/40"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300 ring-1 ring-white/20 backdrop-blur-sm">
              {HOME_DATA.hero.eyebrow}
            </span>
            <h1 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              {HOME_DATA.hero.headlineStart}
              <span className="text-[#22C55E]">{HOME_DATA.hero.headlineHighlight}</span>
              {HOME_DATA.hero.headlineEnd}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-200 sm:text-lg">
              {HOME_DATA.hero.subheadline}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/what-we-do"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/what-we-do');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#1B6B3A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14532D]"
              >
                {HOME_DATA.hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/get-involved"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/get-involved');
                }}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-100"
              >
                {HOME_DATA.hero.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What We Do (Pillars Overview) — 3-card layout matching reference */}
      <section className="bg-[#F6F8F3] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0A2E26] ring-1 ring-gray-200">
                What we do
              </span>
              <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0A2E26] sm:text-4xl">
                What We Do
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-gray-600 sm:text-base">
              Three areas of work, one goal: young Nigerians who can learn, earn and lead.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOME_DATA.pillars.map((pillar, idx) => {
              const Icon = idx === 0 ? BookOpen : idx === 1 ? Briefcase : Users;
              const isWhite = idx === 0;
              const isLime = idx === 1;
              const isDark = idx === 2;

              return (
                <div
                  key={pillar.id}
                  className={`flex flex-col justify-between rounded-3xl p-7 transition hover:-translate-y-0.5 ${
                    isWhite
                      ? 'bg-white text-[#0A2E26] ring-1 ring-gray-200/80'
                      : isLime
                        ? 'bg-[#A3F063] text-[#0A2E26]'
                        : 'bg-[#0A2E26] text-white'
                  }`}
                >
                  <div>
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                        isDark ? 'bg-white/10 text-[#A3F063]' : 'bg-[#0A2E26]/5 text-[#0A2E26]'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <AnimatedH3 text={pillar.title} className="mt-8 leading-snug" />
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}
                    >
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-8">
                    <a
                      href={`/what-we-do#${pillar.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/what-we-do#${pillar.id}`);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                        isWhite
                          ? 'bg-[#F6F8F3] text-[#0A2E26] hover:bg-gray-200'
                          : isLime
                            ? 'bg-[#8CE04B] text-[#0A2E26] hover:bg-[#7AD438]'
                            : 'bg-white/15 text-white hover:bg-white/25'
                      }`}
                    >
                      Explore More <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. How We Work (Methodology) — Brand green section with 3 tall photo cards */}
      <section className="bg-[#1B6B3A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            {/* Left column */}
            <div className="flex flex-col justify-between lg:col-span-4">
              <div>
                <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-100">
                  {HOME_DATA.howWeWork.eyebrow}
                </span>
                <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  {HOME_DATA.howWeWork.headline}
                </h2>
              </div>
              <div className="mt-8 hidden lg:block">
                <ArrowUpRight className="h-10 w-10 text-[#A3F063]" />
              </div>
            </div>

            {/* Right column: 3 tall photo cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-8">
              {HOME_DATA.howWeWork.steps.map((step, idx) => {
                const bgImage =
                  idx === 0
                    ? PLACEHOLDER_IMAGES.pillarEducation
                    : idx === 1
                      ? PLACEHOLDER_IMAGES.pillarEmployment
                      : PLACEHOLDER_IMAGES.pillarCitizenship;

                return (
                  <div
                    key={step.number}
                    className="group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-3xl bg-gray-900 p-5 shadow-md"
                  >
                    <img
                      src={bgImage}
                      alt={step.title}
                      className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-300 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-gray-950/95 via-gray-950/50 to-gray-950/20"
                      aria-hidden="true"
                    />

                    {/* Top number circle */}
                    <div className="relative z-10">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-gray-900">
                        {idx + 1}
                      </span>
                    </div>

                    {/* Bottom content */}
                    <div className="relative z-10">
                      <AnimatedH3 text={step.title} className="text-white" />
                      <p className="mt-2 text-xs leading-relaxed text-gray-200">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Research — Tall left photo card + 3 stacked numbered research rows */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
            {/* Left Tall Card */}
            <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl bg-gray-900 p-7 text-white lg:col-span-4">
              <img
                src={PLACEHOLDER_IMAGES.beyondAwarenessCover}
                alt="Beyond Awareness research cover"
                className="absolute inset-0 h-full w-full object-cover opacity-55"
              />
              <div
                className="absolute inset-0 bg-gray-950/55"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  {HOME_DATA.featuredResearch.eyebrow}
                </p>
                <h2 className="font-display mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">
                  Evidence &amp; Youth Research
                </h2>
              </div>
              <div className="relative z-10 mt-6">
                <a
                  href="/resources"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/resources');
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A3F063] hover:underline"
                >
                  View all resources <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right 3 Stacked Numbered Research Rows */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-8">
              {HOME_DATA.featuredResearches.map((item) => (
                <div
                  key={item.number}
                  className="grid grid-cols-1 items-center gap-4 rounded-3xl bg-[#F3F4F6] p-6 transition hover:bg-[#EBF2ED] sm:grid-cols-12"
                >
                  <div className="sm:col-span-2">
                    <span className="font-display text-5xl font-light leading-none text-[#1B6B3A] sm:text-6xl">
                      {item.number}
                    </span>
                  </div>
                  <div className="sm:col-span-4">
                    <AnimatedH3 text={item.title} className="leading-snug text-gray-900" />
                  </div>
                  <div className="sm:col-span-6">
                    <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">
                      {item.description}
                    </p>
                    <a
                      href={item.url}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      onClick={(e) => {
                        if (!item.external) {
                          e.preventDefault();
                          navigate('/resources');
                        }
                      }}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B6B3A] hover:text-[#14532D]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download report
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. What We're Working On Now — Full-bleed edge-to-edge background section */}
      <section className="relative isolate overflow-hidden bg-gray-900">
        <img
          src={PLACEHOLDER_IMAGES.pillarCitizenship}
          alt="Youth Voice Naija researchers gathering young people's views"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-60"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-gray-950/90 via-gray-950/45 to-gray-950/30"
          aria-hidden="true"
        />

        <div className="mx-auto flex min-h-[460px] max-w-7xl flex-col justify-between px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-200 backdrop-blur-sm">
              {HOME_DATA.workingOnNow.eyebrow}
            </span>
          </div>

          <div className="mt-20 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                {HOME_DATA.workingOnNow.title}
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-6">
              <p className="text-sm leading-relaxed text-gray-200 sm:text-base">
                {HOME_DATA.workingOnNow.body}
              </p>
              <div className="mt-6">
                <a
                  href="/what-we-do#active-citizenship"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/what-we-do#active-citizenship');
                  }}
                  className="inline-flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-emerald-50"
                >
                  <span>{HOME_DATA.workingOnNow.cta}</span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gray-900 text-white">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonial ("What our Stakeholders are saying") */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center rounded-md border border-dashed border-emerald-300 bg-[#F0F7F2] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1B6B3A]">
              {HOME_DATA.testimonial.eyebrow}
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              What our Stakeholders are saying
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
              Real stories from young Nigerians, state coordinators, and partners working with us
              across the country.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 md:grid-cols-12">
            {/* Left Portrait Card */}
            <div className="md:col-span-5">
              <div className="relative mx-auto max-w-xs">
                <div
                  className="absolute -bottom-2.5 left-3 right-3 h-full rounded-3xl bg-gray-200/80"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-gray-100 shadow-sm">
                  <img
                    src={activeTestimonial.image}
                    alt={activeTestimonial.name}
                    className="h-80 w-full object-cover object-top sm:h-96"
                  />
                </div>
              </div>
            </div>

            {/* Right Quote & Controls */}
            <div className="md:col-span-7">
              <blockquote className="text-lg leading-relaxed text-gray-800 sm:text-xl">
                {activeTestimonial.quote}
              </blockquote>

              <div className="mt-6 border-l-2 border-[#A3F063] pl-4">
                <p className="font-display text-base font-bold text-gray-900">
                  {activeTestimonial.name}
                </p>
                <p className="text-xs text-gray-500">{activeTestimonial.role}</p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setTestimonialIdx((prev) =>
                        prev === 0 ? HOME_DATA.testimonials.length - 1 : prev - 1
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-gray-700 transition hover:bg-gray-300"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() =>
                      setTestimonialIdx((prev) => (prev + 1) % HOME_DATA.testimonials.length)
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1B6B3A] text-white transition hover:bg-[#14532D]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5 rounded-full bg-[#F0F7F2] px-3 py-1.5">
                  {HOME_DATA.testimonials.map((t, i) => (
                    <button
                      key={t.name + i}
                      type="button"
                      aria-label={`Show testimonial ${i + 1}`}
                      onClick={() => setTestimonialIdx(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === testimonialIdx ? 'w-5 bg-[#1B6B3A]' : 'w-2 bg-emerald-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. National Reach & Interactive Map ("Across Nigeria") — Centered layout */}
      <section className="bg-[#F6F8F3] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              {HOME_DATA.acrossNigeria.title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-gray-600 sm:text-base">
              {HOME_DATA.acrossNigeria.eyebrow} — tap any state on the map to connect with our
              local coordinator.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-3xl">
            <NigeriaMap />
          </div>

          <RevealSection className="mt-12 grid grid-cols-2 gap-6 border-t border-gray-200/80 pt-10 text-center md:grid-cols-4">
            {HOME_DATA.acrossNigeria.metrics.map((metric) => (
              <div key={metric.value} className="px-2">
                <p className="font-display text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  <CountUpNumber value={metric.value} />
                </p>
                <p className="mt-1.5 text-xs font-medium leading-relaxed text-gray-600">
                  {metric.label}
                </p>
              </div>
            ))}
          </RevealSection>
        </div>
      </section>

      {/* 8. Audience Pathways ("Are you with us?") — Brand deep forest green background */}
      <section className="bg-[#0A2E26] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-[#A3F063]" />
                Are you with us?
              </div>
              <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Choose the way in that fits you.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-emerald-100/80 sm:text-base">
                Whether you are a young Nigerian looking to lead, an organisation seeking a
                state-by-state partner, or a funder backing youth-led change.
              </p>

              <div className="mt-8 space-y-3">
                {HOME_DATA.pathways.map((item) => (
                  <a
                    key={item.title}
                    href={`/get-involved${item.hash}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/get-involved${item.hash}`);
                    }}
                    className="group flex items-center justify-between rounded-2xl bg-white/10 p-4 transition hover:bg-white/15"
                  >
                    <div>
                      <h3 className="font-display text-base font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-emerald-100/75">{item.description}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#A3F063] px-4 py-2 text-xs font-semibold text-[#0A2E26] transition group-hover:bg-[#8CE04B]">
                      {item.cta} <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right Column: Uncased Community Visual */}
            <div className="lg:col-span-6">
              <div
                className="relative flex min-h-[340px] flex-col justify-between p-6"
                style={{
                  backgroundImage: 'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              >
                <div className="flex items-center justify-between">
                  <img
                    src={PLACEHOLDER_IMAGES.teamJoshua}
                    alt="NGYouthSDGs community member"
                    className="h-14 w-14 rounded-2xl object-cover shadow-lg"
                  />
                  <span className="rounded-xl bg-[#1B6B3A] px-3 py-1.5 text-xs font-bold text-white shadow">
                    36 States + FCT
                  </span>
                </div>

                <div className="my-6 max-w-sm rounded-2xl bg-[#A3F063] p-4 text-sm font-medium text-[#0A2E26] shadow-lg">
                  &ldquo;Hey! How can I join Youth Activators Lab or connect with my state
                  coordinator?&rdquo;
                </div>

                <div className="flex items-center justify-between">
                  <img
                    src={PLACEHOLDER_IMAGES.teamPrecious}
                    alt="NGYouthSDGs community member"
                    className="h-14 w-14 rounded-2xl object-cover shadow-lg"
                  />
                  <span className="rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-gray-950 shadow">
                    2,000+ Youth Learners
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Partners & Funders Logo Marquee (Left to Right) */}
      <section className="overflow-hidden bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="font-display text-center text-xl font-bold text-gray-900 sm:text-2xl">
            Organisations we&apos;ve worked with
          </h3>
        </div>
        <div className="mt-10 w-full overflow-hidden">
          <div className="animate-marquee-ltr flex items-center gap-6">
            {[...PARTNERS, ...PARTNERS].map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                title={partner.fullName}
                className="flex h-24 w-52 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-gray-50/70 px-5 text-center transition hover:border-emerald-300 hover:bg-[#F0F7F2]"
              >
                <span className="font-display text-sm font-bold text-gray-800 sm:text-base">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
