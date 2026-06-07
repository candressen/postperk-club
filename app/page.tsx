"use client";

import { FormEvent, useState } from "react";

import { supabase } from "@/lib/supabase";

type Status = "idle" | "loading" | "sent" | "error";

const restaurantSteps = [
  "Offer a thoughtful perk or discount to approved PostPerk Club creators.",
  "Welcome vetted local creators who fit your vibe and audience.",
  "Get authentic posts, stories, and word-of-mouth from real visits.",
  "Build awareness and bring in new diners without betting everything on paid ads.",
];

const creatorSteps = [
  "Get access to invite-only restaurant perks at independent Miami spots.",
  "Discover places worth sharing before everyone else finds them.",
  "Post honestly in your own voice, with no forced script.",
  "Help local restaurants stay visible, relevant, and busy.",
];

const numbers = [
  {
    value: "50%",
    text: "of independent restaurants posted lower profits in 2024, despite raising prices.",
  },
  {
    value: "34%",
    text: "increase in food costs over 6 years, with rent climbing alongside it.",
  },
  {
    value: "55%",
    text: "of new restaurant openings in 2026 are backed by private equity or established groups.",
  },
];

export default function Home() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const handle = String(formData.get("instagram") ?? "").trim();
    const role = String(formData.get("role") ?? "").trim();

    const { error } = await supabase.from("postperk_waitlist").insert([
      {
        name,
        email,
        instagram_handle: handle,
        type: role,
      },
    ]);

    if (error) {
      setStatus("error");
      return;
    }

    setStatus("sent");
    event.currentTarget.reset();
  };

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white">
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-between px-6 py-8 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between border-b border-white/10 pb-6 text-sm uppercase tracking-[0.28em] text-white/60">
          <span>PostPerk Club</span>
          <span>Cohort 1 • Invite Only</span>
        </div>

        <div className="grid flex-1 items-center gap-16 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <div className="max-w-4xl">
            <p className="mb-6 text-sm uppercase tracking-[0.32em] text-[#E8FF47]">
              Miami&apos;s independent restaurant club
            </p>
            <h1 className="max-w-5xl text-5xl font-bold tracking-[-0.04em] text-white sm:text-6xl lg:text-8xl">
              The Restaurants That Make Miami Miami Are Fighting to Survive.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
              PostPerk Club connects independent Miami restaurants with local creators who actually care about the food scene. We exist to help neighborhood spots earn attention, bring in diners, and keep their doors open.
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
              Why we&apos;re doing this
            </p>
            <p className="mt-8 text-2xl font-bold tracking-[-0.04em] text-white sm:text-3xl">
              The restaurants closing in Miami weren&apos;t bad. They were beloved.
            </p>
            <p className="mt-4 text-base leading-7 text-white/70">
              They closed because rent doubled, the neighborhood changed, and corporate restaurant groups moved in right behind them.
            </p>
            <div className="mt-8 grid gap-5 border-t border-white/10 pt-8 text-sm text-white/60 sm:grid-cols-3">
              {numbers.map((item) => (
                <div key={item.value}>
                  <p className="text-4xl font-bold text-[#E8FF47]">{item.value}</p>
                  <p className="mt-2 leading-6">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#E8FF47]">
                The real problem
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-white sm:text-5xl">
                Independent operators are fighting on unequal terms.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-7 text-white/65">
              <p>
                The new openings come with marketing budgets, brand agencies, social media teams, and influencer deals already lined up. The person who&apos;s been cooking your favorite Cuban food for 20 years has Instagram and a prayer.
              </p>
              <p>
                PostPerk Club is our small, practical response. We&apos;re building a Miami-based network where independent restaurants offer thoughtful perks, local creators show up, experience the place honestly, and share it with the audiences who trust them.
              </p>
              <p>
                Not fake hype. Not another expensive ad buy. Just real people helping real restaurants get seen.
              </p>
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
                A fair exchange between local businesses and local voices.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-white/60">
              It&apos;s simple: restaurants offer a perk, creators show up and share the experience if they genuinely enjoy it. No corporate campaign language. No fake endorsements.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-white/10 bg-white/4 p-8 sm:p-10">
              <p className="text-sm uppercase tracking-[0.3em] text-[#E8FF47]">
                For Restaurants
              </p>
              <ul className="mt-6 space-y-4 text-base leading-7 text-white/70">
                {restaurantSteps.map((step) => (
                  <li key={step} className="flex gap-3">
                    <span className="mt-1 text-[#E8FF47]">•</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-[#111111] p-8 sm:p-10">
              <p className="text-sm uppercase tracking-[0.3em] text-[#E8FF47]">
                For Creators
              </p>
              <ul className="mt-6 space-y-4 text-base leading-7 text-white/70">
                {creatorSteps.map((step) => (
                  <li key={step} className="flex gap-3">
                    <span className="mt-1 text-[#E8FF47]">•</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/4 p-8 sm:p-10">
            <p className="text-sm uppercase tracking-[0.3em] text-[#E8FF47]">
              Why this works
            </p>
            <p className="mt-4 max-w-5xl text-base leading-8 text-white/65 sm:text-lg">
              People trust people more than ads. When someone discovers a restaurant through a creator they already follow, it feels personal, not purchased. That kind of attention lands differently, especially for independent spots that don&apos;t have giant marketing budgets. PostPerk Club helps restaurants earn real visibility through real experiences, which is exactly what local food culture deserves.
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
              Request an Invite
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-white sm:text-5xl">
              Support the places that make Miami Miami.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/65">
              PostPerk Club is for people who want to do more than talk about supporting local restaurants. If you&apos;re an independent restaurant or a Miami creator who genuinely cares about the city&apos;s food culture, request an invite and we&apos;ll see if this first cohort is a fit.
            </p>
            <p className="mt-6 max-w-lg text-sm leading-6 text-white/45">
              PostPerk Club is currently invite-only. Cohort 1 is limited to 10 restaurants and 30 creators in Miami. Not every request will be accepted, but every submission will be reviewed carefully.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white px-6 py-7 text-black shadow-2xl shadow-[#E8FF47]/5 sm:px-8 sm:py-9">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="text-sm font-medium text-black/70">
                  Full Name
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
                  Email Address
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
                  Instagram Handle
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
                  I&apos;m Applying As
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
                  <option value="restaurant">Restaurant</option>
                  <option value="creator">Creator</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#0A0A0A] px-5 py-3 text-sm font-medium uppercase tracking-[0.18em] text-[#E8FF47] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? "Submitting..." : "Request My Invite"}
              </button>

              {status === "sent" ? (
                <p className="rounded-2xl bg-[#E8FF47]/25 px-4 py-3 text-sm text-black">
                  Thanks for reaching out. We&apos;re reviewing applications for our first PostPerk Club cohort now. If it feels like a fit, we&apos;ll be in touch soon.
                </p>
              ) : null}

              {status === "error" ? (
                <p className="rounded-2xl bg-red-100 px-4 py-3 text-sm text-red-700">
                  Something went wrong while saving your request. Please try again.
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/45 sm:px-10 lg:px-16">
        PostPerk Club © 2026 · Invite Only · Miami
      </footer>
    </main>
  );
}
