import type {
  ContentStatus,
  CurriculumManifest,
  Domain,
  LearningLevel,
  Lesson,
  ValidationIssue,
  CurriculumModule,
  Course,
} from "./types";

const LEVELS = new Set<LearningLevel>(["Foundation", "Core", "Advanced"]);
const STATUSES = new Set<ContentStatus>(["draft", "published"]);
const DIFFICULTIES = new Set(["Introductory", "Intermediate", "Advanced"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(isString);
}

function addIssue(issues: ValidationIssue[], code: string, path: string, message: string) {
  issues.push({ code, path, message });
}

function validateObject(
  value: unknown,
  required: string[],
  path: string,
  issues: ValidationIssue[],
): value is Record<string, unknown> {
  if (!isRecord(value)) {
    addIssue(issues, "invalid_type", path, "Expected an object.");
    return false;
  }
  required.forEach((field) => {
    if (!isString(value[field])) {
      addIssue(issues, "required_string", `${path}.${field}`, `Expected a non-empty string for "${field}".`);
    }
  });
  return true;
}

function validateSequence(value: unknown, path: string, issues: ValidationIssue[]) {
  if (!Number.isInteger(value) || Number(value) < 1) {
    addIssue(issues, "invalid_sequence", path, "Sequence must be a positive integer.");
  }
}

function validateCourse(value: unknown, issues: ValidationIssue[]): value is Course {
  if (!validateObject(value, ["id", "slug", "title", "description"], "course", issues)) return false;
  if (!Number.isInteger(value.version) || Number(value.version) < 1) {
    addIssue(issues, "invalid_version", "course.version", "Version must be a positive integer.");
  }
  if (!isStringArray(value.domainIds)) {
    addIssue(issues, "invalid_domain_ids", "course.domainIds", "Expected an array of domain identifiers.");
  } else if (new Set(value.domainIds).size !== value.domainIds.length) {
    addIssue(issues, "duplicate_reference", "course.domainIds", "Domain identifiers must be unique.");
  }
  return true;
}

function validateDomains(value: unknown, issues: ValidationIssue[]): value is Domain[] {
  if (!Array.isArray(value)) {
    addIssue(issues, "invalid_type", "domains", "Expected an array.");
    return false;
  }
  if (!value.every(isRecord)) {
    addIssue(issues, "invalid_type", "domains", "Every array entry must be an object.");
    return false;
  }
  value.forEach((item, index) => {
    const path = `domains[${index}]`;
    if (!validateObject(item, ["id", "courseId", "slug", "title", "description"], path, issues)) return;
    validateSequence(item.sequence, `${path}.sequence`, issues);
    if (!LEVELS.has(item.level as LearningLevel)) {
      addIssue(issues, "invalid_level", `${path}.level`, "Level must be Foundation, Core, or Advanced.");
    }
  });
  return true;
}

function validateModules(value: unknown, issues: ValidationIssue[]): value is CurriculumModule[] {
  if (!Array.isArray(value)) {
    addIssue(issues, "invalid_type", "modules", "Expected an array.");
    return false;
  }
  if (!value.every(isRecord)) {
    addIssue(issues, "invalid_type", "modules", "Every array entry must be an object.");
    return false;
  }
  value.forEach((item, index) => {
    const path = `modules[${index}]`;
    if (!validateObject(item, ["id", "courseId", "domainId", "slug", "title", "description"], path, issues)) return;
    validateSequence(item.sequence, `${path}.sequence`, issues);
    if (!LEVELS.has(item.level as LearningLevel)) {
      addIssue(issues, "invalid_level", `${path}.level`, "Level must be Foundation, Core, or Advanced.");
    }
    if (!isStringArray(item.topicLabels) || item.topicLabels.length === 0) {
      addIssue(issues, "invalid_topics", `${path}.topicLabels`, "Expected at least one non-empty topic label.");
    }
  });
  return true;
}

function validateLessons(value: unknown, issues: ValidationIssue[]): value is Lesson[] {
  if (!Array.isArray(value)) {
    addIssue(issues, "invalid_type", "lessons", "Expected an array.");
    return false;
  }
  if (!value.every(isRecord)) {
    addIssue(issues, "invalid_type", "lessons", "Every array entry must be an object.");
    return false;
  }
  value.forEach((item, index) => {
    const path = `lessons[${index}]`;
    if (!validateObject(item, ["id", "courseId", "domainId", "moduleId", "slug", "title", "summary", "contentPath"], path, issues)) return;
    validateSequence(item.sequence, `${path}.sequence`, issues);
    if (!Number.isInteger(item.estimatedMinutes) || Number(item.estimatedMinutes) < 1) {
      addIssue(issues, "invalid_estimate", `${path}.estimatedMinutes`, "Estimated minutes must be a positive integer.");
    }
    if (!DIFFICULTIES.has(String(item.difficulty))) {
      addIssue(issues, "invalid_difficulty", `${path}.difficulty`, "Difficulty is not supported.");
    }
    if (!STATUSES.has(item.status as ContentStatus)) {
      addIssue(issues, "invalid_status", `${path}.status`, "Status must be draft or published.");
    }
    if (!isStringArray(item.conceptIds) || !isStringArray(item.prerequisiteLessonIds)) {
      addIssue(issues, "invalid_relationships", path, "Concept and prerequisite references must be arrays of non-empty identifiers.");
    }
    if (isString(item.contentPath) && (
      !item.contentPath.startsWith("courses/") ||
      !item.contentPath.endsWith(".mdx") ||
      item.contentPath.split("/").includes("..") ||
      item.contentPath.includes("\\") ||
      item.contentPath.startsWith("/")
    )) {
      addIssue(issues, "unsafe_content_path", `${path}.contentPath`, "Content paths must be relative .mdx paths under courses/ and cannot traverse directories.");
    }
  });
  return true;
}

function checkUniqueIds(items: unknown[], path: string, issues: ValidationIssue[]) {
  const seen = new Set<string>();
  items.forEach((item, index) => {
    if (!isRecord(item) || !isString(item.id)) return;
    if (seen.has(item.id)) addIssue(issues, "duplicate_id", `${path}[${index}].id`, `Duplicate identifier "${item.id}".`);
    seen.add(item.id);
  });
}

function checkScopedUnique(
  items: Array<{ slug: string; sequence: number; parent: string }>,
  path: string,
  issues: ValidationIssue[],
) {
  const slugs = new Set<string>();
  const sequences = new Set<string>();
  items.forEach((item, index) => {
    const slugKey = `${item.parent}:${item.slug}`;
    const sequenceKey = `${item.parent}:${item.sequence}`;
    if (slugs.has(slugKey)) addIssue(issues, "duplicate_slug", `${path}[${index}].slug`, "Slug must be unique within its parent.");
    if (sequences.has(sequenceKey)) addIssue(issues, "duplicate_sequence", `${path}[${index}].sequence`, "Sequence must be unique within its parent.");
    slugs.add(slugKey);
    sequences.add(sequenceKey);
  });
}

function detectPrerequisiteCycles(lessons: Lesson[], issues: ValidationIssue[]) {
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const visiting = new Set<string>();
  const visited = new Set<string>();

  function visit(id: string) {
    if (visited.has(id)) return;
    if (visiting.has(id)) {
      addIssue(issues, "prerequisite_cycle", `lessons.${id}.prerequisiteLessonIds`, "Prerequisite relationships must form a directed acyclic graph.");
      return;
    }
    visiting.add(id);
    const lesson = byId.get(id);
    if (lesson && Array.isArray(lesson.prerequisiteLessonIds)) {
      lesson.prerequisiteLessonIds.forEach((dependency) => {
        if (byId.has(dependency)) visit(dependency);
      });
    }
    visiting.delete(id);
    visited.add(id);
  }

  lessons.forEach((lesson) => visit(lesson.id));
}

export function validateCurriculumManifest(input: unknown): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (!isRecord(input)) {
    return [{ code: "invalid_manifest", path: "$", message: "Expected a curriculum manifest object." }];
  }

  const courseValid = validateCourse(input.course, issues);
  const courseRecord = isRecord(input.course) ? input.course : undefined;
  const courseId = courseRecord && isString(courseRecord.id) ? courseRecord.id : undefined;
  const declaredDomainIds = courseRecord && isStringArray(courseRecord.domainIds) ? courseRecord.domainIds : [];
  const domainsValid = validateDomains(input.domains, issues);
  const modulesValid = validateModules(input.modules, issues);
  const lessonsValid = validateLessons(input.lessons, issues);
  const domains = domainsValid ? input.domains as Domain[] : [];
  const modules = modulesValid ? input.modules as CurriculumModule[] : [];
  const lessons = lessonsValid ? input.lessons as Lesson[] : [];

  if (courseValid && courseId !== undefined) {
    const declared = new Set(declaredDomainIds);
    const actual = new Set(domains.map((domain) => domain.id));
    domains.forEach((domain, index) => {
      if (domain.courseId !== courseId) addIssue(issues, "course_mismatch", `domains[${index}].courseId`, "Domain belongs to a different course.");
      if (!declared.has(domain.id)) addIssue(issues, "undeclared_domain", `domains[${index}].id`, "Domain is not declared by its course.");
    });
    declaredDomainIds.forEach((id, index) => {
      if (!actual.has(id)) addIssue(issues, "unknown_domain", `course.domainIds[${index}]`, `Unknown domain "${id}".`);
    });
  }

  const domainById = new Map(domains.map((domain) => [domain.id, domain]));
  const moduleById = new Map(modules.map((module) => [module.id, module]));
  const lessonIds = new Set(lessons.map((lesson) => lesson.id));

  modules.forEach((module, index) => {
    if (!domainById.has(module.domainId)) addIssue(issues, "unknown_domain", `modules[${index}].domainId`, `Unknown domain "${module.domainId}".`);
    if (courseId !== undefined && module.courseId !== courseId) addIssue(issues, "course_mismatch", `modules[${index}].courseId`, "Module belongs to a different course.");
  });

  lessons.forEach((lesson, index) => {
    const parentModule = moduleById.get(lesson.moduleId);
    if (!domainById.has(lesson.domainId)) addIssue(issues, "unknown_domain", `lessons[${index}].domainId`, `Unknown domain "${lesson.domainId}".`);
    if (!parentModule) addIssue(issues, "unknown_module", `lessons[${index}].moduleId`, `Unknown module "${lesson.moduleId}".`);
    if (parentModule && parentModule.domainId !== lesson.domainId) addIssue(issues, "hierarchy_mismatch", `lessons[${index}].domainId`, "Lesson domain must match its parent module domain.");
    if (courseId !== undefined && lesson.courseId !== courseId) addIssue(issues, "course_mismatch", `lessons[${index}].courseId`, "Lesson belongs to a different course.");
    if (Array.isArray(lesson.prerequisiteLessonIds)) {
      lesson.prerequisiteLessonIds.forEach((id, dependencyIndex) => {
        if (!lessonIds.has(id)) addIssue(issues, "unknown_prerequisite", `lessons[${index}].prerequisiteLessonIds[${dependencyIndex}]`, `Unknown prerequisite lesson "${id}".`);
        if (id === lesson.id) addIssue(issues, "self_prerequisite", `lessons[${index}].prerequisiteLessonIds[${dependencyIndex}]`, "A lesson cannot depend on itself.");
      });
    }
  });

  checkUniqueIds(domains, "domains", issues);
  checkUniqueIds(modules, "modules", issues);
  checkUniqueIds(lessons, "lessons", issues);
  checkScopedUnique(domains.map((item) => ({ ...item, parent: item.courseId })), "domains", issues);
  checkScopedUnique(modules.map((item) => ({ ...item, parent: item.domainId })), "modules", issues);
  checkScopedUnique(lessons.map((item) => ({ ...item, parent: item.moduleId })), "lessons", issues);

  const contentPaths = new Set<string>();
  lessons.forEach((lesson, index) => {
    if (contentPaths.has(lesson.contentPath)) addIssue(issues, "duplicate_content_path", `lessons[${index}].contentPath`, "Each lesson must point to a unique content file.");
    contentPaths.add(lesson.contentPath);
  });
  detectPrerequisiteCycles(lessons, issues);
  return issues;
}

export function parseCurriculumManifest(input: unknown): CurriculumManifest {
  const issues = validateCurriculumManifest(input);
  if (issues.length > 0) {
    const details = issues.map((issue) => `${issue.path}: ${issue.message}`).join("\n");
    throw new Error(`Invalid curriculum manifest (${issues.length} issue(s)):\n${details}`);
  }
  return input as CurriculumManifest;
}
