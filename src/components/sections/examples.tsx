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
    title: "Visual Component Builder",
    description: "Design components with a drag-and-drop interface. Real-time preview, responsive breakpoints, and Tailwind CSS support built-in.",
  },
  {
    id: 2,
    img: StyleFeature,
    title: "Framework Agnostic",
    description:
      "One component runs in React, Vue, Svelte, Angular, and Solid. No rebuilding, no transpilation—native rendering everywhere."
  },
  {
    id: 3,
    img: BuilderFeature,
    title: "Universal Registry",
    description: "Publish components with semantic versioning. Share across teams, track usage, and roll back anytime."
  },
  {
    id: 4,
    img: DatabaseFeature,
    title: "Full TypeScript Support",
    description:
      "Generate typed component wrappers with the CLI. Full autocomplete, prop validation, and AI context for modern IDEs."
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
