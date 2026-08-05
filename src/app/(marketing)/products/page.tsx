import { Features } from "@/components/sections/features";
import { CTA } from "@/components/sections/cta";
import { constructMetadata } from "@/lib/utils";

export const metadata = constructMetadata({
  title: "Products",
  description: "Production IoT hardware — relays, sensors, vision, and energy on one platform.",
});

export default function ProductsPage() {
  return (
    <>
      <Features />
      <CTA />
    </>
  );
}
