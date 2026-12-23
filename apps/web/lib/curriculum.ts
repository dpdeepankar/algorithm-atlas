import dsaManifest from "../../../content/courses/dsa/manifest.json";
import legacyLessonIds from "../../../content/courses/dsa/legacy-lesson-id-map.json";
import legacyRoutes from "../../../content/courses/dsa/legacy-route-map.json";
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
export const curriculumRegistries = [dsaRegistry];

export function getCurriculumRegistry(courseSlug: string) {
  return courseSlug === "dsa" || courseSlug === "ignou-mcs-208" ? dsaRegistry : undefined;
}

export function getLegacyLessonRoute(courseSlug: string, moduleSlug: string, lessonSlug: string) {
  if (courseSlug !== "ignou-mcs-208") return undefined;
  return (legacyRoutes as Record<string, string>)[moduleSlug + "/" + lessonSlug];
}

export const legacyLessonIdMap = legacyLessonIds as Record<string, string>;

function mapModules(): CurriculumModule[] {
  return dsaRegistry.modules.map((module, index) => ({
    id: String(index + 1).padStart(2, "0"),
    registryId: module.id,
    title: module.title,
    topics: module.topicLabels,
    level: module.level,
    lessonCount: dsaRegistry.getLessonsForModule(module.id).filter((lesson) => lesson.status === "published").length,
  }));
}

export const dsaModules = mapModules();
