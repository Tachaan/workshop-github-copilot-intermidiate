import { describe, expect, it } from "vitest";
import { mkdirSync, mkdtempSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { evaluate, hasSystemEvidence, integrationResults, systemResults } from "../scripts/quality-gate.mjs";

const requiredEvidence = [
  "baseline-faq-notices.png",
  "baseline-guide-contact.png",
  "baseline-quality.png"
];

describe("quality gate", () => {
  it("accepts only a complete successful Vitest report", () => {
    const report = { numTotalTests: 2, numPassedTests: 2, numFailedTests: 0, numPendingTests: 0, success: true };
    expect(evaluate(integrationResults(report), "0")).toBe(true);
    expect(evaluate(integrationResults(report), "1")).toBe(false);
    expect(() => integrationResults({ ...report, numPassedTests: 1 })).toThrow();
    expect(evaluate(integrationResults({ ...report, numTotalTests: 0, numPassedTests: 0 }), "0")).toBe(false);
  });

  it("rejects skipped, flaky and missing evidence for Playwright", () => {
    const report = { stats: { startTime: "2026-12-20T14:00:00.000Z", expected: 2, unexpected: 0, skipped: 0, flaky: 0 } };
    expect(evaluate(systemResults(report), "0")).toBe(true);
    expect(evaluate(systemResults(report), "0", false)).toBe(false);
    expect(evaluate(systemResults({ stats: { ...report.stats, skipped: 1 } }), "0")).toBe(false);
    expect(evaluate(systemResults({ stats: { ...report.stats, flaky: 1 } }), "0")).toBe(false);
    expect(() => systemResults({ stats: {} })).toThrow();
  });

  it("accepts only complete evidence produced during the current Playwright run", () => {
    const root = mkdtempSync(path.join(os.tmpdir(), "quality-gate-evidence-"));
    const startedAt = new Date("2026-01-01T00:00:00Z");
    const currentRun = path.join(root, "run-current");
    const splitRun = path.join(root, "run-split");
    const staleRun = path.join(root, "run-stale");
    const writeEvidence = (directory, fileName, time) => {
      const filePath = path.join(directory, fileName);
      writeFileSync(filePath, "test evidence");
      utimesSync(filePath, time, time);
    };
    try {
      for (const fileName of requiredEvidence) writeFileSync(path.join(root, fileName), "legacy evidence");
      expect(hasSystemEvidence(root, startedAt.toISOString())).toBe(false);

      mkdirSync(staleRun);
      for (const fileName of requiredEvidence) {
        writeEvidence(staleRun, fileName, new Date(startedAt.getTime() - 60_000));
      }
      const report = systemResults({
        stats: { startTime: startedAt.toISOString(), expected: 2, unexpected: 0, skipped: 0, flaky: 0 }
      });
      expect(hasSystemEvidence(root, startedAt.toISOString())).toBe(false);
      expect(evaluate(report, "0", hasSystemEvidence(root, report.startedAt))).toBe(false);

      mkdirSync(currentRun);
      writeEvidence(currentRun, requiredEvidence[0], startedAt);
      writeEvidence(currentRun, requiredEvidence[1], startedAt);
      expect(hasSystemEvidence(root, startedAt.toISOString())).toBe(false);

      mkdirSync(splitRun);
      writeEvidence(splitRun, requiredEvidence[2], startedAt);
      expect(hasSystemEvidence(root, startedAt.toISOString())).toBe(false);

      writeEvidence(currentRun, requiredEvidence[2], startedAt);
      expect(hasSystemEvidence(root, startedAt.toISOString())).toBe(true);
      expect(evaluate(report, "0", hasSystemEvidence(root, report.startedAt))).toBe(true);
      expect(hasSystemEvidence(root, "invalid timestamp")).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
