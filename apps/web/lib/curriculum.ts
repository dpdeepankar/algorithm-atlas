import manifest from "../../../content/courses/dsa/manifest.json";
import { buildCurriculumRegistry } from "../../../packages/content-engine/src";

export type CurriculumModule = {
  id: string;
  registryId: string;
  title: string;
  topics: string[];
  level: "Foundation" | "Core" | "Advanced";
  lessonCount: number;
};

export const dsaRegistry = buildCurriculumRegistry(manifest);

export const dsaModules: CurriculumModule[] = dsaRegistry.modules.map((module, index) => ({
  id: String(index + 1).padStart(2, "0"),
  registryId: module.id,
  title: module.title,
  topics: module.topicLabels,
  level: module.level,
  lessonCount: dsaRegistry.getLessonsForModule(module.id).filter((lesson) => lesson.status === "published").length,
}));
