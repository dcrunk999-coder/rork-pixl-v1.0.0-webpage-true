import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, CreditCard, ShieldCheck, UserRound } from "lucide-react";
import type { ReactNode } from "react";

import { SiteHeader } from "@/components/SiteHeader";
import { SupportForm } from "@/components/SupportForm";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: (ctx) =>
    seo(ctx, {
      title: "PIXL Support",
      description:
        "Support for the PIXL app: accounts and sign-in, payments and refunds, PIXL Pro earnings, and privacy.",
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
        Sign in with Apple or Google from the PIXL app. To delete your account, open the app's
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
        <span className="font-brand text-[1.15em]">PIXL</span> Pro Earnings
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
        What PIXL collects, why, and how to have it removed is described in our{" "}
        <Link to="/privacy" className="text-[#EAAC3F] underline underline-offset-4">
          Privacy Policy
        </Link>
        . For a copy of your data or its deletion, email us.
      </>
    ),
  },
];

/** Six blade edges, each tangent to the inner circle, like the shutter in the app icon. */
const BLADES = Array.from({ length: 6 }, (_, k) => {
  const a = (k * Math.PI) / 3;
  const inner = 118;
  const half = Math.sqrt(196 * 196 - inner * inner);
  const cx = 200 + inner * Math.cos(a);
  const cy = 200 + inner * Math.sin(a);
  const dx = -Math.sin(a) * half;
  const dy = Math.cos(a) * half;
  return {
    x1: +(cx - dx).toFixed(2),
    y1: +(cy - dy).toFixed(2),
    x2: +(cx + dx).toFixed(2),
    y2: +(cy + dy).toFixed(2),
  };
});

function ApertureRings() {
  return (
    <svg viewBox="0 0 400 400" className="aperture-spin h-full w-full" aria-hidden>
      <g fill="none" stroke="#D4A958" strokeLinecap="round">
        <circle cx="200" cy="200" r="196" strokeWidth="1.25" strokeOpacity="0.45" />
        <circle cx="200" cy="200" r="186" strokeWidth="0.75" strokeOpacity="0.25" />
        {BLADES.map((b, i) => (
          <line key={i} {...b} strokeWidth="1.25" strokeOpacity="0.35" />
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
          {/* Shutter rings, centred on the icon (pt-16 + half of h-36 = 136px) */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-[136px] left-1/2 size-[440px] -translate-x-1/2 -translate-y-1/2 sm:top-[152px]"
          >
            <ApertureRings />
          </div>
          <div className="relative mx-auto max-w-5xl px-6 pt-16 pb-16 text-center sm:pt-20">
            <img
              src="/images/pixl-icon-navy.png"
              alt="PIXL"
              width={144}
              height={144}
              className="mx-auto mb-12 h-36 w-36 rounded-[22%] shadow-[0_0_0_1px_rgba(212,169,88,0.55),0_18px_60px_-10px_rgba(212,169,88,0.45)]"
            />
            <p className="text-xs font-medium tracking-[0.3em] text-[#EAAC3F] uppercase">
              PIXL Support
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
          <div className="rounded-3xl bg-[#E0FBFC] p-6 text-[#152238] ring-2 ring-[#D4A958] shadow-[0_24px_70px_-20px_rgba(212,169,88,0.35)] sm:p-8">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#152238]">
              Send Us A Message
            </h2>
            <p className="mt-2 text-[#3B5070]">
              Write here and it lands directly in the PIXL support inbox.
            </p>
            <div className="mt-6">
              <SupportForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#D4A958]/15 bg-[#0E1729]">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-[#6F86A0] sm:flex-row">
          <p>© 2026 PIXL. All rights reserved.</p>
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
