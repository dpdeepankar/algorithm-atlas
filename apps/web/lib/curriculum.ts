import dsaManifest from "../../../content/courses/dsa/manifest.json";
import ignouManifest from "../../../content/courses/ignou-mcs-208/manifest.json";
import { buildCurriculumRegistry } from "../../../packages/content-engine/src";

export type CurriculumModule = {
  id: string;
  registryId: string;
  title: string;
  topics: string[];
  level: "Foundation" | "Core" | "Advanced";
  lessonCount: number;
};

export const dsaRegistry = buildCurriculumRegistry(dsaManifest);
export const ignouRegistry = buildCurriculumRegistry(ignouManifest);
export const curriculumRegistries = [dsaRegistry, ignouRegistry];

export function getCurriculumRegistry(courseSlug: string) {
  return curriculumRegistries.find((registry) => registry.course.slug === courseSlug);
}

function mapModules(registry: typeof dsaRegistry): CurriculumModule[] {
  return registry.modules.map((module, index) => ({
    id: String(index + 1).padStart(2, "0"),
    registryId: module.id,
    title: module.title,
    topics: module.topicLabels,
    level: module.level,
    lessonCount: registry.getLessonsForModule(module.id).filter((lesson) => lesson.status === "published").length,
  }));
}

export const dsaModules = mapModules(dsaRegistry);
export const ignouModules = mapModules(ignouRegistry);
