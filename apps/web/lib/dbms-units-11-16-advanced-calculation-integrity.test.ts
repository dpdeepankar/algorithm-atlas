import { describe, expect, it } from "vitest";
import bank from "../../../content/courses/dbms/question-bank.json";

const question = (unitNumber: number, id: string) => {
  const unit = bank.units.find((entry) => entry.unit === unitNumber);
  const item = unit?.questions.find((entry) => entry.id === id);
  if (!item) throw new Error(`Missing DBMS Unit ${unitNumber} question ${id}`);
  return item;
};

const entropy = (positive: number, negative: number) => {
  const total = positive + negative;
  const terms = [positive, negative]
    .filter((count) => count > 0)
    .map((count) => {
      const probability = count / total;
      return -probability * Math.log2(probability);
    });
  return terms.reduce((sum, value) => sum + value, 0);
};

describe("DBMS Units 11–16 advanced calculation integrity", () => {
  it("recomputes external merge-sort runs, passes and page I/O", () => {
    const item = question(12, "dbms-u12-q03");
    const pages = 900;
    const buffers = 90;
    const initialRuns = Math.ceil(pages / buffers);
    const mergeFanIn = buffers - 1;
    const mergePasses = Math.ceil(Math.log(initialRuns) / Math.log(mergeFanIn));
    const ioCost = 2 * pages * (1 + mergePasses);

    expect(initialRuns).toBe(10);
    expect(mergeFanIn).toBe(89);
    expect(mergePasses).toBe(1);
    expect(ioCost).toBe(3_600);
    expect(item.answerSummary).toContain("3,600 page I/Os");
  });

  it("recomputes both page nested-loop join orientations", () => {
    const item = question(12, "dbms-u12-q04");
    const rPages = 500;
    const sPages = 40;
    const rOuter = rPages + rPages * sPages;
    const sOuter = sPages + sPages * rPages;

    expect([rOuter, sOuter]).toEqual([20_500, 20_040]);
    expect(item.answerSummary).toContain("20,500");
    expect(item.answerSummary).toContain("20,040");
  });

  it("recomputes the KNN neighbour order and majority class", () => {
    const item = question(14, "dbms-u14-q05");
    const query = [3, 2];
    const points = [
      { id: "A", x: 1, y: 1, label: "Red" },
      { id: "B", x: 2, y: 1, label: "Red" },
      { id: "C", x: 4, y: 3, label: "Blue" },
      { id: "D", x: 5, y: 4, label: "Blue" },
    ];
    const distances = points.map((point) => ({
      id: point.id,
      label: point.label,
      distance: Math.hypot(point.x - query[0], point.y - query[1]),
    })).sort((left, right) => left.distance - right.distance || left.id.localeCompare(right.id));
    const nearest = distances.slice(0, 3);
    const redVotes = nearest.filter((point) => point.label === "Red").length;

    expect(distances.map((point) => point.id)).toEqual(["B", "C", "A", "D"]);
    expect(nearest.map((point) => Number(point.distance.toFixed(6)))).toEqual([
      Number(Math.sqrt(2).toFixed(6)),
      Number(Math.sqrt(2).toFixed(6)),
      Number(Math.sqrt(5).toFixed(6)),
    ]);
    expect(redVotes).toBe(2);
    expect(item.answerSummary).toContain("two Red votes and one Blue vote");
  });

  it("recomputes the information-gain example from child distributions", () => {
    const item = question(14, "dbms-u14-q06");
    const parentEntropy = entropy(6, 4);
    const leftEntropy = entropy(4, 0);
    const rightEntropy = entropy(2, 4);
    const weightedChildEntropy = (4 / 10) * leftEntropy + (6 / 10) * rightEntropy;
    const informationGain = parentEntropy - weightedChildEntropy;

    expect(parentEntropy).toBeCloseTo(0.970951, 5);
    expect(weightedChildEntropy).toBeCloseTo(0.550978, 5);
    expect(informationGain).toBeCloseTo(0.419973, 5);
    expect(item.answerSummary).toContain("0.420 bits");
  });

  it("recomputes association-rule support, confidence and lift", () => {
    const item = question(14, "dbms-u14-q08");
    const baskets = 100;
    const tea = 40;
    const biscuits = 30;
    const both = 20;
    const support = both / baskets;
    const confidence = both / tea;
    const lift = confidence / (biscuits / baskets);

    expect([support, confidence, lift]).toEqual([0.2, 0.5, 5 / 3]);
    expect(item.answerSummary).toContain("support=20%");
    expect(item.answerSummary).toContain("confidence=50%");
    expect(item.answerSummary).toContain("1.67");
  });

  it("recomputes the one-device daily payload estimate", () => {
    const item = question(15, "dbms-u15-q04");
    const rowsPerDay = 5 * 86_400;
    const bytes = rowsPerDay * 160;
    const mebibytes = bytes / (1024 * 1024);

    expect(rowsPerDay).toBe(432_000);
    expect(bytes).toBe(69_120_000);
    expect(mebibytes).toBeCloseTo(65.91796875, 8);
    expect(item.answerSummary).toContain("approximately 65.9 MiB");
  });

  it("checks the replication-lag example and fragmentation reconstruction invariants", () => {
    const replication = question(16, "dbms-u16-q04");
    const fragmentation = question(16, "dbms-u16-q02");
    const commitSeconds = 10 * 60 * 60;
    const applySeconds = commitSeconds + 2;
    const lagSeconds = applySeconds - commitSeconds;
    const fragments = [[1, 4], [2, 5], [3]];
    const keys = fragments.flat();

    expect(lagSeconds).toBe(2);
    expect(new Set(keys)).toEqual(new Set([1, 2, 3, 4, 5]));
    expect(keys.length).toBe(new Set(keys).size);
    expect(replication.answerSummary).toContain("Lag is two seconds");
    expect(fragmentation.answerSummary).toContain("complete and pairwise disjoint");
  });
});
