import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Download } from 'lucide-react';
import { PLACEHOLDER_IMAGES, RESOURCES_DATA } from '../content/data';
import { AnimatedH3, RevealSection } from '../components/MotionPrimitives';

const BLOG_POSTS = [
  {
    category: 'Youth & Policy',
    title: 'Putting young Nigerians at the centre of the National Youth Policy 2027-2031',
    image: PLACEHOLDER_IMAGES.pillarCitizenship,
    href: '#blog-national-youth-policy',
  },
  {
    category: 'Decent Work',
    title: 'What 2,149 young Nigerians told us about their rights at work',
    image: PLACEHOLDER_IMAGES.pillarEmployment,
    href: '#blog-beyond-awareness',
  },
  {
    category: 'Leadership',
    title: 'Inside the Youth Activators Lab: building community changemakers',
    image: PLACEHOLDER_IMAGES.pillarEducation,
    href: '#blog-youth-activators-lab',
  },
  {
    category: 'Climate Action',
    title: 'Local Adaptation Plans of Action in Ondo, Enugu and Kaduna states',
    image: PLACEHOLDER_IMAGES.storyNetwork,
    href: '#blog-climate-lapa',
  },
];

export function ResourcesPage() {
  const [blogOffset, setBlogOffset] = useState(0);
  const visibleBlogs = [
    BLOG_POSTS[blogOffset % BLOG_POSTS.length],
    BLOG_POSTS[(blogOffset + 1) % BLOG_POSTS.length],
    BLOG_POSTS[(blogOffset + 2) % BLOG_POSTS.length],
  ];

  return (
    <div>
      {/* 1. Page Hero */}
      <section className="bg-[#F0F7F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1B6B3A]">
            RESOURCES
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            Research, guides and updates from our work with young Nigerians.
          </h1>
        </div>
      </section>

      {/* 2. Featured Research Highlight — Open editorial book-cover layout */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-5">
              {/* 3D Report Book Mockup */}
              <div className="relative mx-auto w-full max-w-xs sm:max-w-sm">
                <div
                  className="absolute -bottom-3 left-4 right-2 h-6 rounded-full bg-black/20 blur-md"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-r-lg rounded-l-sm shadow-[16px_20px_35px_rgba(0,0,0,0.22)] ring-1 ring-black/10 transition-transform duration-300 hover:-translate-y-1">
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-white/20 to-transparent"
                    aria-hidden="true"
                  />
                  <img
                    src={PLACEHOLDER_IMAGES.beyondAwarenessCover}
                    alt="Beyond Awareness report mockup"
                    className="block w-full object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#1B6B3A]">
                {RESOURCES_DATA.featured.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                {RESOURCES_DATA.featured.title}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
                {RESOURCES_DATA.featured.description}
              </p>
              <p className="mt-3 text-xs font-medium text-gray-500">
                {RESOURCES_DATA.featured.statsPlaceholder}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="#download-beyond-awareness"
                  className="inline-flex items-center gap-2 border-b-2 border-[#1B6B3A] pb-1 text-sm font-bold text-gray-900 transition hover:text-[#1B6B3A]"
                >
                  <span>Download the report</span>
                  <Download className="h-4 w-4" />
                </a>
                <a
                  href="#summary-beyond-awareness"
                  className="inline-flex items-center gap-2 border-b-2 border-gray-300 pb-1 text-sm font-semibold text-gray-700 transition hover:border-[#1B6B3A] hover:text-[#1B6B3A]"
                >
                  <span>Read the summary</span>
                  <BookOpen className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Guides for Young Workers — Tall publication cover grid */}
      <section className="bg-[#F0F7F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Guides for young workers
          </h2>
          <RevealSection className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {RESOURCES_DATA.guides.map((guide) => (
              <div key={guide.title} className="group flex flex-col">
                <a
                  href={guide.href}
                  className="relative block aspect-[3/4] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition group-hover:-translate-y-0.5 group-hover:shadow-md"
                >
                  <img
                    src={guide.image}
                    alt={guide.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </a>

                <div className="mt-3.5">
                  <AnimatedH3 text={guide.title} className="text-base text-gray-900" />
                  <a
                    href={guide.href}
                    className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-[#1B6B3A] transition hover:text-[#14532D]"
                  >
                    <span>Download resource</span>
                    <Download className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </RevealSection>
        </div>
      </section>

      {/* 4. Policy Briefs & National Reports */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Policy Briefs &amp; Reports
          </h2>
          <RevealSection className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                title: 'A Gap Analysis and Forward Agenda',
                description:
                  'Examining key policy and implementation gaps affecting young Nigerians and setting out a forward agenda for youth-centred action.',
                href: 'https://nigerianyouthsdgs.org/wp-content/uploads/2026/03/A-Gap-Analysis-and-Forward-Agenda.pdf',
              },
              {
                title: '2025 Youth Lens Report on SDGs Progress in Nigeria',
                description:
                  "Young people's assessment of Nigeria's progress across the Sustainable Development Goals, grounded in youth-led evidence.",
                href: 'https://nigerianyouthsdgs.org/wp-content/uploads/2025/10/2025-Youth-Lens-Report-on-SDGs-Progress-in-Nigeriapdf.pdf',
              },
            ].map((report) => (
              <div
                key={report.title}
                className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-[#F0F7F2]/50 p-6 shadow-sm"
              >
                <div>
                  <AnimatedH3 text={report.title} className="text-gray-900" />
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {report.description}
                  </p>
                </div>
                <div className="mt-5">
                  <a
                    href={report.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B6B3A] hover:text-[#14532D]"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                </div>
              </div>
            ))}
          </RevealSection>
        </div>
      </section>

      {/* 5. Our Latest Blogs */}
      <section className="bg-[#F6F8F3] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Our Latest Blogs
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous blogs"
                onClick={() =>
                  setBlogOffset((prev) => (prev === 0 ? BLOG_POSTS.length - 1 : prev - 1))
                }
                className="inline-flex h-9 w-9 items-center justify-center border border-gray-300 bg-white text-gray-700 transition hover:bg-gray-100"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next blogs"
                onClick={() => setBlogOffset((prev) => (prev + 1) % BLOG_POSTS.length)}
                className="inline-flex h-9 w-9 items-center justify-center bg-gray-900 text-white transition hover:bg-gray-800"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <RevealSection className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleBlogs.map((post) => (
              <div
                key={post.title}
                className="flex flex-col overflow-hidden bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-48 w-full object-cover"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-gray-500">{post.category}</p>
                    <AnimatedH3 text={post.title} className="mt-2 text-base text-gray-900" />
                  </div>
                  <div className="mt-5">
                    <a
                      href={post.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-900 underline underline-offset-4 hover:text-[#1B6B3A]"
                    >
                      Read Blog <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </RevealSection>
        </div>
      </section>

      {/* 6. Other Resources Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {RESOURCES_DATA.otherResources.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1B6B3A]">
                    {item.eyebrow}
                  </p>
                  <AnimatedH3 text={item.title} className="mt-2 text-gray-900" />
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6">
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B3A] hover:text-[#14532D]"
                  >
                    {item.cta} <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
