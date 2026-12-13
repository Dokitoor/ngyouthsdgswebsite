import { useState, type FormEvent } from 'react';
import { CheckCircle2, CreditCard, Heart, Landmark, X } from 'lucide-react';
import { NIGERIA_STATES, PLACEHOLDER_IMAGES, SITE_CONFIG } from '../content/data';
import { AnimatedH3, RevealSection } from '../components/MotionPrimitives';

export function GetInvolvedPage() {
  // Join the network form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [stateId, setStateId] = useState('');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  // Donation state
  const [donateOpen, setDonateOpen] = useState(false);
  const [donationAmount, setDonationAmount] = useState('25000');
  const [donationFreq, setDonationFreq] = useState<'once' | 'monthly'>('monthly');
  const [dedicate, setDedicate] = useState(false);
  const [designation, setDesignation] = useState('Area of Greatest Need');
  const [paymentMethod, setPaymentMethod] = useState<'transfer' | 'card'>('transfer');

  const handleJoinSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!stateId) {
      setFormError('Please select your state.');
      return;
    }
    setFormError('');
    setFormSuccess(true);
  };

  return (
    <div>
      {/* 1. Page Hero */}
      <section className="bg-[#F0F7F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1B6B3A]">
            GET INVOLVED
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            There&apos;s a place for you in this work.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
            Whether you&apos;re a young person, an organisation or a funder, here&apos;s how to
            work with us.
          </p>
        </div>
      </section>

      {/* 2. Section A: For Young People */}
      <section id="young-people" className="scroll-mt-20 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-extrabold text-gray-900 sm:text-3xl">
                For young people
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-600">
                Join a network of young Nigerians in every state. Become a youth champion, take a
                course, or apply for our next programme.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-gray-700">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1B6B3A]" />
                  Join as a youth champion in your state
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1B6B3A]" />
                  Apply to the Youth Activators Lab
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1B6B3A]" />
                  Take the Navigating the SDGs course
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-[#F0F7F2]/60 p-6 shadow-sm sm:p-8 lg:col-span-6">
              <h3 className="font-display text-xl font-bold text-gray-900">Join the network</h3>

              {formSuccess ? (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-white p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#1B6B3A]" />
                  <h4 className="font-display mt-3 text-lg font-bold text-gray-900">
                    Welcome to the network, {fullName}!
                  </h4>
                  <p className="mt-2 text-sm text-gray-600">
                    We&apos;ve received your details and will connect you with your state
                    coordinator shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSuccess(false);
                      setFullName('');
                      setEmail('');
                      setStateId('');
                    }}
                    className="mt-4 text-sm font-semibold text-[#1B6B3A] hover:underline"
                  >
                    Submit another response
                  </button>
                </div>
              ) : (
                <form onSubmit={handleJoinSubmit} className="mt-5 space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="join-fullname"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Full name
                    </label>
                    <input
                      id="join-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#1B6B3A] focus:outline-none focus:ring-1 focus:ring-[#1B6B3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="join-email"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Email address
                    </label>
                    <input
                      id="join-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#1B6B3A] focus:outline-none focus:ring-1 focus:ring-[#1B6B3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="join-state"
                      className="block text-sm font-medium text-gray-700"
                    >
                      State
                    </label>
                    <select
                      id="join-state"
                      value={stateId}
                      onChange={(e) => setStateId(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#1B6B3A] focus:outline-none focus:ring-1 focus:ring-[#1B6B3A]"
                    >
                      <option value="">Select your state</option>
                      {NIGERIA_STATES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {formError && <p className="text-xs font-medium text-rose-600">{formError}</p>}

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#1B6B3A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#14532D]"
                  >
                    Join now
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Section B: For Organisations */}
      <section id="organisations" className="scroll-mt-20 bg-[#F0F7F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold text-gray-900 sm:text-3xl">
              For organisations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600">
              We work with civil society organisations, government, UN agencies and companies. With
              partners in every state, we can take a programme national or go deep in one
              community.
            </p>
          </div>

          <RevealSection className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: 'Research',
                description:
                  'Participatory studies that reach young people across all 36 states and the FCT.',
              },
              {
                title: 'Programmes',
                description:
                  'Delivering training and youth engagement through our state network.',
              },
              {
                title: 'Consultations',
                description:
                  "Bringing young people's views into policy and planning processes.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm"
              >
                <AnimatedH3 text={item.title} className="text-gray-900" />
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.description}</p>
              </div>
            ))}
          </RevealSection>

          <div className="mt-8">
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=Partnership%20Inquiry`}
              className="inline-flex items-center justify-center rounded-xl bg-[#1B6B3A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#14532D]"
            >
              Talk to us about a partnership
            </a>
          </div>
        </div>
      </section>

      {/* 4. Section C: Support Our Work (Donate & Funders) — Full-width edge-to-edge split */}
      <section id="donate" className="scroll-mt-20 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left: Photo + Glassmorphism Campaign Card */}
          <div className="relative flex min-h-[480px] flex-col justify-end p-6 sm:p-12 lg:p-16">
            <img
              src={PLACEHOLDER_IMAGES.pillarCitizenship}
              alt="Young Nigerians at an NGYouthSDGs consultation"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="relative z-10 max-w-md rounded-2xl border border-white/40 bg-white/70 p-6 shadow-xl backdrop-blur-md sm:p-8">
              <img
                src="/images/ngyouthsdgs-logo.png"
                alt="NGYouthSDGs"
                className="h-8 w-auto object-contain"
              />
              <h2 className="font-display mt-4 text-xl font-bold text-gray-900">
                Support our work
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-gray-600 sm:text-sm">
                Your support helps young Nigerians learn, find decent work and take part in the
                decisions that affect them across all 36 states and the FCT.
              </p>
              <p className="mt-3 text-xs text-gray-500">
                Funders: write to{' '}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-[#1B6B3A] underline"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>
          </div>

          {/* Right: White Interactive Donation Form */}
          <div className="flex flex-col justify-center bg-white p-6 sm:p-12 lg:p-16">
            <div className="mx-auto w-full max-w-md">
              {/* One-Off / Monthly Pill Toggle */}
              <div className="flex justify-center">
                <div className="inline-flex rounded-full border border-[#1B6B3A] p-0.5">
                  <button
                    type="button"
                    onClick={() => setDonationFreq('once')}
                    className={`rounded-full px-5 py-1.5 text-xs font-semibold transition ${
                      donationFreq === 'once'
                        ? 'bg-[#1B6B3A] text-white'
                        : 'text-gray-700 hover:text-[#1B6B3A]'
                    }`}
                  >
                    One-Off
                  </button>
                  <button
                    type="button"
                    onClick={() => setDonationFreq('monthly')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-5 py-1.5 text-xs font-semibold transition ${
                      donationFreq === 'monthly'
                        ? 'bg-[#1B6B3A] text-white'
                        : 'text-gray-700 hover:text-[#1B6B3A]'
                    }`}
                  >
                    <span>Monthly</span>
                    <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                  </button>
                </div>
              </div>

              {/* 3x2 Amount Grid */}
              <div className="mt-6 grid grid-cols-3 gap-2.5">
                {[
                  { value: '10000', label: '₦10k' },
                  { value: '25000', label: '₦25k' },
                  { value: '50000', label: '₦50k' },
                  { value: '100000', label: '₦100k' },
                  { value: '250000', label: '₦250k' },
                  { value: '500000', label: '₦500k' },
                ].map((tier) => {
                  const selected = donationAmount === tier.value;
                  return (
                    <button
                      key={tier.value}
                      type="button"
                      onClick={() => setDonationAmount(tier.value)}
                      className={`rounded-lg border py-2.5 text-sm font-semibold transition ${
                        selected
                          ? 'border-[#1B6B3A] bg-[#F0F7F2] text-[#1B6B3A]'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>

              {/* Custom Amount Input */}
              <div className="mt-4 flex items-center rounded-lg border border-gray-300 px-3.5 py-2.5 focus-within:border-[#1B6B3A] focus-within:ring-1 focus-within:ring-[#1B6B3A]">
                <span className="text-sm font-semibold text-gray-500">₦</span>
                <input
                  type="number"
                  aria-label="Custom donation amount"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                  className="ml-2 w-full bg-transparent text-lg font-bold text-gray-900 focus:outline-none"
                />
                <span className="text-xs font-semibold text-gray-500">NGN</span>
              </div>

              {/* Dedicate & Designate */}
              <label className="mt-4 flex items-center gap-2 text-xs text-gray-700">
                <input
                  type="checkbox"
                  checked={dedicate}
                  onChange={(e) => setDedicate(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-[#1B6B3A] focus:ring-[#1B6B3A]"
                />
                <span>Dedicate this donation</span>
              </label>

              <div className="mt-3 flex items-center gap-2 text-xs text-gray-600">
                <span>Designate to</span>
                <select
                  aria-label="Designate donation to"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  className="border-b border-gray-300 bg-transparent py-0.5 font-semibold text-gray-900 focus:border-[#1B6B3A] focus:outline-none"
                >
                  <option>Area of Greatest Need</option>
                  <option>Education &amp; Leadership</option>
                  <option>Employment &amp; Livelihoods</option>
                  <option>Active Citizenship</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={() => setDonateOpen(true)}
                className="mt-6 w-full rounded-lg bg-[#1B6B3A] py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#14532D]"
              >
                Donate ₦{Number(donationAmount || 0).toLocaleString()}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Modal */}
      {donateOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="donate-modal-title"
        >
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <button
              type="button"
              onClick={() => setDonateOpen(false)}
              aria-label="Close donation modal"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 id="donate-modal-title" className="font-display text-xl font-bold text-gray-900">
              Support NGYouthSDGs
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Choose your preferred payment method below.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('transfer')}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                  paymentMethod === 'transfer'
                    ? 'border-[#1B6B3A] bg-[#F0F7F2] text-[#1B6B3A]'
                    : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Landmark className="h-4 w-4" />
                Bank Transfer
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                  paymentMethod === 'card'
                    ? 'border-[#1B6B3A] bg-[#F0F7F2] text-[#1B6B3A]'
                    : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <CreditCard className="h-4 w-4" />
                Card Payment
              </button>
            </div>

            {paymentMethod === 'transfer' ? (
              <div className="mt-5 space-y-2 rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm">
                <p>
                  <span className="font-semibold text-gray-700">Account Name:</span> Network of
                  Youth for Sustainable Initiative
                </p>
                <p>
                  <span className="font-semibold text-gray-700">Bank:</span> [Bank Name Placeholder]
                </p>
                <p>
                  <span className="font-semibold text-gray-700">Account Number:</span> [0123456789]
                </p>
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
                <p>
                  Paystack / Flutterwave card checkout integration placeholder. Connect your live
                  payment key to accept Naira and international cards.
                </p>
                <button
                  type="button"
                  onClick={() => setDonateOpen(false)}
                  className="mt-4 w-full rounded-xl bg-[#1B6B3A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D]"
                >
                  Proceed to Card Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
