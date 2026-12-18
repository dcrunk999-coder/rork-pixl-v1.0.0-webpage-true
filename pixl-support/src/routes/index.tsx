import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, CreditCard, ShieldCheck, UserRound } from "lucide-react";
import type { ReactNode } from "react";

import { PixlWordmark } from "@/components/PixlWordmark";
import { proPlacement } from "@/lib/pro-placement";
import { PRO_BASELINE, PRO_GLYPHS } from "@/lib/pro-wordmark";
import { SiteHeader } from "@/components/SiteHeader";
import { SupportForm } from "@/components/SupportForm";
import { BLADE_PATHS, C, OPENING_PATH, TICKS } from "@/lib/lens-geometry";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: (ctx) =>
    seo(ctx, {
      title: "PIXL Pro Support",
      description:
        "Support for the PIXL Pro app: accounts and sign-in, payments and refunds, PIXL Pro earnings, and privacy.",
    }),
  component: SupportPage,
});

const topics: { id: string; icon: typeof UserRound; title: ReactNode; body: ReactNode }[] = [
  {
    id: "account",
    icon: UserRound,
    title: "Account & Sign-In",
    body: (
      <>
        Sign in with Apple or Google from the PIXL Pro app. To delete your account, open the app's
        Settings and tap <strong className="text-[#E0FBFC]">Delete Account</strong> — everything is
        removed, and Apple or Google access is cancelled with it.
      </>
    ),
  },
  {
    id: "payments",
    icon: CreditCard,
    title: "Payments & Refunds",
    body: (
      <>
        Bookings are charged through Stripe when a PIXL Pro accepts. If a Pro cancels, you are
        refunded in full. For anything else about a charge, email us with the date and amount.
      </>
    ),
  },
  {
    id: "earnings",
    icon: Camera,
    title: (
      <>
        <PixlWordmark variant="gold" className="inline-block h-[0.8em] w-auto align-[-0.03em]" />{" "}
        Pro Earnings
      </>
    ),
    body: (
      <>
        Earnings collect in your PIXL Pro Studio balance and are cashed out to the bank account
        connected through Stripe. A cash out is only marked paid once the money reaches your bank.
      </>
    ),
  },
  {
    id: "privacy",
    icon: ShieldCheck,
    title: "Privacy & Your Data",
    body: (
      <>
        What PIXL Pro collects, why, and how to have it removed is described in our{" "}
        <Link to="/privacy" className="text-[#EAAC3F] underline underline-offset-4">
          Privacy Policy
        </Link>
        . For a copy of your data or its deletion, email us.
      </>
    ),
  },
];

/*
 * Camera lens with an iris shutter (8 blades). The opening is a regular
 * 8-sided shape; each blade runs
 * from one corner of the opening, along the next side, out to the lens rim.
 * The opening rests with a flat edge at the top and bottom.
 */
// PIXL is 42% of the lens wide (see the hero below).
const PRO = proPlacement(400 * 0.42);

function ShutterLens() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="lens-glass" cx="0.42" cy="0.38" r="0.7">
          <stop offset="0" stopColor="#24456B" />
          <stop offset="0.6" stopColor="#14243D" />
          <stop offset="1" stopColor="#0B1424" />
        </radialGradient>
        <linearGradient id="lens-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBDB93" />
          <stop offset="0.55" stopColor="#EAAC3F" />
          <stop offset="1" stopColor="#C38525" />
        </linearGradient>
      </defs>

      {/* Lens barrel (still) */}
      <circle cx={C} cy={C} r="197" fill="#0E1729" stroke="url(#lens-rim)" strokeWidth="3" />
      <circle cx={C} cy={C} r="174" fill="#101B30" stroke="#D4A958" strokeOpacity="0.5" strokeWidth="1.5" />

      {/* Focus ring ticks and iris blades turn together */}
      <g className="aperture-spin" style={{ transformOrigin: "200px 200px" }}>
        {TICKS.map((t, i) => (
          <line
            key={i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke="#D4A958"
            strokeOpacity={t.long ? 0.9 : 0.4}
            strokeWidth={t.long ? 2 : 1}
            strokeLinecap="round"
          />
        ))}
        {BLADE_PATHS.map((d, i) => (
          <path
            key={i}
            d={d}
            fill={i % 2 === 0 ? "#1C2C47" : "#22375A"}
            stroke="#D4A958"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        ))}
        <path d={OPENING_PATH} fill="url(#lens-glass)" />
      </g>

      {/* "Pro" (Pinyon Script outlines) under the lower right of the centred PIXL,
          with a small gap. Static, and inside the circle the spinning opening
          always covers, so the blades never cross it. Each letter fades with
          PIXL's exact gold, from its own top to the baseline, as each PIXL
          letter does. The path's transform also applies to
          userSpaceOnUse gradients, so these are in glyph units. */}
      <defs>
        {PRO_GLYPHS.map((g, i) => (
          <linearGradient
            key={i}
            id={`pro-gold-${i}`}
            x1="0"
            y1={g.top}
            x2="0"
            y2={PRO_BASELINE}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#FBDB93" />
            <stop offset="0.55" stopColor="#EAAC3F" />
            <stop offset="1" stopColor="#C38525" />
          </linearGradient>
        ))}
      </defs>
      <g style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.5))" }}>
        {PRO_GLYPHS.map((g, i) => (
          <path
            key={i}
            d={g.d}
            transform={`translate(${PRO.x} ${PRO.y}) scale(${PRO.scale})`}
            fill={`url(#pro-gold-${i})`}
            stroke={`url(#pro-gold-${i})`}
            strokeWidth={36}
            strokeLinejoin="round"
          />
        ))}
      </g>

    </svg>
  );
}

