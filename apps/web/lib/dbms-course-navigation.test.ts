import { describe, expect, it } from "vitest";
import { dbmsRegistry } from "@/lib/curriculum";

describe("DBMS published lesson navigation invariants", () => {
  const publishedLessons = dbmsRegistry.lessons.filter((lesson) => lesson.status === "published");

  it("assigns every published lesson a concrete learner route", () => {
    expect(publishedLessons).toHaveLength(77);

    for (const lesson of publishedLessons) {
      const route = dbmsRegistry.getLessonRoute(lesson.id);
      expect(route, `missing learner route for ${lesson.id}`).toBeTruthy();
      expect(route, `invalid fallback route for ${lesson.id}`).not.toBe("#");
      expect(route, `route must stay within the DBMS learner area for ${lesson.id}`).toMatch(/^\/learn\/dbms\//);
    }
  });

  it("keeps published lesson routes unique", () => {
    const routes = publishedLessons.map((lesson) => dbmsRegistry.getLessonRoute(lesson.id));
    expect(new Set(routes).size).toBe(publishedLessons.length);
  });

  it("has published lessons in all sixteen DBMS modules", () => {
    const moduleIds = new Set(publishedLessons.map((lesson) => lesson.moduleId));
    expect(moduleIds.size).toBe(16);

    for (let unit = 1; unit <= 16; unit += 1) {
      expect(moduleIds.has(`dbms-module-${String(unit).padStart(2, "0")}`)).toBe(true);
    }
  });
});
