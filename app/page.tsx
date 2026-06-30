import { Hero } from "@/components/hero/Hero";
import { NationalDashboard } from "@/components/dashboard/NationalDashboard";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function HomePage() {
  return (
    <main id="world">
      <Hero />
      <NationalDashboard />
      <SiteFooter />
    </main>
  );
}
