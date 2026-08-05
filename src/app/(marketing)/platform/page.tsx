import { Platform } from "@/components/sections/platform";
import { CTA } from "@/components/sections/cta";
import { constructMetadata } from "@/lib/utils";

export const metadata = constructMetadata({
  title: "Platform",
  description: "From silicon to fleet — device, edge, control plane, and ops in one stack.",
});

export default function PlatformPage() {
  return (
    <>
      <Platform />
      <CTA />
    </>
  );
}
