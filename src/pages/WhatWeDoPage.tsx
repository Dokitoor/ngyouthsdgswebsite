import { ArrowRight, BookOpen, Briefcase, Users } from 'lucide-react';
import { PLACEHOLDER_IMAGES } from '../content/data';
import { useRouter } from '../lib/router';
import { AnimatedH3, RevealSection } from '../components/MotionPrimitives';

export function WhatWeDoPage() {
  const { navigate } = useRouter();

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* 1. Page Hero & Anchor Navigation */}
      <section className="bg-[#F0F7F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1B6B3A]">
            WHAT WE DO
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            Three areas of work, one goal: young Nigerians who can learn, earn and lead.
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              { id: 'education-leadership', label: 'Education and Leadership Development' },
              { id: 'employment-livelihoods', label: 'Employment and Livelihoods' },
              { id: 'active-citizenship', label: 'Active Citizenship' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => jumpTo(tab.id)}
                className="rounded-full border border-emerald-300 bg-white px-4 py-2 text-sm font-semibold text-[#1B6B3A] transition hover:bg-[#1B6B3A] hover:text-white"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Pillar 01: Education and Leadership Development (List Left, Image Right) */}
      <section id="education-leadership" className="scroll-mt-20 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0099E5] text-xs font-bold text-white">
              01
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Education and Leadership Development
            </h2>
            <p className="mt-3 text-base leading-relaxed text-gray-600">
              We build young people&apos;s skills to lead change in their communities: understanding
              the Sustainable Development Goals, organising others and speaking up on the issues
              that affect them.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <RevealSection className="divide-y divide-gray-200 lg:col-span-6">
              <div className="pb-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E0F2FE] text-[#0099E5]">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <AnimatedH3 text="Youth Activators Lab" className="text-gray-900" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                  A leadership programme for young changemakers. Past participants continue as YAL
                  Associates. [Cohort size and next intake]
                </p>
                <a
                  href="/get-involved#young-people"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/get-involved#young-people');
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B3A] hover:text-[#14532D]"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="py-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E0F2FE] text-[#0099E5]">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <AnimatedH3 text="Navigating the SDGs" className="text-gray-900" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                  Our online video course on the Sustainable Development Goals, taken by more than
                  2,000 people.
                </p>
                <a
                  href="/resources"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/resources');
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B3A] hover:text-[#14532D]"
                >
                  Take the course <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="pt-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E0F2FE] text-[#0099E5]">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <AnimatedH3 text="Climate Voices Nigeria Bootcamp" className="text-gray-900" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                  Training young people to lead on climate action in their communities. [Year and
                  reach]
                </p>
                <a
                  href="/get-involved#young-people"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/get-involved#young-people');
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B3A] hover:text-[#14532D]"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </RevealSection>

            <div className="overflow-hidden rounded-3xl bg-[#F0F7F2] p-4 lg:col-span-6">
              <img
                src={PLACEHOLDER_IMAGES.pillarEducation}
                alt="Youth Activators Lab session"
                className="h-80 w-full rounded-2xl object-cover sm:h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pillar 02: Employment and Livelihoods (Image Left, List Right) */}
      <section
        id="employment-livelihoods"
        className="scroll-mt-20 bg-[#F6F8F3] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FF8A22] text-xs font-bold text-white">
              02
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Employment and Livelihoods
            </h2>
            <p className="mt-3 text-base leading-relaxed text-gray-600">
              We help young people find and keep decent work and know their rights at work, and we
              use what they tell us to push for better labour policy.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="overflow-hidden rounded-3xl bg-white p-4 lg:col-span-6">
              <img
                src={PLACEHOLDER_IMAGES.pillarEmployment}
                alt="Decent Work Workshop"
                className="h-80 w-full rounded-2xl object-cover sm:h-96"
              />
            </div>

            <RevealSection className="divide-y divide-gray-200 lg:col-span-6">
              <div className="pb-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFEDD5] text-[#FF8A22]">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <AnimatedH3 text="WorkRights Nigeria" className="text-gray-900" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                  Teaching young people their rights at work, using a curriculum adapted from the
                  ILO&apos;s Work Wise Youth Guide.
                </p>
                <a
                  href="/resources"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/resources');
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B3A] hover:text-[#14532D]"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="py-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFEDD5] text-[#FF8A22]">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <AnimatedH3 text="Decent Work Workshops" className="text-gray-900" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                  Delivered in Lagos, Kano, Enugu and Abuja in partnership with Unifor.
                </p>
                <a
                  href="#decent-work-site"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B3A] hover:text-[#14532D]"
                >
                  Visit the Decent Work site <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="pt-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFEDD5] text-[#FF8A22]">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <AnimatedH3 text="Beyond Awareness" className="text-gray-900" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                  Our national participatory study of 2,149 young Nigerians on workplace rights, with
                  technical comments from the International Labour Organization.
                </p>
                <a
                  href="/resources"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/resources');
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B3A] hover:text-[#14532D]"
                >
                  Download the report <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 4. Pillar 03: Active Citizenship (List Left, Image Right) */}
      <section id="active-citizenship" className="scroll-mt-20 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#22C55E] text-xs font-bold text-white">
              03
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Active Citizenship
            </h2>
            <p className="mt-3 text-base leading-relaxed text-gray-600">
              We help young people take part in governance and hold leaders to account, from their
              local government to national policy.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <RevealSection className="divide-y divide-gray-200 lg:col-span-6">
              <div className="pb-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#1B6B3A]">
                    <Users className="h-4 w-4" />
                  </span>
                  <AnimatedH3 text="Youth Voice Naija" className="text-gray-900" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Youth Researchers gathering young people&apos;s views to shape Nigeria&apos;s
                  National Youth Policy 2027-2031.
                </p>
                <a
                  href="/get-involved#young-people"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/get-involved#young-people');
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B3A] hover:text-[#14532D]"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="py-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#1B6B3A]">
                    <Users className="h-4 w-4" />
                  </span>
                  <AnimatedH3 text="SDG Hero Nigeria" className="text-gray-900" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Recognising and supporting young people taking action on the SDGs in their
                  communities. [One line on how it works]
                </p>
                <a
                  href="/get-involved#young-people"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/get-involved#young-people');
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B3A] hover:text-[#14532D]"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="py-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#1B6B3A]">
                    <Users className="h-4 w-4" />
                  </span>
                  <AnimatedH3 text="Local Adaptation Plans of Action" className="text-gray-900" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Community climate adaptation plans developed for Ondo, Enugu and Kaduna states.
                </p>
                <a
                  href="/resources"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/resources');
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B3A] hover:text-[#14532D]"
                >
                  Download plans <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="pt-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#1B6B3A]">
                    <Users className="h-4 w-4" />
                  </span>
                  <AnimatedH3 text="A youth lens on UN planning" className="text-gray-900" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  We contributed young people&apos;s perspective to the validation of UN
                  Nigeria&apos;s Common Country Analysis.
                </p>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/about');
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B3A] hover:text-[#14532D]"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </RevealSection>

            <div className="overflow-hidden rounded-3xl bg-[#F0F7F2] p-4 lg:col-span-6">
              <img
                src={PLACEHOLDER_IMAGES.pillarCitizenship}
                alt="Youth policy consultation"
                className="h-80 w-full rounded-2xl object-cover sm:h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA Banner */}
      <section className="bg-[#1B6B3A] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
            Want to work with us in one of these areas?
          </h2>
          <a
            href="/get-involved#organisations"
            onClick={(e) => {
              e.preventDefault();
              navigate('/get-involved#organisations');
            }}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1B6B3A] transition hover:bg-emerald-50"
          >
            Partner with us <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
