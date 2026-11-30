import { Metadata } from "next";
import { industries } from "@/data/industries";
import IndustryClient from "./IndustryClient";

export function generateStaticParams() {
  return industries.map((ind) => ({
    slug: ind.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) {
    return {
      title: "Industry Practice | Sifratech",
    };
  }
  return {
    title: `${industry.name} Practice | Sifratech`,
    description: industry.heroDescription || industry.subtitle,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <IndustryClient slug={slug} />;
}
