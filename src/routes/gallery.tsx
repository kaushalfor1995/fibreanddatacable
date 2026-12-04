import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/site/SectionHeading";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { BeforeAfterComparison } from "@/components/site/BeforeAfterComparison";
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
          <div className="p-5 sm:p-8">
            <BeforeAfterComparison />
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
