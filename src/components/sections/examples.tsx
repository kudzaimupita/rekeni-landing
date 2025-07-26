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
  code: string;
}


const featureOptions: FeatureOption[] = [
  {
    id: 1,
    img: BuilderFeature,
    title: "Visual Builder",
    description: "Design a to-do app visually and let servly generate the backend, database, and auth.",
    code: `// Drag and drop UI in servly\n// AI prompt: 'Add user authentication and a tasks database'\n// servly generates code...`,
  },
  {
    id: 2,
    img: StyleFeature,
    title: "Fine grain control",
    description:
      "Set up multiple AI agents to work together on a complex task.",
    code: `Image`,
  },
  {
    id: 3,
    img: AIFeature,
    title: "Use AI anywhere",
    description: "AI shouldnt be an after thought",
    code: `AI`,
  },
  {
    id: 4,
    img: DatabaseFeature,
    title: "Full Backend Tools",
    description:
      "From databases to controllers",
    code: `Backend`,
  },
];

export async function Examples() {
  const features = await Promise.all(
    featureOptions.map(async (feature) => ({
      ...feature,
      code: await codeToHtml(feature.code, {
        lang: "typescript",
        theme: "github-dark",
      }),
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
