import { Metadata } from "next";
import { products } from "@/data/products";
import ProductClient from "./ProductClient";

export function generateStaticParams() {
  return Object.values(products).map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = Object.values(products).find((p) => p.slug === slug);
  if (!product) {
    return {
      title: "Practice Blueprint | Sifratech",
    };
  }
  return {
    title: `${product.title} Practice | Sifratech`,
    description: product.heroDescription || product.description,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductClient slug={slug} />;
}
