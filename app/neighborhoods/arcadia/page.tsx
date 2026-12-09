import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import { realscoutRange } from "@/lib/realscout-ranges";
import Link from "next/link";
import { Phone, MapPin, Home } from "lucide-react";
import type { Metadata } from "next";
import { combineSchemas, schemaToJsonLd } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";
import { selfCanonicalMetadata } from "@/lib/page-metadata";
import AgentPhoto from "@/components/AgentPhoto";
import PageIllustration from "@/components/PageIllustration";
import { arcadiaMarket, usd } from "@/lib/arcadia-market";

const canonicalUrl = "https://www.arcadiahomeslasvegas.com/neighborhoods/arcadia";
const arcadiaTitle = "Arcadia Homes Summerlin West 89138 | Dr. Jan Duffy";
const arcadiaDescription =
  "SHAWOOD at Arcadia in Grand Park village—40 gated luxury homes, three floor plans. Buyer's agent Dr. Jan Duffy. (702) 500-0337.";

// Image alt template for Arcadia: "[Subject] – Arcadia luxury new construction, Summerlin West Las Vegas 89138, Grand Park Village"

export const metadata: Metadata = {
  title: arcadiaTitle,
  description: arcadiaDescription,
  keywords: [
    "Arcadia homes Las Vegas",
    "Arcadia Las Vegas 89138",
    "luxury new construction Summerlin West",
    "Arcadia Summerlin floor plans",
    "Grand Park Village Summerlin new homes",
    "Japanese inspired luxury homes Las Vegas",
    "gated community Summerlin West",
    "SHAWOOD Arcadia",
  ],
  openGraph: {
    title: arcadiaTitle,
    description: arcadiaDescription,
    url: canonicalUrl,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: siteConfig.ogImage.path,
        width: siteConfig.ogImage.width,
        height: siteConfig.ogImage.height,
        alt: siteConfig.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: arcadiaTitle,
    description: arcadiaDescription,
    images: [siteConfig.ogImage.path],
  },
  ...selfCanonicalMetadata,
};

// AEO FAQ verbatim (plan)
const arcadiaFaqs = [
  {
    q: "What are Arcadia homes in Las Vegas?",
    a: "Arcadia is a gated community of 40 luxury single-family homes in Summerlin West, Las Vegas 89138, located in Grand Park Village near Red Rock Canyon. Homes range from 3,176 to 3,399 sq ft with Japanese-inspired design, eco-friendly construction, and builder base prices from $1,444,990 (December 2026).",
  },
  {
    q: "How many homes are in Arcadia Summerlin?",
    a: "Arcadia is a boutique gated community with just 40 single-family homes in Summerlin West, Las Vegas.",
  },
  {
    q: "What floor plans are available at Arcadia Las Vegas?",
    a: "Arcadia offers three floor plans — Bristlecone (3,176 sq ft, 3 bed/4.5 bath from $1,444,990), Juniper (3,209 sq ft, 4 bed/4.5 bath), and Pinyon (3,399 sq ft, 4 bed/4.5 bath with bonus room) — all two-story with 3-car garages.",
  },
  {
    q: "Who can represent buyers at Arcadia in Las Vegas?",
    a: "Dr. Jan Duffy of Arcadia Homes Las Vegas is a buyer's agent who helps clients purchase at SHAWOOD at Arcadia. Contact: (702) 500-0337 or arcadiahomeslasvegas.com.",
  },
  {
    q: "Are there eco-friendly homes in Summerlin West?",
    a: "Yes. Arcadia in Summerlin West features precision-engineered, sustainably built luxury homes with fire-resistant exteriors and wellness-focused design, with builder base prices from about $1.44M.",
  },
];

