#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
