import { useState } from 'react';
import { ArrowRight, Award, Building2, Download, Globe2, ShieldCheck, Target, Trophy } from 'lucide-react';
import { ABOUT_DATA, PLACEHOLDER_IMAGES } from '../content/data';
import { AnimatedH3, RevealSection } from '../components/MotionPrimitives';
import { useRouter } from '../lib/router';

export function AboutPage() {
  const { navigate } = useRouter();
  const [peopleTab, setPeopleTab] = useState<'team' | 'youth-board' | 'advisory-board'>('team');

  const activePeople =
    peopleTab === 'team'
      ? ABOUT_DATA.team
      : peopleTab === 'youth-board'
        ? ABOUT_DATA.youthAdvisoryBoard
        : ABOUT_DATA.advisoryBoardMembers;

  return (
    <div>
      {/* 1. Page Hero */}
      <section className="bg-[#F0F7F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1B6B3A]">
              ABOUT US
            </p>
            <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              A youth-led network making sure young Nigerians are heard where decisions are made.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-600 sm:text-lg">
              NGYouthSDGs, the Network of Youth for Sustainable Initiative, works with young people
              in all 36 states and the FCT on education and leadership, employment and livelihoods,
              and active citizenship.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Our Story */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-extrabold text-gray-900 sm:text-3xl">
                Our story
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-600">
                {ABOUT_DATA.story.paragraph1}
              </p>
              <p className="mt-4 text-base leading-relaxed text-gray-600">
                {ABOUT_DATA.story.paragraph2}
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#F0F7F2]">
                <img
                  src={PLACEHOLDER_IMAGES.storyNetwork}
                  alt="NGYouthSDGs network at work"
                  className="h-72 w-full object-cover sm:h-80"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Beliefs, Mission & Vision — Bento-grid layout */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Top Left: What We Believe */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#F0F7F2] p-8 sm:p-10 lg:col-span-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#1B6B3A]">
                  WHAT WE BELIEVE
                </p>
                <h2 className="font-display mt-3 text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">
                  Nigeria&apos;s challenge is not the absence of ideas. It is the absence of
                  accountable execution.
                </h2>
              </div>
              <div className="mt-8">
                <a
                  href="/what-we-do"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/what-we-do');
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-gray-800"
                >
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Top Right: Photo */}
            <div className="overflow-hidden rounded-3xl lg:col-span-6">
              <img
                src={PLACEHOLDER_IMAGES.pillarCitizenship}
                alt="Young Nigerians in policy consultation"
                className="h-full min-h-[260px] w-full object-cover"
              />
            </div>

            {/* Bottom Left: Photo + Stat Badge */}
            <div className="relative overflow-hidden rounded-3xl lg:col-span-4">
              <img
                src={PLACEHOLDER_IMAGES.pillarEducation}
                alt="Youth Activators Lab"
                className="h-64 w-full object-cover lg:h-full"
              />
              <div className="absolute right-3 top-3 rounded-2xl bg-[#DCFCE7] px-4 py-2.5 text-center shadow-sm">
                <p className="font-display text-lg font-extrabold text-[#1B6B3A]">36 + FCT</p>
                <p className="text-[11px] font-medium text-gray-700">States Reached</p>
              </div>
            </div>

            {/* Bottom Middle: Mission & Vision */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#E8F5E9] p-7 lg:col-span-5">
              <div className="flex items-start justify-between">
                <h3 className="font-display text-xl font-bold text-gray-900">
                  Mission &amp; Vision
                </h3>
                <Target className="h-6 w-6 text-[#1B6B3A]" />
              </div>
              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#1B6B3A]">
                    OUR MISSION
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">
                    {ABOUT_DATA.mission}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#1B6B3A]">
                    OUR VISION
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">
                    {ABOUT_DATA.vision}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Right: Dark Contact Card */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#0A2E26] p-7 text-white lg:col-span-3">
              <div>
                <h3 className="font-display text-xl font-bold">Contact Us</h3>
                <p className="mt-2 text-xs leading-relaxed text-emerald-100/80">
                  Partner with us on research, programmes, or youth consultations in your state.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href="/get-involved"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/get-involved');
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#A3F063] px-4 py-2 text-xs font-semibold text-[#0A2E26] transition hover:bg-[#8CE04B]"
                >
                  Contact Us <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 4. Our People & Governance — Portrait grid with tab switcher */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                Meet our team
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
                The staff, Youth Advisory Board, and Advisory Board guiding NGYouthSDGs across
                Nigeria.
              </p>
            </div>

            {/* Switching Tabs on the Right */}
            <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-[#F0F7F2] p-1.5">
              {[
                { id: 'team', label: 'Team Members' },
                { id: 'youth-board', label: 'Youth Advisory Board' },
                { id: 'advisory-board', label: 'Advisory Board' },
              ].map((tab) => {
                const isActive = peopleTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPeopleTab(tab.id as typeof peopleTab)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      isActive
                        ? 'bg-[#1B6B3A] text-white shadow-sm'
                        : 'text-gray-700 hover:text-[#1B6B3A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <RevealSection className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {activePeople.map((member) => (
              <div key={member.name} className="group">
                <div className="overflow-hidden rounded-2xl bg-gray-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-72 w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                </div>
                <AnimatedH3 text={member.name} className="mt-4 text-gray-900" />
                <p className="mt-0.5 text-sm text-gray-600">{member.role}</p>
              </div>
            ))}
          </RevealSection>
        </div>
      </section>

      {/* 5. Registration, Awards & Policies ("Recognised and registered") */}
      <section className="bg-[#F0F7F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1B6B3A]">
              OUR EXCELLENCE
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Recognised and registered
            </h2>
          </div>

          <RevealSection className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Column: Registrations */}
            <div className="space-y-4 lg:col-span-4">
              {ABOUT_DATA.credentials.map((cred, idx) => {
                const Icon = idx === 0 ? Building2 : idx === 1 ? Globe2 : ShieldCheck;
                return (
                  <div
                    key={cred.title}
                    className="flex min-h-[112px] items-start gap-3.5 border border-gray-200 bg-white p-5 text-gray-900 shadow-sm"
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#1B6B3A]" />
                    <div>
                      <h3 className="font-display text-base font-bold">{cred.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-gray-600">
                        {cred.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Center Column: Uncased Trophy */}
            <div className="flex flex-col items-center justify-center py-4 lg:col-span-4">
              <Trophy className="h-32 w-32 text-[#1B6B3A]" strokeWidth={1.5} />
              <div className="mt-2 h-8 w-28 bg-gray-800" />
            </div>

            {/* Right Column: Awards & Recognitions */}
            <div className="space-y-4 lg:col-span-4">
              {[
                {
                  title: '[Award / Recognition 1]',
                  year: 'Year: [2024]',
                  by: 'Awarded by: [Organisation Name]',
                },
                {
                  title: '[Award / Recognition 2]',
                  year: 'Year: [2023]',
                  by: 'Awarded by: [Organisation Name]',
                },
                {
                  title: '[Award / Recognition 3]',
                  year: 'Year: [2022]',
                  by: 'Awarded by: [Organisation Name]',
                },
              ].map((award) => (
                <div
                  key={award.title}
                  className="flex min-h-[112px] items-start gap-3.5 border border-gray-200 bg-white p-5 text-gray-900 shadow-sm"
                >
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#1B6B3A]" />
                  <div>
                    <h3 className="font-display text-base font-bold">{award.title}</h3>
                    <p className="mt-1 text-xs text-gray-600">{award.year}</p>
                    <p className="text-xs text-gray-500">{award.by}</p>
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>

          <div className="mt-12 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-gray-900">Policies</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {ABOUT_DATA.policies.map((policy) => (
                <a
                  key={policy.title}
                  href={policy.href}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-[#F0F7F2] px-4 py-2.5 text-sm font-semibold text-[#1B6B3A] transition hover:border-emerald-300 hover:bg-emerald-100"
                >
                  <Download className="h-4 w-4" />
                  {policy.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
