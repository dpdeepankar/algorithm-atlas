export type LearningLevel = "Foundation" | "Core" | "Advanced";
export type ContentStatus = "draft" | "published";

export type Course = {
  id: string;
  slug: string;
  title: string;
  description: string;
  version: number;
  domainIds: string[];
};

export type Domain = {
  id: string;
  courseId: string;
  slug: string;
  title: string;
  description: string;
  sequence: number;
  level: LearningLevel;
};

export type CurriculumModule = {
  id: string;
  courseId: string;
  domainId: string;
  slug: string;
  title: string;
  description: string;
  sequence: number;
  level: LearningLevel;
  topicLabels: string[];
};

export type Lesson = {
  id: string;
  courseId: string;
  domainId: string;
  moduleId: string;
  slug: string;
  title: string;
  summary: string;
  sequence: number;
  difficulty: "Introductory" | "Intermediate" | "Advanced";
  estimatedMinutes: number;
  conceptIds: string[];
  prerequisiteLessonIds: string[];
  contentPath: string;
  status: ContentStatus;
};

export type CurriculumManifest = {
  course: Course;
  domains: Domain[];
  modules: CurriculumModule[];
  lessons: Lesson[];
};

export type ValidationIssue = {
  code: string;
  path: string;
  message: string;
};

export type CurriculumRegistry = {
  course: Course;
  domains: Domain[];
  modules: CurriculumModule[];
  lessons: Lesson[];
  getDomain(id: string): Domain | undefined;
  getModule(id: string): CurriculumModule | undefined;
  getLesson(id: string): Lesson | undefined;
  getLessonsForModule(moduleId: string): Lesson[];
  getModulesForDomain(domainId: string): CurriculumModule[];
  getLessonRoute(lessonId: string): string | undefined;
};
