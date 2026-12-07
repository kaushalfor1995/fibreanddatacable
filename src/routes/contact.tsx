import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ContactForm } from "@/components/site/ContactForm";
import { FaqSection } from "@/components/site/FaqSection";
import { faqs, site } from "@/lib/site";
import { getQuoteService } from "@/lib/quote-service";

const url = "https://fibreanddatacable.com.au/contact/";
const title = "Contact Us | Fibre & Data Cabling Perth | 0470 661 700";
const description =
  "Contact Fibre & Data Cabling in Perth for fibre optic, NBN FTTP pathway, data cabling and CCTV enquiries. Call 0470 661 700 or send an enquiry online.";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: NonNullable<ReturnType<typeof getQuoteService>> } => {
    const service = getQuoteService(search["service"]);
    return service ? { service } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { service } = Route.useSearch();
  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-14 lg:py-20">
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Contact"
            title="Get a free quote"
            subtitle="Tell us about your project and we'll get back to you as soon as possible."
          />
        </div>
      </section>

      <section className="container-page grid gap-10 py-16 lg:grid-cols-[1fr_1.2fr] lg:py-20">
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-lg font-semibold">{site.name}</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand" />
                <a href={site.phoneHref} className="hover:text-brand">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand" />
                <a href={`mailto:${site.email}`} className="break-all hover:text-brand">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>{site.location}</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>
                  Open every day
                  <br />
                  24 hours
                </span>
              </li>
            </ul>
          </div>

          <section id="refer-and-earn" className="scroll-mt-28 rounded-xl border border-border bg-surface p-6">
            <h2 className="font-display text-xl font-semibold">Refer &amp; Earn</h2>
            <p className="mt-3 text-lg font-semibold text-brand">Earn 30 points per successful referral</p>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
              <li>Share our website with a friend who needs fibre or data cabling.</li>
              <li>Ask them to include your name in their enquiry when they contact us.</li>
              <li>Once their job is completed and paid, we’ll add 30 points and email you your updated points balance.</li>
            </ol>
            <p className="mt-4 text-sm leading-relaxed">
              Each point is worth $1 off your next job, so 30 points gives you a $30 discount. Mention your points when requesting your next quote.
            </p>
          </section>

          <div className="overflow-hidden rounded-xl border border-border shadow-card">
            <iframe
              title="Map of Perth, Western Australia service area"
              src="https://www.google.com/maps?q=Perth,+Western+Australia&output=embed"
              width="100%"
              height="320"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0 }}
            />
          </div>
        </div>

        <ContactForm key={service ?? "general"} initialService={service} />
      </section>

      <section id="work-with-us" aria-labelledby="work-with-us-heading" className="container-page scroll-mt-28 pb-16">
        <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
          <h2 id="work-with-us-heading" className="font-display text-2xl font-semibold">
            Work With Us
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed">
            We welcome enquiries from Perth builders, electricians, air-conditioning contractors and
            property managers. If you need fibre, data cabling or NBN pathway work for a new build,
            renovation or commercial fit-out, let’s talk about your project.
          </p>
          <p className="mt-3 max-w-2xl leading-relaxed">
            Include your company name, the site suburb, the work required and your expected timeline.
          </p>
          <a
            href={`mailto:${site.email}?subject=Trade%20partnership%20enquiry`}
            className="mt-5 inline-flex rounded-lg bg-brand px-5 py-3 font-semibold text-white hover:opacity-90"
          >
            Email us about working together
          </a>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="container-page">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <div className="mt-10">
            <FaqSection />
          </div>
        </div>
      </section>
    </>
  );
}
