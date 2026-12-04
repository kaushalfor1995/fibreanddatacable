import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/site/SectionHeading";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { CtaBand } from "@/components/site/CtaBand";

const url = "https://fibreanddatacable.com.au/gallery/";
const title = "Gallery | Fibre & Data Cabling Perth Installations";
const description =
  "View real job photos from Fibre & Data Cabling: NBN connection equipment, fibre testing, underground conduit and Ethernet network connections.";

export const Route = createFileRoute("/gallery")({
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
  }),
  component: Gallery,
});

function Gallery() {
  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-14 lg:py-20">
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Gallery"
            title="Our recent work across Perth"
            subtitle="Real job photos: fibre connections, optical testing, conduit works and network equipment. Click any image to view it full size."
          />
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <section aria-labelledby="backup-installation-heading" className="mb-14 overflow-hidden rounded-2xl border border-blue-200 bg-blue-50 shadow-sm">
          <div className="bg-gradient-to-r from-blue-950 to-blue-700 px-6 py-8 text-white sm:px-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-200">Real project · Before &amp; after</p>
            <h2 id="backup-installation-heading" className="mt-3 text-2xl font-bold sm:text-3xl">NBN backup power installation</h2>
            <p className="mt-3 max-w-2xl text-blue-100">A backup power unit fitted beneath the existing indoor NBN connection box. See the original setup and the installation below.</p>
          </div>
          <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-2">
            <figure className="overflow-hidden rounded-xl border border-blue-100 bg-white">
              <a href="/job-photos/nbn-backup-before.svg" target="_blank" rel="noopener noreferrer" aria-label="View before installation photo full size">
                <img src="/job-photos/nbn-backup-before.svg" alt="Before: indoor NBN connection box with no backup power unit mounted beneath it" width="1152" height="1536" loading="lazy" className="aspect-[3/4] w-full object-contain" />
              </a>
              <figcaption className="px-5 py-4"><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-700">Before</span><p className="mt-3 text-sm text-slate-600">Existing indoor NBN connection box.</p></figcaption>
            </figure>
            <figure className="overflow-hidden rounded-xl border border-blue-200 bg-white">
              <a href="/job-photos/nbn-backup-after.svg" target="_blank" rel="noopener noreferrer" aria-label="View after installation photo full size">
                <img src="/job-photos/nbn-backup-after.svg" alt="After: NBN backup power unit installed on the wall beneath the indoor connection box" width="1152" height="1536" loading="lazy" className="aspect-[3/4] w-full object-contain" />
              </a>
              <figcaption className="px-5 py-4"><span className="rounded-full bg-blue-700 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">After</span><p className="mt-3 text-sm text-slate-600">Backup power unit installed beneath the connection box.</p></figcaption>
            </figure>
          </div>
        </section>
        <GalleryGrid />
        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card">
          <video controls playsInline preload="none" poster="/job-photos/conduit-video-poster.jpg" className="mx-auto max-h-[70vh] w-full bg-slate-950" aria-label="Video of external communications conduit route">
            <source src="/job-photos/conduit-work-video.mp4" type="video/mp4" />
          </video>
          <p className="px-4 py-3 text-sm font-medium">External communications conduit — work video<span className="mt-1 block text-muted-foreground">Guildford, WA</span></p>
        </div>
      </section>

      <CtaBand title="Want work like this at your place?" />
    </>
  );
}
