import type { Metadata } from "next";
import {
  ALL_EXAMS,
  generateReelScripts,
  getFactoryInventoryStats,
} from "@/lib/exam-factory";
import { FactoryDashboard } from "@/components/FactoryDashboard";

export const metadata: Metadata = {
  title: "Mi Fábrica — Panel Interno ApruebaYa",
  robots: {
    index: false,
    follow: false,
  },
};

export default function FabricaPage() {
  const stats = getFactoryInventoryStats();
  const reelScripts = generateReelScripts(20);
  const publishedSlugs = ALL_EXAMS.map((e) => ({
    slug: e.slug,
    title: e.shortTitle,
    countryFlag: e.countryFlag,
    questions: e.questions.length,
  }));

  return (
    <FactoryDashboard
      stats={stats}
      reelScripts={reelScripts}
      publishedSlugs={publishedSlugs}
    />
  );
}
