import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-podcast-studio",
  "title": "AI Podcast Studio - Plan podcast episode outlines, interview arcs, intro/outro scripts, show notes, and audiograms | Lập kịch bản tập podcast, câu hỏi phỏng vấn sâu, ghi chú tập và đoạn trích quảng bá",
  "description": "Plan podcast episode outlines, interview arcs, intro/outro scripts, show notes, and audiograms. Lập kịch bản tập podcast, câu hỏi phỏng vấn sâu, ghi chú tập và đoạn trích quảng bá. Target: Podcasters, Media Teams / Người làm Podcast, Truyền thông.",
  "prompts": [
    "When planning a solo, co-hosted, or guest interview podcast episode from scratch or from a rough topic",
    "When designing an interview question bank with logical narrative arcs and follow-up probes",
    "When converting a raw episode transcript or recording outline into SEO show notes, chapter timestamps, and 60s audiogram scripts"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

export function formatPromptChecklist(): string {
  return SKILL_SPEC.prompts.map((p, i) => `${i + 1}. [ ] ${p}`).join("\n");
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
