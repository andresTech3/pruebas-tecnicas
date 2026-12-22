import type { Metadata } from "next";
import {
  ALL_EXAMS,
  generateReelScripts,
  getFactoryInventoryStats,
} from "@/lib/exam-factory";
import { FactoryDashboard } from "@/components/FactoryDashboard";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Acceso Privado — Mi Fábrica",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function FabricaPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return <AdminLoginForm />;
  }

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
