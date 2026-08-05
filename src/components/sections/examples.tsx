import { FeatureSelector } from "@/components/feature-selector";
import { Section } from "@/components/section";
import AIFeature from '@/assets/img/features/ai.png';
import BuilderFeature from '@/assets/img/features/builder.png';
import DatabaseFeature from '@/assets/img/features/database.png';
import StyleFeature from '@/assets/img/features/style.png';

interface FeatureOption {
  id: number;
  img: any;
  title: string;
  description: string;
}


const featureOptions: FeatureOption[] = [
  {
    id: 1,
    img: AIFeature,
    title: "Next-Gen Device Line",
    description:
      "Relays, meters, hubs, and sensors engineered as one hardware family—provision in minutes, control for years.",
  },
  {
    id: 2,
    img: StyleFeature,
    title: "Cloud Control Plane",
    description:
      "One portal for every site. Live state, remote switching, energy history, and team access out of the box.",
  },
  {
    id: 3,
    img: BuilderFeature,
    title: "Edge-Native Firmware",
    description:
      "Devices dial out over MQTT, reconnect resiliently, and stay online without babysitting the LAN.",
  },
  {
    id: 4,
    img: DatabaseFeature,
    title: "Energy & Automation",
    description:
      "See every watt, schedule every load, and automate buildings with hardware that speaks the cloud fluently.",
  },
];

export async function Examples() {
  const features = await Promise.all(
    featureOptions.map(async (feature) => ({
      ...feature
    }))
  );

  return (
    <Section id="technology" title="Technology">
      <div className="border-x border-t">
        <FeatureSelector features={features} />
      </div>
    </Section>
  );
}
