import { FeatureSelector } from "@/components/feature-selector";
import { Section } from "@/components/section";
import { codeToHtml } from "shiki";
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
    title: "Visual Builder",
    description: "Drag and drop your UI while AI generates the backend, database schemas, and auth flows.",
  },
  {
    id: 2,
    img: StyleFeature,
    title: "Fine grain control",
    description:
      "Jump from visual to code anytime. Override AI outputs. Perfect every detail manually."
  },
  {
    id: 3,
    img: BuilderFeature,
    title: "Real-time Everything",
    description: "WebSockets pre-configured. Build live dashboards and real-time chats without the setup."
  },
  {
    id: 4,
    img: DatabaseFeature,
    title: "Full Backend Tools",
    description:
      "Design schemas, write controllers, manage APIs. Professional backend made accessible."
  },
];

export async function Examples() {
  const features = await Promise.all(
    featureOptions.map(async (feature) => ({
      ...feature
      // code: await codeToHtml(feature.code, {
      //   lang: "typescript",
      //   theme: "github-dark",
      // }),
    }))
  );

  return (
    <Section id="examples" title="Features">
      <div className="border-x border-t">
        <FeatureSelector features={features} />
      </div>
    </Section>
  );
}
