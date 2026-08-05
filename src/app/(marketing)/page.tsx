import { CTA } from "@/components/sections/cta";
import { Hero } from "@/components/sections/hero";
import { HomeExplore } from "@/components/sections/home-explore";
import { HomeProductsPreview } from "@/components/sections/home-products-preview";
import { HomeSolutionsPreview } from "@/components/sections/home-solutions-preview";
import { Platform } from "@/components/sections/platform";

export default function Home() {
  return (
    <>
      <Hero />
      <HomeExplore />
      <HomeProductsPreview />
      <HomeSolutionsPreview />
      <Platform />
      <CTA />
    </>
  );
}
