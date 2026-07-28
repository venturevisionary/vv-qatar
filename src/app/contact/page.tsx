import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageShell } from "@/components/shared/page-shell";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <PageShell
        eyebrow="Contact"
        title="Lead capture, callback requests, and office details will be managed from this route."
        description="The final version will include contact forms, WhatsApp CTAs, map embeds, social links, office cards, and newsletter capture."
      >
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
          Planned next: validated forms, GTM conversion events, office information, and
          API-connected lead submission.
        </div>
      </PageShell>
      <SiteFooter />
    </>
  );
}
