import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyContact } from "@/components/layout/StickyContact";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductDetail } from "@/components/sections/ProductDetail";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { productDetails } from "@/content/products";

type Params = { slug: string };

export async function generateStaticParams() {
  return Object.keys(productDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = productDetails[slug as keyof typeof productDetails];
  if (!product) return {};
  return {
    title: product.eyebrow,
    description: product.sub,
    alternates: { canonical: `/infrastructure/${product.slug}` },
    openGraph: {
      title: `${product.eyebrow} — InfraSingularity`,
      description: product.sub,
      url: `/infrastructure/${product.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.eyebrow} — InfraSingularity`,
      description: product.sub,
    },
  };
}

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://infrasingularity.com");

export default async function InfraProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const product = productDetails[slug as keyof typeof productDetails];
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Infrastructure", item: `${SITE_URL}/infrastructure` },
          { "@type": "ListItem", position: 3, name: product.eyebrow, item: `${SITE_URL}/infrastructure/${product.slug}` },
        ],
      },
      {
        "@type": "Service",
        name: product.eyebrow,
        description: product.sub,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: "Global",
        url: `${SITE_URL}/infrastructure/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow={product.eyebrow}
          title={product.title}
          sub={product.sub}
        />
        <ProductDetail product={product} />
        <FinalCTA />
      </main>
      <Footer />
      <StickyContact />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
