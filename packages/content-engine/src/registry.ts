import type {
  CurriculumManifest,
  CurriculumRegistry,
  Domain,
  Lesson,
  CurriculumModule,
} from "./types";
import { parseCurriculumManifest } from "./validation";

function bySequence<T extends { sequence: number }>(items: T[]): T[] {
  return [...items].sort((left, right) => left.sequence - right.sequence);
}

export function buildCurriculumRegistry(input: unknown): CurriculumRegistry {
  const manifest: CurriculumManifest = parseCurriculumManifest(input);
  const domains = bySequence(manifest.domains);
  const modules = domains.flatMap((domain) =>
    bySequence(manifest.modules.filter((module) => module.domainId === domain.id)),
  );
  const lessons = modules.flatMap((module) =>
    bySequence(manifest.lessons.filter((lesson) => lesson.moduleId === module.id)),
  );
  const domainById = new Map<string, Domain>(domains.map((item) => [item.id, item]));
  const moduleById = new Map<string, CurriculumModule>(modules.map((item) => [item.id, item]));
  const lessonById = new Map<string, Lesson>(lessons.map((item) => [item.id, item]));

  return {
    course: manifest.course,
    domains,
    modules,
    lessons,
    getDomain: (id) => domainById.get(id),
    getModule: (id) => moduleById.get(id),
    getLesson: (id) => lessonById.get(id),
    getLessonsForModule: (moduleId) =>
      bySequence(lessons.filter((lesson) => lesson.moduleId === moduleId)),
    getModulesForDomain: (domainId) =>
      bySequence(modules.filter((module) => module.domainId === domainId)),
    getLessonRoute: (lessonId) => {
      const lesson = lessonById.get(lessonId);
      const parent = lesson ? moduleById.get(lesson.moduleId) : undefined;
      return lesson && parent ? `/learn/${manifest.course.slug}/${parent.slug}/${lesson.slug}` : undefined;
    },
  };
}
