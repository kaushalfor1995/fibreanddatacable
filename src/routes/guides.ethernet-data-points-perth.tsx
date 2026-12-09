import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/CtaBand";

const title = "Ethernet Data Points in Perth: Home Cabling Guide";
const description = "Planning Cat6 Ethernet points in your Perth home? Learn where to put RJ45 outlets, what affects installation costs and what to send for a cabling quote.";
const url = "https://fibreanddatacable.com.au/guides/ethernet-data-points-perth/";

export const Route = createFileRoute("/guides/ethernet-data-points-perth")({
  head: () => ({
    meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:url", content: url }],
    links: [{ rel: "canonical", href: url }],
  }),
  component: EthernetGuide,
});

function EthernetGuide() {
  return (
    <>
      <article className="container-page max-w-4xl py-14 lg:py-20">
        <nav className="text-sm text-muted-foreground"><Link to="/">Home</Link> / <Link to="/services/$slug/" params={{ slug: "data-cabling" }}>Data cabling</Link> / Home Ethernet guide</nav>
        <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-brand">Perth home cabling guide</p>
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Ethernet data points in Perth: planning cabling for your home</h1>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">Working from a bedroom, streaming in the lounge or setting up a gaming desk upstairs? A fixed Ethernet connection can give compatible devices a wired route back to your router. This guide helps you plan the outlet locations and explain the job when requesting a quote for data cabling in Perth.</p>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Data points, Ethernet outlets and RJ45 sockets: what do they mean?</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">For a home network enquiry, these terms usually describe the wall connection used for an Ethernet cable. Cat6 refers to the category of cabling; RJ45 is the commonly used name for the connector. Tell your installer what you want to connect and where, rather than worrying about choosing every component yourself.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Fibre &amp; Data Cabling provides <Link to="/services/$slug/" params={{ slug: "data-cabling" }} className="text-brand underline">Cat6 data point installation in Perth</Link>, including cable runs, wall outlets, termination, labelling and testing.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Where should you install Ethernet points?</h2>
          <ul className="mt-4 list-disc space-y-3 pl-6 text-muted-foreground">
            <li><strong>Home office:</strong> plan a connection near your desk for a computer or a compatible dock.</li>
            <li><strong>Lounge or media room:</strong> consider the smart TV, streaming device and gaming console before deciding how many connections you need.</li>
            <li><strong>Upstairs bedroom or study:</strong> identify both ends of the cable run and ask how the route between floors can be accessed.</li>
            <li><strong>Wi-Fi access point:</strong> discuss a cable route to a suitable location if you are planning a compatible wired access point.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-muted-foreground">The router location matters as much as the new outlet. Include where the cables should run back to, whether there are available network ports, and any equipment you already have.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Will data cabling fix weak Wi-Fi or slow internet?</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">Ethernet lets a connected device use a wired link instead of its Wi-Fi link. It does not automatically increase your internet plan speed or fix a provider outage. A cable for an additional access point may help as part of a suitable Wi-Fi setup, but installing a wall socket alone does not create extra wireless coverage.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Before booking, compare the same device on a wired connection near your router and on Wi-Fi where you normally use it, if practical. If both are slow, discuss the connection with your internet provider too. See <a href="https://www.nbnco.com.au/learn/optimisation/in-home-optimisation" className="text-brand underline">nbn’s home internet optimisation guidance</a> for more on Ethernet and Wi-Fi.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">What affects data point installation costs in Perth?</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">A useful quote needs more than the number of sockets. Cable length, roof and wall access, the route between storeys, existing cabling and the finish required all affect the work. Ask whether the quote includes cable, outlets, termination, testing and any necessary conduit. Send photos before assuming that an existing cable can be reused.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">For new builds and renovations, discuss outlet positions while access is available. For an existing home, describe the roof type and whether the preferred rooms are on the same floor. The workable route needs to be assessed for your property.</p>
        </section>

        <section className="mt-10 rounded-xl border border-border bg-surface p-6">
          <h2 className="text-2xl font-semibold">Copy this checklist for your cabling quote</h2>
          <p className="mt-4 whitespace-pre-line leading-relaxed text-muted-foreground">{"Hi Fibre & Data Cabling, I’d like a quote for Ethernet data points.\nPerth suburb:\nSingle or double storey:\nRoof type, if known:\nNumber of outlets and rooms:\nCurrent router or patch panel location:\nDevices I want to connect:\nExisting cables or sockets:\nI can provide photos of both ends of the proposed cable route."}</p>
          <p className="mt-5"><Link to="/contact" className="font-semibold text-brand underline">Request a data cabling quote</Link> or call <a href="tel:+61470661700" className="font-semibold text-brand underline">0470 661 700</a>.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Home project or office fit-out?</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">For home outlets, start with our <Link to="/services/$slug/" params={{ slug: "data-cabling" }} className="text-brand underline">home Ethernet installation service</Link>. For office workstations, patch panels and racks, see <Link to="/services/$slug" params={{ slug: "network-cabling" }} className="text-brand underline">commercial network cabling in Perth</Link>. Include your suburb and access requirements so we can assess the scope.</p>
        </section>
      </article>
      <CtaBand title="Planning Ethernet points for your Perth home?" />
    </>
  );
}
