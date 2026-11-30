import { Metadata } from "next";
import { caseStudies } from "@/data/case-studies";
import CaseStudyClient from "./CaseStudyClient";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({
    slug: cs.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((item) => item.slug === slug);
  if (!cs) {
    return {
      title: "Case Study | Sifratech",
    };
  }
  return {
    title: `${cs.title} | Sifratech Case Study`,
    description: cs.subtitle,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CaseStudyClient slug={slug} />;
}
