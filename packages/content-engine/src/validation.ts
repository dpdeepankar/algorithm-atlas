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

function hasId(value: unknown): value is Record<string, unknown> {
  return isRecord(value) && isString(value.id);
}

function uniqueById(
  items: unknown[],
  path: string,
  issues: ValidationIssue[],
): void {
  const seen = new Set<string>();
  items.forEach((item, index) => {
    if (!hasId(item)) return;
    if (seen.has(item.id)) {
      issues.push({
        code: "duplicate_id",
        path: `${path}[${index}].id`,
        message: `Duplicate identifier "${item.id}".`,
      });
    }
    seen.add(item.id);
  });
}

function validateEntityFields(
  value: unknown,
  requiredStrings: string[],
  path: string,
  issues: ValidationIssue[],
): value is Record<string, unknown> {
  if (!isRecord(value)) {
    issues.push({ code: "invalid_type", path, message: "Expected an object." });
    return false;
  }

  for (const field of requiredStrings) {
    if (!isString(value[field])) {
      issues.push({
        code: "required_string",
        path: `${path}.${field}`,
        message: `Expected a non-empty string for "${field}".`,
      });
    }
  }
  return true;
}

function validateCourse(value: unknown, issues: ValidationIssue[]): value is Course {
  const path = "course";
  if (!validateEntityFields(value, ["id", "slug", "title", "description"], path, issues)) return false;
  if (!Number.isInteger(value.version) || Number(value.version) < 1) {
    issues.push({ code: "invalid_version", path: "course.version", message: "Version must be a positive integer." });
  }
  if (!isStringArray(value.domainIds)) {
    issues.push({ code: "invalid_domain_ids", path: "course.domainIds", message: "Expected an array of domain identifiers." });
  }
  return true;
}

function validateDomains(value: unknown, issues: ValidationIssue[]): value is Domain[] {
  if (!Array.isArray(value)) {
    issues.push({ code: "invalid_type", path: "domains", message: "Expected an array." });
    return false;
  }
  value.forEach((item, index) => {
    const path = `domains[${index}]`;
    if (!validateEntityFields(item, ["id", "courseId", "slug", "title", "description"], path, issues)) return;
    if (!Number.isInteger(item.sequence) || Number(item.sequence) < 1) {
      issues.push({ code: "invalid_sequence", path: `${path}.sequence`, message: "Sequence must be a positive integer." });
    }
    if (!LEVELS.has(item.level as LearningLevel)) {
      issues.push({ code: "invalid_level", path: `${path}.level`, message: "Level must be Foundation, Core, or Advanced." });
    }
  });
  return true;
}

function validateModules(value: unknown, issues: ValidationIssue[]): value is CurriculumModule[] {
  if (!Array.isArray(value)) {
    issues.push({ code: "invalid_type", path: "modules", message: "Expected an array." });
    return false;
  }
  value.forEach((item, index) => {
    const path = `modules[${index}]`;
    if (!validateEntityFields(item, ["id", "courseId", "domainId", "slug", "title", "description"], path, issues)) return;
    if (!Number.isInteger(item.sequence) || Number(item.sequence) < 1) {
      issues.push({ code: "invalid_sequence", path: `${path}.sequence`, message: "Sequence must be a positive integer." });
    }
    if (!LEVELS.has(item.level as LearningLevel)) {
      issues.push({ code: "invalid_level", path: `${path}.level`, message: "Level must be Foundation, Core, or Advanced." });
    }
    if (!isStringArray(item.topicLabels) || item.topicLabels.length === 0) {
      issues.push({ code: "invalid_topics", path: `${path}.topicLabels`, message: "Expected at least one non-empty topic label." });
    }
  });
  return true;
}

function validateLessons(value: unknown, issues: ValidationIssue[]): value is Lesson[] {
  if (!Array.isArray(value)) {
    issues.push({ code: "invalid_type", path: "lessons", message: "Expected an array." });
    return false;
  }
  value.forEach((item, index) => {
    const path = `lessons[${index}]`;
    if (!validateEntityFields(item, ["id", "courseId", "domainId", "moduleId", "slug", "title", "summary", "contentPath"], path, issues)) return;
    if (!Number.isInteger(item.sequence) || Number(item.sequence) < 1) {
      issues.push({ code: "invalid_sequence", path: `${path}.sequence`, message: "Sequence must be a positive integer." });
    }
    if (!Number.isInteger(item.estimatedMinutes) || Number(item.estimatedMinutes) < 1) {
      issues.push({ code: "invalid_estimate", path: `${path}.estimatedMinutes`, message: "Estimated minutes must be a positive integer." });
    }
    if (!DIFFICULTIES.has(String(item.difficulty))) {
      issues.push({ code: "invalid_difficulty", path: `${path}.difficulty`, message: "Difficulty is not supported." });
    }
    if (!STATUSES.has(item.status as ContentStatus)) {
      issues.push({ code: "invalid_status", path: `${path}.status`, message: "Status must be draft or published." });
    }
    if (!isStringArray(item.conceptIds) || !isStringArray(item.prerequisiteLessonIds)) {
      issues.push({ code: "invalid_relationships", path, message: "Concept and prerequisite references must be arrays of non-empty identifiers." });
    }
    if (isString(item.contentPath) && (
      !item.contentPath.startsWith("courses/") ||
      !item.contentPath.endsWith(".mdx") ||
      item.contentPath.split("/").includes("..") ||
      item.contentPath.includes("\\")
    )) {
      issues.push({ code: "unsafe_content_path", path: `${path}.contentPath`, message: "Content paths must be relative .mdx paths under courses/ and cannot traverse directories." });
    }
  });
  return true;
}

