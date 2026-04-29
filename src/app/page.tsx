import {
  BatteryCharging,
  Check,
  Home,
  Leaf,
  MapPin,
  PackageCheck,
  Ruler,
  Scissors,
  Sparkles,
  Trash2,
  UserRound,
  Wind
} from "lucide-react";
import Image from "next/image";
import { QuoteForm } from "@/components/quote-form";
import { SiteHeader } from "@/components/site-header";
import { getLocalBusinessJsonLd, serializeJsonLd } from "@/lib/seo";

const services = [
  {
    title: "Lawn mowing",
    copy: "Consistent cuts that keep the lawn even, tidy, and presentable without overcomplicating the visit.",
    icon: Scissors
  },
  {
    title: "Edging",
    copy: "Clean edges along walkways, driveways, patios, and beds so the finished yard looks intentional.",
    icon: Ruler
  },
  {
    title: "Blowing",
    copy: "Clippings are cleared from hard surfaces before the job is wrapped, leaving a neat finish behind.",
    icon: Wind
  },
  {
    title: "Bagging",
    copy: "Available when grass is heavy, clippings need removal, or the property needs a sharper reset.",
    icon: Trash2
  },
  {
    title: "Light cleanup",
    copy: "Small touch-ups when needed so the visit ends with a cleaner, more polished yard.",
    icon: Sparkles
  }
];

const pricing = [
  { label: "Small lawns", price: "from $55", copy: "Compact front and back yards with straightforward access." },
  { label: "Medium lawns", price: "from $80", copy: "Typical suburban lots with more edging or cutting time." },
  { label: "Large / complex lawns", price: "from $110", copy: "Larger yards, slopes, longer routes, or added detail work." },
  { label: "Overgrown / reset cuts", price: "custom quote", copy: "Reviewed based on length, density, disposal, and cleanup." }
];

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1000&q=80",
    alt: "Fresh residential lawn with a clean cut",
    caption: "Placeholder: front yard finish"
  },
  {
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
    alt: "Green lawn with a clean edge near a path",
    caption: "Placeholder: edge detail"
  },
  {
    src: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1000&q=80",
    alt: "Close view of healthy green grass",
    caption: "Placeholder: tidy lawn surface"
  }
];

const faqs = [
  {
    question: "Do you bag clippings?",
    answer:
      "Yes. Bagging is available when requested or when the lawn condition makes it the better option. It can affect the final quote."
  },
  {
    question: "Do you offer one-time cuts?",
    answer:
      "Yes. One-time cuts are available, including reset cuts for lawns that have grown past regular maintenance length."
  },
  {
    question: "Do you cut wet grass?",
    answer:
      "Wet grass is handled case by case. If cutting would leave a poor finish, damage the lawn, or create unsafe conditions, the visit may be moved."
  },
  {
    question: "How do quotes work?",
    answer:
      "Send your lawn details through the form. I review size, access, grass condition, bagging, cleanup, route distance, and frequency before replying with pricing."
  },
  {
    question: "What areas do you service?",
    answer:
      "Mississauga is the main focus, especially Meadowvale, Streetsville, Erin Mills, Lisgar, and Central Mississauga. Nearby GTA areas are considered depending on route."
  },
  {
    question: "How do payments work?",
    answer:
      "Payment details are confirmed with the quote. The goal is to keep payment simple and clear before the visit is scheduled."
  }
];

