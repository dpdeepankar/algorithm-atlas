import dsaManifest from "../../../content/courses/dsa/manifest.json";
import statisticalTechniquesManifest from "../../../content/courses/statistical-techniques/manifest.json";
import dbmsManifest from "../../../content/courses/dbms/manifest.json";
import terraformMasteryManifest from "../../../content/courses/terraform-mastery/manifest.json";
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
export const statisticalTechniquesRegistry = buildCurriculumRegistry(statisticalTechniquesManifest);
export const dbmsRegistry = buildCurriculumRegistry(dbmsManifest);
export const terraformMasteryRegistry = buildCurriculumRegistry(terraformMasteryManifest);
export const curriculumRegistries = [dsaRegistry, statisticalTechniquesRegistry, dbmsRegistry, terraformMasteryRegistry];

export function getCurriculumRegistry(courseSlug: string) {
  if (courseSlug === "dsa" || courseSlug === "ignou-mcs-208") return dsaRegistry;
  if (courseSlug === "statistical-techniques") return statisticalTechniquesRegistry;
  if (courseSlug === "dbms") return dbmsRegistry;
  if (courseSlug === "terraform-mastery") return terraformMasteryRegistry;
  return undefined;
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
