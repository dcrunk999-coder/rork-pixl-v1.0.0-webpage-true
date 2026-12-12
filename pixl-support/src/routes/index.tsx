import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, CreditCard, ShieldCheck, UserRound } from "lucide-react";
import type { ReactNode } from "react";

import { PixlWordmark } from "@/components/PixlWordmark";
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

/*
 * Camera lens with an iris shutter (7 blades, an odd count so the blade edges
 * never form a star). The opening is a regular 7-sided shape; each blade runs
 * from one corner of the opening, along the next side, out to the lens rim.
 */
const C = 200;
const BLADE_COUNT = 7;
const RIM = 168; // outer edge of the blades
const OPENING = 100; // corner radius of the opening

const pt = (r: number, a: number) => [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
const f = (n: number) => n.toFixed(2);

/** Where the line from p through q, continued past q, meets the rim circle. */
function toRim(p: readonly [number, number], q: readonly [number, number]) {
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  const ox = q[0] - C;
  const oy = q[1] - C;
  const a = dx * dx + dy * dy;
  const b = 2 * (ox * dx + oy * dy);
  const c = ox * ox + oy * oy - RIM * RIM;
  const t = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
  return [q[0] + t * dx, q[1] + t * dy] as const;
}

const corners = Array.from({ length: BLADE_COUNT }, (_, k) =>
  pt(OPENING, (2 * Math.PI * k) / BLADE_COUNT - Math.PI / 2),
);
const rimPoints = corners.map((p, k) => toRim(p, corners[(k + 1) % BLADE_COUNT]));

const BLADE_PATHS = corners.map((_, k) => {
  const p1 = corners[(k + 1) % BLADE_COUNT];
  const p2 = corners[(k + 2) % BLADE_COUNT];
  const q0 = rimPoints[k];
  const q1 = rimPoints[(k + 1) % BLADE_COUNT];
  return `M${f(p1[0])} ${f(p1[1])}L${f(q0[0])} ${f(q0[1])}A${RIM} ${RIM} 0 0 1 ${f(q1[0])} ${f(q1[1])}L${f(p2[0])} ${f(p2[1])}Z`;
});

const OPENING_PATH = `M${corners.map((p) => `${f(p[0])} ${f(p[1])}`).join("L")}Z`;

const TICKS = Array.from({ length: 72 }, (_, i) => {
  const a = (2 * Math.PI * i) / 72;
  const long = i % 6 === 0;
  const [x1, y1] = pt(long ? 180 : 184, a);
  const [x2, y2] = pt(191, a);
  return { x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2), long };
});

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

      {/* Glass reflection (still, so the light stays put while the iris turns) */}
      <path
        d="M138 150 A80 80 0 0 1 222 112"
        fill="none"
        stroke="#E0FBFC"
        strokeOpacity="0.35"
        strokeWidth="5"
        strokeLinecap="round"
      />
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