const trustItems = [
  { label: "Owner-operated", icon: UserRound },
  { label: "Battery-powered equipment", icon: BatteryCharging },
  { label: "Bagging available", icon: PackageCheck },
  { label: "Mississauga focused", icon: MapPin }
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(getLocalBusinessJsonLd()) }}
      />
      <SiteHeader />
      <main>
        <section className="relative isolate overflow-hidden bg-green-950 text-white">
          <Image
            src="https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=1800&q=80"
            alt=""
            fill
            priority
            sizes="100vw"
            className="absolute inset-0 -z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-green-950 via-green-950/80 to-green-950/35" />
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-normal text-green-100">
                Local lawn cutting in Mississauga
              </p>
              <h1 className="text-4xl font-bold tracking-normal text-white sm:text-5xl lg:text-6xl">
                Premium lawn cutting in Mississauga
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-green-50 sm:text-xl">
                Mowing, edging, blowing, and bagging for homeowners who want a clean finished
                yard.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  data-testid="hero-primary-cta"
                  href="#quote"
                  className="inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-base font-semibold text-green-950 shadow-sm transition hover:bg-green-50 focus:outline-none focus:ring-4 focus:ring-white/30"
                >
                  Get a Quote
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center justify-center rounded-md border border-white/55 px-5 py-3 text-base font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/20"
                >
                  See Our Work
                </a>
              </div>
              <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {trustItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.label} className="flex items-center gap-2 text-sm font-medium text-green-50">
                      <Icon aria-hidden="true" className="size-5 text-green-200" />
                      {item.label}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-stone-50 py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-normal text-green-800">
                  The core offer
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-normal text-stone-950 sm:text-4xl">
                  A clean cut, sharp edges, and a finished look every visit.
                </h2>
              </div>
              <p className="text-lg leading-8 text-stone-700">
                NeighbourCut is built around the visible result. The job is not to sell a giant
                program; it is to make the lawn look cared for when the visit is done.
              </p>
            </div>
          </div>
        </section>

        <section id="services" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-normal text-green-800">
                Services
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal text-stone-950 sm:text-4xl">
                Focused lawn cutting, done carefully.
              </h2>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    key={service.title}
                    className="rounded-lg border border-green-950/10 bg-stone-50 p-5 shadow-sm"
                  >
                    <Icon aria-hidden="true" className="size-7 text-green-800" />
                    <h3 className="mt-5 text-lg font-semibold text-stone-950">{service.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-stone-600">{service.copy}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="pricing" className="bg-stone-50 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-normal text-green-800">
                  Pricing guide
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-normal text-stone-950 sm:text-4xl">
                  Starting ranges before the quote.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-stone-600">
                Final pricing depends on lawn size, grass length, slope, access, bagging, cleanup,
                and visit frequency.
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {pricing.map((item) => (
                <article
                  key={item.label}
                  className="rounded-lg border border-green-950/10 bg-white p-5 shadow-sm"
                >
                  <p className="text-sm font-semibold text-stone-600">{item.label}</p>
                  <p className="mt-3 text-3xl font-bold tracking-normal text-green-950">
                    {item.price}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-stone-600">{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-normal text-green-800">
                Real NeighbourCut visits
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal text-stone-950 sm:text-4xl">
                Clean edges, tidy finish.
              </h2>
              <p className="mt-4 text-base leading-7 text-stone-600">
                Placeholders are used for now. Real visit photos can replace these as the gallery
                grows.
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {gallery.map((image) => (
                <figure
                  key={image.caption}
                  className="overflow-hidden rounded-lg border border-green-950/10 bg-stone-50 shadow-sm"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1000}
                    height={750}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="px-4 py-3 text-sm font-medium text-stone-700">
                    {image.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="area" className="bg-green-950 py-16 text-white sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-normal text-green-200">
                Service area
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal sm:text-4xl">
                Mississauga first, nearby routes considered.
              </h2>
              <p className="mt-5 text-lg leading-8 text-green-50">
                NeighbourCut is focused on efficient local routes, with Mississauga as the priority.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {["Meadowvale", "Streetsville", "Erin Mills", "Lisgar", "Central Mississauga", "Nearby GTA areas"].map(
                (area) => (
                  <div key={area} className="flex items-center gap-3 border-b border-white/15 pb-4">
                    <Check aria-hidden="true" className="size-5 shrink-0 text-green-200" />
                    <span className="font-medium text-green-50">{area}</span>
                  </div>
                )
              )}
              <p className="text-sm leading-6 text-green-100 sm:col-span-2">
                Brampton, Etobicoke, Oakville, and other nearby areas are considered depending on
                distance and route.
              </p>
            </div>
          </div>
        </section>

        <section id="quote" className="bg-white py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-normal text-green-800">
                Quote
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal text-stone-950 sm:text-4xl">
                Tell me what your lawn needs.
              </h2>
              <p className="mt-5 text-base leading-7 text-stone-600">
                Share the property details and I will reply with a reviewed quote. The estimate in
                the form is only a starting guide.
              </p>
              <div className="mt-8 flex items-center gap-3 text-sm font-medium text-green-900">
                <Home aria-hidden="true" className="size-5" />
                Mississauga homeowners are prioritized first.
              </div>
            </div>
            <QuoteForm />
          </div>
        </section>

        <section className="bg-stone-50 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-normal text-green-800">
                FAQ
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal text-stone-950 sm:text-4xl">
                Simple answers before you request a quote.
              </h2>
            </div>
            <div className="mt-10 divide-y divide-green-950/10 border-y border-green-950/10">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-semibold text-stone-950">
                    {faq.question}
                    <Leaf
                      aria-hidden="true"
                      className="size-5 shrink-0 text-green-800 transition group-open:rotate-45"
                    />
                  </summary>
                  <p className="mt-4 max-w-3xl text-base leading-7 text-stone-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-normal text-green-800">
              Ready for a cleaner cut?
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-normal text-stone-950 sm:text-4xl">
              Send your lawn details and I will reply with a quote.
            </h2>
            <a
              href="#quote"
              className="mt-8 inline-flex items-center justify-center rounded-md bg-green-900 px-5 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-800/20"
            >
              Get a Quote
            </a>
          </div>
        </section>
      </main>
      <footer className="border-t border-green-950/10 bg-stone-50 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm text-stone-600 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="font-semibold text-green-950">NeighbourCut</p>
          <p>Premium lawn cutting for Mississauga and nearby GTA routes.</p>
        </div>
      </footer>
    </>
  );
}