function detectPrerequisiteCycles(lessons: Lesson[], issues: ValidationIssue[]): void {
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const visiting = new Set<string>();
  const visited = new Set<string>();

  function visit(id: string): void {
    if (visited.has(id)) return;
    if (visiting.has(id)) {
      issues.push({ code: "prerequisite_cycle", path: `lessons.${id}.prerequisiteLessonIds`, message: "Prerequisite relationships must form a directed acyclic graph." });
      return;
    }
    visiting.add(id);
    const lesson = byId.get(id);
    lesson?.prerequisiteLessonIds.forEach((dependency) => {
      if (byId.has(dependency)) visit(dependency);
    });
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
  const domainsValid = validateDomains(input.domains, issues);
  const modulesValid = validateModules(input.modules, issues);
  const lessonsValid = validateLessons(input.lessons, issues);

  const domains = domainsValid ? input.domains as Domain[] : [];
  const modules = modulesValid ? input.modules as CurriculumModule[] : [];
  const lessons = lessonsValid ? input.lessons as Lesson[] : [];
  if (courseValid && isRecord(input.course)) {
    const course = input.course;
    const domainIds = new Set(domains.map((domain) => domain.id));
    const declaredDomainIds = isStringArray(course.domainIds) ? course.domainIds : [];
    declaredDomainIds.forEach((id, index) => {
      if (!domainIds.has(id)) issues.push({ code: "unknown_domain", path: `course.domainIds[${index}]`, message: `Unknown domain "${id}".` });
    });
    domains.forEach((domain, index) => {
      if (domain.courseId !== course.id) issues.push({ code: "course_mismatch", path: `domains[${index}].courseId`, message: "Domain belongs to a different course." });
    });
  }

  const domainIds = new Set(domains.map((domain) => domain.id));
  const moduleIds = new Set(modules.map((module) => module.id));
  const lessonIds = new Set(lessons.map((lesson) => lesson.id));

  modules.forEach((module, index) => {
    if (!domainIds.has(module.domainId)) issues.push({ code: "unknown_domain", path: `modules[${index}].domainId`, message: `Unknown domain "${module.domainId}".` });
    if (courseValid && module.courseId !== input.course.id) issues.push({ code: "course_mismatch", path: `modules[${index}].courseId`, message: "Module belongs to a different course." });
  });
  lessons.forEach((lesson, index) => {
    if (!domainIds.has(lesson.domainId)) issues.push({ code: "unknown_domain", path: `lessons[${index}].domainId`, message: `Unknown domain "${lesson.domainId}".` });
    if (!moduleIds.has(lesson.moduleId)) issues.push({ code: "unknown_module", path: `lessons[${index}].moduleId`, message: `Unknown module "${lesson.moduleId}".` });
    const parentModule = modules.find((module) => module.id === lesson.moduleId);
    if (parentModule && parentModule.domainId !== lesson.domainId) issues.push({ code: "hierarchy_mismatch", path: `lessons[${index}].domainId`, message: "Lesson domain must match its parent module domain." });
    if (courseValid && lesson.courseId !== input.course.id) issues.push({ code: "course_mismatch", path: `lessons[${index}].courseId`, message: "Lesson belongs to a different course." });
    lesson.prerequisiteLessonIds.forEach((id, dependencyIndex) => {
      if (!lessonIds.has(id)) issues.push({ code: "unknown_prerequisite", path: `lessons[${index}].prerequisiteLessonIds[${dependencyIndex}]`, message: `Unknown prerequisite lesson "${id}".` });
      if (id === lesson.id) issues.push({ code: "self_prerequisite", path: `lessons[${index}].prerequisiteLessonIds[${dependencyIndex}]`, message: "A lesson cannot depend on itself." });
    });
  });

  uniqueById(domains, "domains", issues);
  uniqueById(modules, "modules", issues);
  uniqueById(lessons, "lessons", issues);
  const sequenceGroups = new Map<string, Set<number>>();
  const checkSequence = (group: string, sequence: number, path: string) => {
    const values = sequenceGroups.get(group) ?? new Set<number>();
    if (values.has(sequence)) issues.push({ code: "duplicate_sequence", path, message: "Sequence must be unique within its parent." });
    values.add(sequence);
    sequenceGroups.set(group, values);
  };
  domains.forEach((domain, index) => checkSequence("domains", domain.sequence, `domains[${index}].sequence`));
  modules.forEach((module, index) => checkSequence(`modules:${module.domainId}`, module.sequence, `modules[${index}].sequence`));
  lessons.forEach((lesson, index) => checkSequence(`lessons:${lesson.moduleId}`, lesson.sequence, `lessons[${index}].sequence`));
  detectPrerequisiteCycles(lessons, issues);

  return issues;
}

export function parseCurriculumManifest(input: unknown): CurriculumManifest {
  const issues = validateCurriculumManifest(input);
  if (issues.length > 0) {
    const details = issues.map((issue) => `${issue.path}: ${issue.message}`).join("\n");
    throw new Error(`Invalid curriculum manifest ( ${issues.length} issue(s) ):\n${details}`);
  }
  return input as CurriculumManifest;
}