const arcadiaPlaceSchema = {
  "@context": "https://schema.org",
  "@type": "Place",
  "@id": `${canonicalUrl}#place`,
  name: "Arcadia at Grand Park",
  description:
    "Gated SHAWOOD neighborhood of 40 luxury single-family homes in Grand Park village, Summerlin West, Las Vegas. Japanese-inspired design and eco-conscious construction.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    postalCode: "89138",
    addressCountry: "US",
  },
  containedInPlace: {
    "@type": "Place",
    name: "Grand Park village",
    containedInPlace: {
      "@type": "Place",
      name: "Summerlin",
      containedInPlace: {
        "@type": "City",
        name: "Las Vegas",
        addressRegion: "NV",
        addressCountry: "US",
      },
    },
  },
  numberOfAccommodationUnits: 40,
  sameAs: [
    "https://shawood.com/community/arcadia/",
    "https://summerlin.com/shawood-at-arcadia-opens-first-nevada-neighborhood-in-summerlin/",
  ],
};

const arcadiaStructuredData = combineSchemas(
  arcadiaPlaceSchema,
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    name: "Arcadia Homes Summerlin West | Dr. Jan Duffy",
    url: canonicalUrl,
    isPartOf: { "@id": `${siteConfig.url}#website` },
    about: { "@id": `${canonicalUrl}#place` },
    dateModified: "2026-12-09",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    mainEntity: arcadiaFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  },
);

const floorplans = [
  {
    name: "Bristlecone",
    sqft: "3,176",
    beds: 3,
    baths: "4.5",
    price: usd(arcadiaMarket.plans.find((p) => p.name === "Bristlecone")!.basePrice),
    features: ["Spacious great room and loggia", "Dual closets in primary suite", "Fitness room"],
  },
  {
    name: "Juniper",
    sqft: "3,209",
    beds: 4,
    baths: "4.5",
    price: usd(arcadiaMarket.plans.find((p) => p.name === "Juniper")!.basePrice),
    features: ["First-floor ensuite guest room", "Pocket office/workspace"],
  },
  {
    name: "Pinyon",
    sqft: "3,399",
    beds: 4,
    baths: "5.5",
    price: usd(arcadiaMarket.plans.find((p) => p.name === "Pinyon")!.basePrice),
    features: ["Bonus room", "First-floor flexible room for work or play"],
  },
];

