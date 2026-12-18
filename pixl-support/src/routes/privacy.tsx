import { createFileRoute } from "@tanstack/react-router";

import { SiteHeader } from "@/components/SiteHeader";
import { LegalDocView } from "@/lib/legal-view";
import { PRIVACY_POLICY } from "@/lib/privacy-policy";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: (ctx) =>
    seo(ctx, {
      title: "Privacy Policy — PIXL Pro",
      description:
        "How PIXL Pro collects, uses, shares, stores and protects personal information in the PIXL Pro app and related services.",
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#152238]">
      <SiteHeader />
      <main className="pt-12">
        <LegalDocView doc={PRIVACY_POLICY} />
      </main>
      <footer className="border-t border-[#D4A958]/15 bg-[#0E1729]">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-[#6F86A0] sm:flex-row">
          <p>© 2026 PIXL Pro. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/" className="transition hover:text-[#EAAC3F]">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
