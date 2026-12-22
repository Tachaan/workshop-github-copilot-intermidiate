import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

function count(value, name) {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new Error(`${name} is missing or invalid`);
  }
  return value;
}

export function integrationResults(report) {
  const total = count(report.numTotalTests, "numTotalTests");
  const passed = count(report.numPassedTests, "numPassedTests");
  const failed = count(report.numFailedTests, "numFailedTests");
  const skipped = count(report.numPendingTests, "numPendingTests");
  if (total !== passed + failed + skipped || typeof report.success !== "boolean") {
    throw new Error("Inconsistent Vitest report");
  }
  return { total, passed, failed, skipped, valid: report.success };
}

export function systemResults(report) {
  const stats = report.stats;
  if (!stats || typeof stats !== "object") throw new Error("Missing Playwright stats");
  const passed = count(stats.expected, "expected");
  const failed = count(stats.unexpected, "unexpected");
  const skipped = count(stats.skipped, "skipped");
  const flaky = count(stats.flaky, "flaky");
  return {
    total: passed + failed + skipped + flaky,
    passed,
    failed,
    skipped,
    flaky,
    startedAt: stats.startTime,
    valid: flaky === 0
  };
}

export function hasSystemEvidence(evidenceDir, startedAt) {
  const startedAtMs = Date.parse(startedAt);
  if (!Number.isFinite(startedAtMs)) return false;
  const requiredFiles = [
    "baseline-faq-notices.png",
    "baseline-guide-contact.png",
    "baseline-quality.png"
  ];
  let runDirectories;
  try {
    runDirectories = readdirSync(evidenceDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && entry.name.startsWith("run-"));
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
  return runDirectories.some(({ name }) => requiredFiles.every((fileName) => {
    try {
      const file = statSync(join(evidenceDir, name, fileName));
      return file.isFile() && file.size > 0 && file.mtimeMs >= startedAtMs;
    } catch (error) {
      if (error.code === "ENOENT") return false;
      throw error;
    }
  }));
}

export function evaluate(results, exitCode, evidencePresent = true) {
  return exitCode === "0" && evidencePresent && results.valid &&
    results.total > 0 && results.passed === results.total &&
    results.failed === 0 && results.skipped === 0;
}

function main() {
  const [kind, file, exitCode] = process.argv.slice(2);
  if (!["integration", "system"].includes(kind) || !file || !/^\d+$/.test(exitCode ?? "")) {
    throw new Error("Usage: node scripts/quality-gate.mjs <integration|system> <report.json> <exit-code>");
  }
  const report = JSON.parse(readFileSync(file, "utf8"));
  const results = kind === "integration" ? integrationResults(report) : systemResults(report);
  const evidenceDir = process.env.PORTAL_EVIDENCE_DIR ?? "docs/system-test/evidence";
  const evidence = kind !== "system" || hasSystemEvidence(evidenceDir, results.startedAt);
  const go = evaluate(results, exitCode, evidence);
  console.log(`## ${kind} 自動テスト: ${go ? "GO" : "NO-GO"}`);
  console.log(`実行対象: ${results.total}、成功: ${results.passed}、失敗: ${results.failed}、未実施: ${results.skipped}、不安定: ${results.flaky ?? 0}`);
  console.log(`成功率: ${results.total ? (100 * results.passed / results.total).toFixed(2) : "未計測"}%、終了コード: ${exitCode}、画面証跡: ${evidence ? "確認" : "不足"}`);
  console.log("自動判定は実行されたテストの結果です。仕様・設計との対応や未自動化項目は別途確認してください。");
  if (!go) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main();
  } catch (error) {
    console.error(`NO-GO: ${error.message}`);
    process.exitCode = 1;
  }
}
