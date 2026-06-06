"use client";

import { FormEvent, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Get matched",
    description:
      "We pair you with a local restaurant that fits your vibe.",
  },
  {
    number: "02",
    title: "Visit & post",
    description:
      "Enjoy the experience, share it honestly with your audience.",
  },
  {
    number: "03",
    title: "Earn perks",
    description:
      "Get comped meals, discounts, and recurring opportunities.",
  },
];

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white">
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-between px-6 py-8 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between border-b border-white/10 pb-6 text-sm uppercase tracking-[0.28em] text-white/60">
          <span>PostPerk</span>
          <span>Cohort 1 • Invite Only</span>
        </div>

        <div className="grid flex-1 items-center gap-16 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24">
          <div className="max-w-3xl">
            <p className="mb-6 text-sm uppercase tracking-[0.32em] text-[#E8FF47]">
              South Florida&apos;s creator dining circle
            </p>
            <h1 className="max-w-4xl text-5xl font-bold tracking-[-0.04em] text-white sm:text-6xl lg:text-8xl">
              Eat Well. Post Honestly. Get Rewarded.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-white/70 sm:text-xl">
              PostPerk connects local restaurants with real creators. Exclusive
              perks for authentic posts.
            </p>
            <a
              href="#signup"
              className="mt-10 inline-flex items-center justify-center rounded-full bg-[#E8FF47] px-7 py-3 text-sm font-medium uppercase tracking-[0.18em] text-black transition hover:opacity-90"
            >
              Request an Invite
            </a>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/4 p-8 backdrop-blur-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-white/45">
              Limited Access
            </p>
            <div className="mt-8 space-y-8">
              <div>
                <p className="text-5xl font-bold tracking-[-0.05em] text-[#E8FF47]">
                  Real local reach
                </p>
                <p className="mt-3 text-base leading-7 text-white/70">
                  Thoughtful partnerships between neighborhood restaurants and
                  creators with actual community trust.
                </p>
              </div>
              <div className="grid gap-5 border-t border-white/10 pt-8 text-sm text-white/60 sm:grid-cols-2">
                <div>
                  <p className="text-white">Creators</p>
                  <p className="mt-2 leading-6">
                    Curated invites, recurring restaurant opportunities, and
                    perks worth sharing.
                  </p>
                </div>
                <div>
                  <p className="text-white">Restaurants</p>
                  <p className="mt-2 leading-6">
                    Honest social proof from locals, without paying for generic
                    ads.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#E8FF47]">
                How it works
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-white sm:text-5xl">
                Simple, curated, and built to feel organic.
              </h2>
            </div>
            <p className="max-w-md text-base leading-7 text-white/60">
              We keep the process tight so every collaboration feels premium,
              personal, and worth posting about.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-[1.75rem] border border-white/10 bg-white/4 p-7"
              >
                <p className="text-sm uppercase tracking-[0.24em] text-[#E8FF47]">
                  {step.number}
                </p>
                <h3 className="mt-8 text-2xl font-bold tracking-[-0.03em] text-white">
                  {step.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-white/65">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/4 p-8 sm:p-10">
            <p className="text-sm uppercase tracking-[0.3em] text-[#E8FF47]">
              For Creators
            </p>
            <h3 className="mt-6 text-3xl font-bold tracking-[-0.04em] text-white">
              Build real relationships with local spots.
            </h3>
            <p className="mt-4 max-w-lg text-base leading-7 text-white/65">
              Get exclusive access before anyone else, and create honest content
              around places you&apos;d actually want to recommend.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-[#111111] p-8 sm:p-10">
            <p className="text-sm uppercase tracking-[0.3em] text-[#E8FF47]">
              For Restaurants
            </p>
            <h3 className="mt-6 text-3xl font-bold tracking-[-0.04em] text-white">
              Real posts from real locals.
            </h3>
            <p className="mt-4 max-w-lg text-base leading-7 text-white/65">
              No ad spend. Just authentic word of mouth from nearby creators who
              fit your atmosphere and audience.
            </p>
          </div>
        </div>
      </section>

      <section
        id="signup"
        className="border-t border-white/10 px-6 py-24 sm:px-10 lg:px-16"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#E8FF47]">
              Request access
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-white sm:text-5xl">
              Join the list for our first invite-only cohort.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/65">
              We&apos;re opening access selectively to creators and restaurants who
              care about quality, fit, and authentic experiences.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white px-6 py-7 text-black shadow-2xl shadow-[#E8FF47]/5 sm:px-8 sm:py-9">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="text-sm font-medium text-black/70">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-[#F5F5F0] px-4 py-3 outline-none transition focus:border-black"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-black/70">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-[#F5F5F0] px-4 py-3 outline-none transition focus:border-black"
                />
              </div>
              <div>
                <label htmlFor="instagram" className="text-sm font-medium text-black/70">
                  Instagram handle
                </label>
                <input
                  id="instagram"
                  name="instagram"
                  type="text"
                  required
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-[#F5F5F0] px-4 py-3 outline-none transition focus:border-black"
                  placeholder="@yourhandle"
                />
              </div>
              <div>
                <label htmlFor="role" className="text-sm font-medium text-black/70">
                  Are you a Creator or Restaurant?
                </label>
                <select
                  id="role"
                  name="role"
                  required
                  defaultValue=""
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-[#F5F5F0] px-4 py-3 outline-none transition focus:border-black"
                >
                  <option value="" disabled>
                    Select one
                  </option>
                  <option value="creator">Creator</option>
                  <option value="restaurant">Restaurant</option>
                </select>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#0A0A0A] px-5 py-3 text-sm font-medium uppercase tracking-[0.18em] text-[#E8FF47] transition hover:opacity-90"
              >
                Request Invite
              </button>

              {submitted ?
                <p className="rounded-2xl bg-[#E8FF47]/25 px-4 py-3 text-sm text-black">
                  You&apos;re on the list. We&apos;ll be in touch soon.
                </p>
              : null}
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/45 sm:px-10 lg:px-16">
        PostPerk © 2026 · Invite Only · South Florida
      </footer>
    </main>
  );
}