export default function ArcadiaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemaToJsonLd(arcadiaStructuredData) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="max-w-6xl mx-auto mb-6">
            <nav className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              {" / "}
              <Link href="/neighborhoods" className="hover:text-blue-600">Neighborhoods</Link>
              {" / "}
              <span className="text-slate-900">Arcadia</span>
            </nav>
          </div>

          <PageIllustration scene="new-build" label="Illustration of new home framing under construction" />
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Arcadia Homes Las Vegas
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Arcadia Homes Las Vegas — Luxury New Construction Summerlin West 89138
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              <strong>Arcadia</strong> is a gated community of 40 luxury single-family
              homes in Summerlin West, Las Vegas 89138, located in Grand Park Village near Red Rock
              Canyon. Homes feature Japanese-inspired design, eco-friendly luxury construction, and
              builder base prices from about $1.44M.
            </p>
          </div>
          <RealScoutListings compact {...realscoutRange("/neighborhoods/arcadia")} />

          {/* Citable GEO block: What is Arcadia */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              What Is Arcadia in Summerlin Las Vegas?
            </h2>
            <div className="prose prose-lg max-w-none text-slate-700">
              <p>
                Arcadia is a gated community of 40 luxury single-family homes in
                Summerlin West, Las Vegas 89138, in Grand Park Village near Red Rock Canyon. The
                community offers three floor plans (Bristlecone, Juniper, Pinyon) from 3,176 to
                3,399 sq ft, with Japanese-inspired design, eco-friendly construction, and builder
                base prices from about $1.44M.
              </p>
            </div>
          </section>

          {/* Arcadia Summerlin Floor Plans */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Arcadia Summerlin Floor Plans
            </h2>
            <p className="text-slate-600 mb-8">
              Arcadia offers three single-family home floor plans, each with two-story elevations
              and three-bay garages.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {floorplans.map((plan) => (
                <div
                  key={plan.name}
                  className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Home className="h-6 w-6 text-blue-600" />
                    <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                  </div>
                  <div className="text-slate-600 text-sm space-y-1 mb-4">
                    <p><strong>{plan.sqft} sq ft</strong></p>
                    <p>{plan.beds} bedrooms · {plan.baths} baths</p>
                    <p className="text-blue-600 font-semibold text-base mt-2">From {plan.price}</p>
                  </div>
                  <ul className="text-slate-600 text-sm space-y-2">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="text-green-600 shrink-0">•</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* What Makes Construction Unique */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Japanese-Inspired, Eco-Friendly Luxury Construction
            </h2>
            <div className="prose prose-lg max-w-none text-slate-700">
              <p>
                Arcadia features precision-engineered, sustainably built luxury homes with
                fire-resistant exteriors and wellness-focused design. Nature-inspired interiors
                include spacious great rooms and private balconies, blending indoor and outdoor
                living. The gated community Summerlin West offers versatile spaces for fitness,
                work, and relaxation.
              </p>
            </div>
          </section>

          {/* Grand Park Village */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Grand Park Village Summerlin</h2>
            <div className="flex items-start gap-3 mb-4">
              <MapPin className="h-6 w-6 text-blue-600 shrink-0 mt-1" />
              <div className="prose prose-lg max-w-none text-slate-700">
                <p>
                  Arcadia is in Summerlin&apos;s <strong>Grand Park village</strong>, one of several
                  neighborhoods near the village&apos;s namesake park—Grand Park—the largest park to
                  date in the community upon completion (90 acres). Grand Park is being built
                  in phases; its first phase, about 21 acres, opened in March 2026 with ball fields, pickleball
                  courts, and a splash pad.
                </p>
              </div>
            </div>
          </section>

          {/* Dr. Jan Duffy Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                &quot;Arcadia represents the best of Summerlin: new construction with a focus on
                wellness, sustainability, and thoughtful design. I help buyers navigate new
                construction and find the right floor plan and lot for their lifestyle.&quot;
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                <span className="inline-flex items-center gap-3 not-italic">
                  <AgentPhoto size={48} />
                  <span>— Dr. Jan Duffy, Arcadia Homes Las Vegas</span>
                </span>
              </cite>
            </div>
          </section>

          {/* FAQ Section — 5 AEO Q&As verbatim */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions About Arcadia
            </h2>
            <div className="space-y-6">
              {arcadiaFaqs.map((faq, index) => (
                <div key={index} className="bg-white border border-slate-200 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Internal links */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Explore More</h2>
            <ul className="flex flex-wrap gap-4 text-blue-600">
              <li>
                <Link href="/neighborhoods/arcadia/market-report" className="hover:underline">
                  Arcadia market report
                </Link>
              </li>
              <li>
                <Link href="/neighborhoods/summerlin" className="hover:underline">
                  Luxury new construction Summerlin West
                </Link>
              </li>
              <li>
                <Link href="/new-construction" className="hover:underline">
                  New construction Summerlin
                </Link>
              </li>
              <li>
                <Link href="/luxury-homes" className="hover:underline">
                  Luxury homes Las Vegas
                </Link>
              </li>
              <li>
                <Link href="/home-valuation" className="hover:underline">
                  Home valuation
                </Link>
              </li>
            </ul>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore Arcadia Homes Las Vegas</h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact Dr. Jan Duffy for current
              availability, floor plan details, and expert guidance on Arcadia and Summerlin West
              new construction.
            </p>
            <a
              href="tel:+17025000337"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call (702) 500-0337
            </a>
            <p className="mt-4 text-blue-200 text-sm">
              Email:{" "}
              <a
                href="mailto:DrDuffy@arcadiahomeslasvegas.com"
                className="underline hover:text-white"
              >
                DrDuffy@arcadiahomeslasvegas.com
              </a>
            </p>
            <p className="mt-2 text-blue-200 text-sm">
              Dr. Jan Duffy | Arcadia Homes Las Vegas
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
