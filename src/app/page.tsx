import {
  BatteryCharging,
  Check,
  Home,
  Leaf,
  MapPin,
  Phone,
  Ruler,
  Scissors,
  Sparkles,
  Trash2,
  Wind
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { QuoteForm } from "@/components/quote-form";
import { SiteHeader } from "@/components/site-header";
import { businessConfig, type BusinessServiceId } from "@/lib/business";
import { getLocalBusinessJsonLd, serializeJsonLd } from "@/lib/seo";

const serviceIcons: Record<BusinessServiceId, LucideIcon> = {
  mowing: Scissors,
  edging: Ruler,
  blowing: Wind,
  bagging: Trash2,
  cleanup: Sparkles
};

const aboutValueIcons = [Check, Sparkles, MapPin];

function formatList(items: readonly string[]) {
  if (items.length <= 1) {
    return items[0] ?? "";
  }

  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function localPublicAssetExists(src: string) {
  if (!src.startsWith("/")) {
    return true;
  }

  return existsSync(join(process.cwd(), "public", src.slice(1)));
}

const temporaryWorkPreviewImages = [
  {
    src: "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=640&q=80",
    alt: "Temporary placeholder photo of a freshly cut residential lawn"
  },
  {
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=640&q=80",
    alt: "Temporary placeholder photo of a clean lawn edge"
  },
  {
    src: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=640&q=80",
    alt: "Temporary placeholder close-up photo of tidy green grass"
  }
];
const fallbackWorkPreviewImage = temporaryWorkPreviewImages[0];

const heroWorkPreviewImages = businessConfig.assets.workPreview.map((image, index) => {
  if (localPublicAssetExists(image.src)) {
    return {
      ...image,
      isPlaceholder: false
    };
  }

  return {
    ...image,
    src: temporaryWorkPreviewImages[index]?.src ?? fallbackWorkPreviewImage.src,
    alt: temporaryWorkPreviewImages[index]?.alt ?? fallbackWorkPreviewImage.alt,
    isPlaceholder: true
  };
});

const hasTemporaryWorkPreviewImages = heroWorkPreviewImages.some((image) => image.isPlaceholder);

const aboutImageSrc = [
  businessConfig.assets.operator,
  ...businessConfig.assets.equipment
].find(localPublicAssetExists);

function HeroWorkPreview() {
  return (
    <aside
      aria-label="Work photo preview"
      className="rounded-lg border border-white/25 bg-white/95 p-3 text-green-950 shadow-2xl backdrop-blur"
    >
      <div className="flex items-start justify-between gap-3 px-1 pb-3">
        <div>
          <p className="text-sm font-bold">
            {hasTemporaryWorkPreviewImages ? "Work photo preview" : "Recent work preview"}
          </p>
          <p className="mt-1 text-xs font-medium text-stone-600">Cut, edge, blow, tidy.</p>
        </div>
        <span className="rounded-md bg-green-950 px-2 py-1 text-xs font-semibold text-white">
          3 finish details
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {heroWorkPreviewImages.map((image) => (
          <figure key={image.label}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-green-950/10">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 140px, 33vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-green-950/85 px-2 py-1.5 text-center text-[11px] font-semibold text-white">
                {image.label}
              </figcaption>
            </div>
          </figure>
        ))}
      </div>

      <p className="mt-3 px-1 text-xs leading-5 text-stone-600">
        {hasTemporaryWorkPreviewImages
          ? "Temporary photo placeholders. Add real photos to public/assets/neighbourcut/work to replace them."
          : "Local work photos loaded from the NeighbourCut asset folder."}
      </p>
    </aside>
  );
}

function AboutImagePanel() {
  if (aboutImageSrc) {
    return (
      <figure className="overflow-hidden rounded-lg border border-green-950/10 bg-stone-100 shadow-sm">
        <Image
          src={aboutImageSrc}
          alt={businessConfig.about.imageAlt}
          width={1200}
          height={900}
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="aspect-[4/3] w-full object-cover"
        />
      </figure>
    );
  }

  return (
    <div
      className="rounded-lg border border-dashed border-green-900/25 bg-green-950/[0.03] p-6"
      role="img"
      aria-label={businessConfig.about.imageAlt}
    >
      <div className="flex aspect-[4/3] flex-col justify-between rounded-md bg-white p-5 shadow-sm">
        <div className="flex size-12 items-center justify-center rounded-md bg-green-900 text-white">
          <BatteryCharging aria-hidden="true" className="size-6" />
        </div>
        <div>
          <p className="text-xl font-bold tracking-normal text-green-950">
            {businessConfig.about.imageFallbackTitle}
          </p>
          <p className="mt-3 text-sm leading-6 text-stone-600">
            {businessConfig.about.imageFallbackCopy}
          </p>
          <p className="mt-4 text-sm font-semibold text-green-900">
            {businessConfig.about.equipmentNote}
          </p>
        </div>
      </div>
    </div>
  );
}

function ServiceAreaVisual() {
  return (
    <div
      aria-label={businessConfig.serviceArea.visualLabel}
      className="rounded-lg border border-white/20 bg-white p-4 text-green-950 shadow-2xl"
    >
      <div className="relative overflow-hidden rounded-md bg-stone-50 p-5 sm:p-6">
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-900/20" />
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-green-900/20" />
          <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-900/10" />
          <div className="absolute inset-x-6 top-1/2 h-px bg-green-900/10" />
          <div className="absolute inset-y-6 left-1/2 w-px bg-green-900/10" />
        </div>

        <div className="relative z-10 flex justify-center pt-1">
          <div className="inline-flex items-center gap-2 rounded-lg bg-green-950 px-4 py-3 text-white shadow-sm">
            <MapPin aria-hidden="true" className="size-5 text-green-200" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-normal text-green-100">
                {businessConfig.serviceArea.focusLabel}
              </p>
              <p className="text-base font-bold">{businessConfig.serviceFocus.city}</p>
            </div>
          </div>
        </div>

        <ul
          aria-label={businessConfig.serviceArea.priorityLabel}
          className="relative z-10 mt-6 grid gap-2 sm:grid-cols-2"
        >
          {businessConfig.serviceAreas.priority.map((area) => (
            <li
              key={area}
              className="rounded-md border border-green-950/10 bg-white/90 px-3 py-2 text-sm font-semibold text-green-950 shadow-sm"
            >
              {area}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-4 rounded-md border border-green-900/15 bg-green-900/5 px-3 py-3">
          <p className="text-sm font-semibold text-green-950">
            {businessConfig.serviceAreas.nearbyLabel} considered when practical
          </p>
          <p className="mt-1 text-xs leading-5 text-stone-600">
            {businessConfig.serviceArea.nearbyNote}
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-md border border-green-950/10 bg-stone-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-normal text-stone-500">
            {businessConfig.serviceArea.actualServedLabel}
          </p>
          <p className="mt-2 text-lg font-bold">{formatList(businessConfig.serviceAreas.actualServed)}</p>
        </div>
        <div className="rounded-md border border-green-950/10 bg-stone-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-normal text-stone-500">
            {businessConfig.serviceArea.priorityLabel}
          </p>
          <p className="mt-2 text-lg font-bold">
            {businessConfig.serviceAreas.priority.length} Mississauga routes
          </p>
        </div>
        <div className="rounded-md border border-green-950/10 bg-stone-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-normal text-stone-500">
            {businessConfig.serviceArea.nearbyLabel}
          </p>
          <p className="mt-2 text-sm font-semibold leading-6">
            {formatList(businessConfig.serviceAreas.nearbyConsidered)}
          </p>
        </div>
      </div>
    </div>
  );
}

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
      `${businessConfig.serviceFocus.city} is the main focus, especially ${formatList(
        businessConfig.serviceAreas.priority
      )}. Nearby GTA areas are considered depending on route.`
  },
  {
    question: "How do payments work?",
    answer:
      "Payment details are confirmed with the quote. The goal is to keep payment simple and clear before the visit is scheduled."
  }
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
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,0.95fr)_minmax(320px,0.58fr)] lg:items-end lg:px-8 lg:py-24">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-normal text-green-100">
                {businessConfig.hero.eyebrow}
              </p>
              <h1 className="text-4xl font-bold tracking-normal text-white sm:text-5xl lg:text-6xl">
                {businessConfig.hero.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-green-50 sm:text-xl">
                {businessConfig.hero.summary}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  data-testid="hero-primary-cta"
                  href="#quote"
                  className="inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-base font-semibold text-green-950 shadow-sm transition hover:bg-green-50 focus:outline-none focus:ring-4 focus:ring-white/30"
                >
                  {businessConfig.ctas.quote}
                </a>
                <a
                  data-testid="hero-phone-cta"
                  href={businessConfig.phone.href}
                  aria-label={`Call or text ${businessConfig.name} at ${businessConfig.phone.display}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/55 px-5 py-3 text-base font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/20"
                >
                  <Phone aria-hidden="true" className="size-5" />
                  {businessConfig.ctas.callText} {businessConfig.phone.display}
                </a>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {businessConfig.hero.facts.map((fact) => (
                  <div key={fact.value} className="border-l border-green-100/35 pl-3">
                    <p className="text-base font-bold text-white">{fact.value}</p>
                    <p className="mt-1 text-sm leading-5 text-green-100">{fact.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <HeroWorkPreview />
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
                {businessConfig.name} is built around the visible result. The job is not to sell a giant
                program; it is to make the lawn look cared for when the visit is done.
              </p>
            </div>
          </div>
        </section>

        <section id="about" className="bg-white py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8">
            <AboutImagePanel />

            <div>
              <p className="text-sm font-semibold uppercase tracking-normal text-green-800">
                {businessConfig.about.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal text-stone-950 sm:text-4xl">
                {businessConfig.about.title}
              </h2>
              <p className="mt-5 text-base leading-7 text-stone-700 sm:text-lg">
                {businessConfig.about.story}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {businessConfig.about.values.map((value, index) => {
                  const Icon = aboutValueIcons[index] ?? Check;

                  return (
                    <article
                      key={value.title}
                      className="rounded-lg border border-green-950/10 bg-stone-50 p-4 shadow-sm"
                    >
                      <Icon aria-hidden="true" className="size-6 text-green-800" />
                      <h3 className="mt-4 text-base font-semibold text-stone-950">{value.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-stone-600">{value.copy}</p>
                    </article>
                  );
                })}
              </div>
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
              {businessConfig.services.map((service) => {
                const Icon = serviceIcons[service.id];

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
              {businessConfig.pricing.map((item) => (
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
                Real {businessConfig.name} visits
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
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-normal text-green-200">
                {businessConfig.serviceArea.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal sm:text-4xl">
                {businessConfig.serviceArea.title}
              </h2>
              <p className="mt-5 text-lg leading-8 text-green-50">
                {businessConfig.serviceArea.summary}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-white/15 bg-white/10 p-4">
                  <p className="text-2xl font-bold">{businessConfig.serviceFocus.city}</p>
                  <p className="mt-1 text-sm leading-6 text-green-100">
                    {businessConfig.serviceArea.actualServedLabel}
                  </p>
                </div>
                <div className="rounded-lg border border-white/15 bg-white/10 p-4">
                  <p className="text-2xl font-bold">{businessConfig.serviceAreas.priority.length}</p>
                  <p className="mt-1 text-sm leading-6 text-green-100">
                    Priority Mississauga route areas
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-6 text-green-100">
                {businessConfig.serviceArea.privacyNote} {businessConfig.serviceArea.nearbyNote}
              </p>
            </div>

            <ServiceAreaVisual />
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
                {businessConfig.serviceFocus.city} homeowners are prioritized first.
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
              {businessConfig.ctas.quote}
            </a>
          </div>
        </section>
      </main>
      <footer className="border-t border-green-950/10 bg-stone-50 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm text-stone-600 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="font-semibold text-green-950">{businessConfig.name}</p>
          <p>
            Premium lawn cutting for {businessConfig.serviceFocus.city} and{" "}
            {businessConfig.serviceFocus.region} routes.
          </p>
        </div>
      </footer>
    </>
  );
}