function SupportPage() {
  return (
    <div className="min-h-screen bg-[#152238]">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(55% 70% at 50% 0%, rgba(224,251,252,0.10), transparent 70%), radial-gradient(40% 50% at 50% 12%, rgba(212,169,88,0.14), transparent 70%)",
            }}
          />
          <div className="relative mx-auto max-w-5xl px-6 pt-14 pb-16 text-center sm:pt-16">
            {/* Spinning lens with PIXL in the middle */}
            <div className="relative mx-auto mb-10 aspect-square w-[280px] rounded-full shadow-[0_24px_80px_-20px_rgba(212,169,88,0.45)] sm:w-[340px]">
              <ShutterLens />
              <div className="absolute inset-0 flex items-center justify-center">
                <PixlWordmark
                  variant="gold"
                  className="h-auto w-[42%] drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>
            <p className="text-xs font-medium tracking-[0.3em] text-[#EAAC3F] uppercase">
              PIXL Pro Support
            </p>
            <h1 className="mt-5 font-display text-5xl font-semibold tracking-tight text-[#E0FBFC] sm:text-6xl">
              How can we <span className="text-gold-gradient">help?</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-[#9FB3C8]">
              Questions about your account, a booking or a payout? We answer every email.
            </p>
            <a
              href="mailto:support@onepixlatatime.com"
              className="bg-gold-gradient mt-10 inline-flex max-w-full items-center gap-3 rounded-full px-7 py-4 text-base font-semibold text-[#152238] shadow-[0_10px_30px_-8px_rgba(234,172,63,0.55)] transition hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 sm:px-8 sm:text-lg"
            >
              <span className="truncate">support@onepixlatatime.com</span>
              <ArrowRight className="size-5 shrink-0" />
            </a>
            <p className="mt-4 text-sm text-[#6F86A0]">
              Legal questions:{" "}
              <a href="mailto:legal@onepixlatatime.com" className="underline underline-offset-4">
                legal@onepixlatatime.com
              </a>
            </p>
          </div>
        </section>

        {/* Topics */}
        <section className="mx-auto max-w-5xl px-6 pb-16">
          <div className="grid gap-4 sm:grid-cols-2">
            {topics.map((topic) => (
              <div
                key={topic.id}
                className="rounded-2xl border border-[#D4A958]/20 bg-[#1C2C47]/70 p-6 transition hover:-translate-y-0.5 hover:border-[#D4A958]/50"
              >
                <div className="flex size-11 items-center justify-center rounded-full bg-[#E0FBFC] ring-2 ring-[#D4A958]">
                  <topic.icon className="size-5 text-[#152238]" />
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold text-[#E0FBFC] sm:text-2xl">
                  {topic.title}
                </h2>
                <p className="mt-3 leading-relaxed text-[#9FB3C8]">{topic.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Message form */}
        <section className="mx-auto max-w-2xl px-6 pb-24">
          <div className="rounded-3xl border border-[#D4A958]/40 bg-[#1C2C47] p-6 shadow-[0_24px_70px_-20px_rgba(212,169,88,0.3)] sm:p-8">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#E0FBFC]">
              Send Us A Message
            </h2>
            <p className="mt-2 text-[#9FB3C8]">
              Write here and it lands directly in the PIXL Pro support inbox.
            </p>
            <div className="mt-6">
              <SupportForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#D4A958]/15 bg-[#0E1729]">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-[#6F86A0] sm:flex-row">
          <p>© 2026 PIXL Pro. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/" className="transition hover:text-[#EAAC3F]">
              Support
            </Link>
            <Link to="/privacy" className="transition hover:text-[#EAAC3F]">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
