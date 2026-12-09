import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Phone, ShieldCheck, Star, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ServiceCard } from "@/components/site/ServiceCard";
import { ServiceIcon } from "@/components/site/ServiceIcon";
import { ReviewsCarousel } from "@/components/site/ReviewsCarousel";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { FaqSection } from "@/components/site/FaqSection";
import { CtaBand } from "@/components/site/CtaBand";
import { services } from "@/lib/services";
import { faqs, googleReviewsUrl, processSteps, site, whyChooseUs } from "@/lib/site";

const url = "https://fibreanddatacable.com.au/";
const title = "Data Cabling Perth | Cat6 Data Points & NBN Cabling";
const description =
  "Perth Cat6 data point installation, NBN box (NTD) relocation and FTTP pathways for single- and two-storey homes. Request a free quote.";

export const Route = createFileRoute("/")({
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
  component: Home,
});

const featured = services[0]!;

function Home() {
  useEffect(() => {
    const container = document.getElementById("soro-blog");
    if (!container) return;

    // Old article links point to the homepage with a ?post= slug.
    const scrollToArticle = new URLSearchParams(window.location.search).has("post");
    const observer = scrollToArticle
      ? new MutationObserver(() => {
          if (!container.querySelector(".soro-blog-article")) return;
          observer?.disconnect();
          container.scrollIntoView({ block: "start" });
        })
      : undefined;
    observer?.observe(container, { childList: true, subtree: true });

    const script = document.createElement("script");
    script.src = "https://app.trysoro.com/api/embed/d74fcfda-fe78-480c-a1a6-f5a5c96e9eb6";
    script.async = true;
    script.onerror = () => {
      container.textContent = "The latest articles couldn’t load. Please try again later.";
    };
    container.after(script);

    return () => {
      observer?.disconnect();
      script.remove();
      container.replaceChildren();
    };
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="bg-surface">
        <div className="container-page grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
              <ShieldCheck className="size-3.5" /> Perth, Western Australia
            </span>
            <h1 className="mt-5 text-4xl leading-tight font-semibold text-balance sm:text-5xl">
              Fibre and Data Cabling; and NBN Services in Perth
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Need to move your NBN connection box (NTD), prepare a fibre pathway for an FTTP
              upgrade or add a Cat6 data point? We help Perth homes and businesses, including
              two-storey homes that need a fibre route upstairs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/contact">Get Free Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={site.phoneHref}>
                  <Phone className="size-4" /> Call {site.phone}
                </a>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["NBN compliant workmanship", "Fully insured", "Residential & commercial"].map((t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-brand" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
            <img
              src="/service-images/home-nbn-cat6.webp"
              alt="Illustration of NBN installation at a two-storey home, an indoor NBN connection box and Cat6 RJ45 data outlets"
              width={1774}
              height={887}
              fetchPriority="high"
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-border bg-background">
        <div className="container-page grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Award, label: "Quality Workmanship", sub: "Neat, compliant installs" },
            { icon: ShieldCheck, label: "Safety Focused", sub: "Full PPE & SWMS" },
            { icon: Clock, label: "Fast Response", sub: "Same-day quotes" },
            { icon: Star, label: "5-Star Rated", sub: "Trusted across Perth" },
          ].map((i) => (
            <div key={i.label} className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                <i.icon className="size-5" />
              </span>
              <span>
                <span className="block text-sm font-semibold">{i.label}</span>
                <span className="block text-xs text-muted-foreground">{i.sub}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <h2 className="text-2xl font-semibold">NBN and data cabling services in Perth</h2>
        <p className="mt-4 max-w-3xl text-muted-foreground">
          Looking for an Ethernet wall socket, cabling to a different room or a network cabinet for your business?
          Choose the service that matches your project, or send us photos and your Perth suburb for a quote.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {[
            { slug: "data-cabling", title: "Cat6 data point installation in Perth", text: "Cat6 data points for home offices, smart TVs and gaming desks, with cable runs between rooms and floors. Discuss cabling to a preferred router location or Wi-Fi access point." },
            { slug: "network-cabling", title: "Office data cabling, racks and network cabinets", text: "Network outlets, patch panels and communications cabinets for office moves, shop fitouts and workplace refurbishments. Share your floor plan and proposed equipment locations." },
            { slug: "nbn-box-relocation", title: "NBN box (NTD) relocation", text: "Move your indoor NBN connection box from a bedroom or garage to a better spot. We assess fibre access, the cable route and your preferred location before quoting." },
            { slug: "nbn-fttp-pathway", title: "NBN FTTP pathway installation", text: "Prepare a fibre or conduit route for an FTTP upgrade, renovation or new build, from the external entry point to your proposed indoor NBN box location." },
            { slug: "nbn-fttp-pathway", hash: "two-storey-fttp", title: "NBN FTTP pathways for two-storey homes", text: "Want the NBN box upstairs? We assess whether the fibre can run through an existing route, a wall or roof space, or via neat external conduit." },
            { slug: "fibre-optic-installation", title: "Fibre optic cabling for homes and businesses", text: "Fibre cable installation, termination and links between buildings. For an existing damaged cable, see our fibre splicing and repair services." },
          ].map((item) => (
            <Link
              key={item.hash ?? item.slug}
              to="/services/$slug"
              params={{ slug: item.slug }}
              hash={item.hash}
              className="rounded-xl border border-border p-6 hover:shadow-lift"
            >
              <h3 className="font-display text-lg font-semibold text-brand">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="innaloo-cabling-project" className="scroll-mt-28 border-y border-border bg-surface">
        <div className="container-page py-12">
          <p className="text-sm font-semibold text-brand">Recent Perth project</p>
          <h2 className="mt-2 text-2xl font-semibold">
            NBN box relocation and Ethernet socket installation in Innaloo
          </h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            We moved the internal NBN connection box out of the bedroom to a spot that suited the
            homeowner’s setup and installed an Ethernet wall socket where they needed a wired
            connection.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            <Link
              to="/services/$slug"
              params={{ slug: "data-cabling" }}
              className="font-semibold text-brand underline"
            >
              Cat6 data point installation in Perth
            </Link>
            <Link
              to="/services/$slug"
              params={{ slug: "nbn-box-relocation" }}
              className="font-semibold text-brand underline"
            >
              NBN box relocation
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="container-page py-16 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-border shadow-card">
            <img
              src={services[3]!.image}
              alt={services[3]!.alt}
              loading="lazy"
              width={1200}
              height={912}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title="Cabling for home offices, new homes and shop fitouts"
              subtitle="Fibre & Data Cabling installs cable routes for NBN connections, routers, home-office desks, smart TVs and business networks across Perth."
            />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              From NBN FTTP pathways and lead-in conduit through to structured data cabling, fibre
              splicing and CCTV, every job is planned properly, installed neatly and tested before we
              hand it over. No shortcuts, no mess left behind.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link to="/about">
                More About Us <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured service */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Featured Service" title={`${featured.title} ⭐`} />
          <div className="mt-10 grid items-center gap-10 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card lg:grid-cols-2 lg:p-10">
            <div className="overflow-hidden rounded-xl">
              <img
                src={featured.image}
                alt={featured.alt}
                loading="lazy"
                width={1600}
                height={1104}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm leading-relaxed text-muted-foreground">{featured.description}</p>
              <ul className="mt-6 space-y-3">
                {featured.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8">
                <Link to="/services/$slug" params={{ slug: featured.slug }}>
                  Learn More <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-page py-16 lg:py-20">
        <SectionHeading
          eyebrow="Our Services"
          title="NBN, Ethernet and data cabling services in Perth"
          subtitle="FTTP upgrade preparation, fibre repairs, Cat6 data points and CCTV installation for homes and businesses across Perth."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg">
            <Link to="/services">
              View All Services <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Why Choose Us" title="Reasons Perth trusts our team" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((w) => (
              <div key={w.title} className="rounded-xl border border-border bg-card p-6 shadow-card">
                <CheckCircle2 className="size-5 text-brand" />
                <h3 className="mt-4 font-display text-base font-semibold">{w.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container-page py-16 lg:py-20">
        <SectionHeading
          eyebrow="Our Process"
          title="Simple, transparent, start to finish"
          subtitle="Six clear steps from your first call to a fully tested, documented installation."
        />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-border bg-card p-6 shadow-card">
              <span className="font-display text-sm font-semibold text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Gallery preview */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our Work"
            title="Recent installations"
            subtitle="A snapshot of the workmanship we deliver on Perth homes and commercial sites."
          />
          <div className="mt-12">
            <GalleryGrid limit={3} />
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link to="/gallery">
                View Gallery <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-page py-16 lg:py-20">
        <SectionHeading
          eyebrow="Customer Review"
          title="What our customers say"
          subtitle="Selected Google reviews from homeowners and businesses across Perth."
        />
        <div className="mt-12">
          <ReviewsCarousel />
          <a href={googleReviewsUrl} className="mt-6 inline-block font-semibold text-brand underline">View our Google reviews</a>
        </div>
      </section>

      <section id="blog" aria-labelledby="blog-heading" className="container-page py-16 lg:py-20">
        <h2 id="blog-heading" className="text-3xl font-semibold">Perth Cabling Guides</h2>
        <p className="mt-3 mb-8 text-muted-foreground">
          Tips and guides for Perth homes and businesses.
        </p>
        <Link to="/guides/ethernet-data-points-perth" className="block rounded-xl border border-border bg-card p-6 hover:shadow-lift">
          <h3 className="text-xl font-semibold">Planning Ethernet data points in Perth</h3>
          <p className="mt-2 text-muted-foreground">Decide where to put Cat6 outlets, understand what affects installation costs and prepare your quote request.</p>
        </Link>
        <div className="mt-10">
          <h3 className="text-xl font-semibold">Latest articles</h3>
          <div id="soro-blog" className="mt-4 scroll-mt-28" />
          <aside
            aria-labelledby="guide-services-heading"
            className="mt-8 rounded-xl border border-border bg-surface p-5 sm:p-6"
          >
            <h3 id="guide-services-heading" className="text-xl font-semibold">
              Need help with your NBN cabling in Perth?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Choose the service that fits your job. Each page explains what’s involved and how to get a quote.
            </p>
            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              <li>
                <Link
                  to="/services/$slug/"
                  params={{ slug: "nbn-box-relocation" }}
                  className="font-semibold text-brand underline underline-offset-4"
                >
                  NBN box (NTD) relocation
                </Link>
                <p className="mt-1 text-sm text-muted-foreground">Move an existing indoor NBN box to another room.</p>
              </li>
              <li>
                <Link
                  to="/services/$slug/"
                  params={{ slug: "nbn-fttp-pathway" }}
                  className="font-semibold text-brand underline underline-offset-4"
                >
                  NBN FTTP pathway installation
                </Link>
                <p className="mt-1 text-sm text-muted-foreground">Prepare a cable route before a fibre upgrade.</p>
              </li>
              <li>
                <Link
                  to="/services/$slug/"
                  params={{ slug: "nbn-fttp-pathway" }}
                  hash="two-storey-fttp"
                  className="font-semibold text-brand underline underline-offset-4"
                >
                  FTTP pathways for two-storey homes
                </Link>
                <p className="mt-1 text-sm text-muted-foreground">Plan a route between floors to your preferred box location.</p>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <div className="mt-10">
            <FaqSection />
          </div>
        </div>
      </section>
<section
  aria-labelledby="nbn-services-heading"
  className="mx-auto max-w-6xl px-4 py-12"
>
  <h2 id="nbn-services-heading" className="mb-4 text-3xl font-bold">
    NBN Box Relocation and FTTP Fibre Pathways in Perth
  </h2>

  <p className="mb-8 max-w-3xl">
    Looking for NBN box relocation in Perth or a better route for your FTTP
    connection? Fibre &amp; Data Cabling can assess your cabling needs and
    install internal optical fibre pathways, conduit and data cabling.
    Contact us to discuss the right solution for your property.
  </p>

  <div className="grid gap-6 md:grid-cols-2">
    <article>
      <h3 className="mb-2 text-xl font-semibold">
        <Link
          to="/services/$slug"
          params={{ slug: "nbn-box-relocation" }}
          className="underline decoration-border underline-offset-4 hover:text-brand"
        >
          NBN Box Relocation in Perth
        </Link>
      </h3>
      <p>
        We can assess your current cabling and discuss options for relocating
        your NBN equipment. The work required depends on the equipment and
        connection at your property.
      </p>
    </article>

    <article>
      <h3 className="mb-2 text-xl font-semibold">
        NBN FTTP Optical Fibre Pathways
      </h3>
      <p>
        We install internal pathways and conduit to help route an NBN FTTP
        optical fibre connection neatly through your home or business.
      </p>
    </article>
  </div>

  <Link
    to="/contact"
    className="mt-8 inline-block rounded bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
  >
    Request a Free Quote
  </Link>
</section>
      <section aria-labelledby="perth-service-areas" className="container-page py-12">
        <h2 id="perth-service-areas" className="text-3xl font-semibold">Cabling across Perth</h2>
        <p className="mt-4 max-w-3xl leading-relaxed">
          We take enquiries across the Perth metro area, including Joondalup, Wanneroo and Stirling to the north,
          Midland and Armadale to the east and south-east, and Fremantle, Rockingham and the Perth CBD.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed">
          Tell us your suburb and what you need, whether it’s a home Ethernet outlet, an NBN fibre pathway or
          network cabling for an office fit-out. For a new build or renovation, include your project stage and
          any plans that show where the cabling needs to go.
        </p>
        <Link to="/contact" className="mt-4 inline-block font-semibold text-brand underline">Ask about cabling in your suburb</Link>
      </section>
      <CtaBand />

      <section className="container-page py-16">
        <div className="grid gap-6 sm:grid-cols-3">
          {services.slice(6, 9).map((s) => (
            <div key={s.slug} className="rounded-xl border border-border bg-card p-6 shadow-card">
              <ServiceIcon name={s.icon} className="size-5 text-brand" />
              <h3 className="mt-4 font-display text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
