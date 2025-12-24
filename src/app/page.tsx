import { Pointer } from "@/components/magic-ui/cursor";
import { Blog } from "@/components/sections/blog";
import { Community } from "@/components/sections/community";
import { CTA } from "@/components/sections/cta";
import { Examples } from "@/components/sections/examples";
import { Features } from "@/components/sections/features";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Logos } from "@/components/sections/logos";
import { Pricing } from "@/components/sections/pricing";
import { Showcase } from "@/components/sections/showcase";
import { Statistics } from "@/components/sections/statistics";
import { Testimonials } from "@/components/sections/testimonials";
import { UseCases } from "@/components/sections/use-cases";
import { ValueProps } from "@/components/sections/value-props";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      {/* <Showcase /> */}
      <Logos />
      <ValueProps />
      <Examples />
      {/* <UseCases /> */}
      {/* <Features /> */}
      {/* <Statistics /> */}
      {/* <Testimonials /> */}
      {/* <Community /> */}
      {/* <Blog /> */}
      <Pricing />
      <CTA />

      <Footer />
      {/* <Pointer /> */}
    </main>
  );
}
