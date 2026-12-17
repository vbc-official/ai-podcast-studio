# AI Podcast Studio

> **EN:** Plan podcast episode outlines, interview arcs, intro/outro scripts, show notes, and audiograms | **VI:** Lập kịch bản tập podcast, câu hỏi phỏng vấn sâu, ghi chú tập và đoạn trích quảng bá
> **Target Users / Đối tượng:** Podcasters, Media Teams / Người làm Podcast, Truyền thông | **Group:** Global Bilingual | **Categories:** `Video & Audio, Writing`

Plan podcast episode outlines, interview arcs, intro/outro scripts, show notes, and audiograms. Lập kịch bản tập podcast, câu hỏi phỏng vấn sâu, ghi chú tập và đoạn trích quảng bá.

---

## When to Use / Khi nào sử dụng

- When planning a solo, co-hosted, or guest interview podcast episode from scratch or from a rough topic.
- When designing an interview question bank with logical narrative arcs and follow-up probes.
- When converting a raw episode transcript or recording outline into SEO show notes, chapter timestamps, and 60s audiogram scripts.
- When refreshing an existing show format to improve listener retention in the first 3 minutes and episode completion rate.
- Khi cần lập dàn ý tập podcast (độc thoại, đối thoại hoặc phỏng vấn khách mời) từ ý tưởng thô.

## Workflow / Quy trình thực hiện

1. **Define the Episode Narrative Arc (Xác định đường dây nội dung tập):**
2. **Script the Cold Open, Intro & Outro (Viết kịch bản mở đầu, giới thiệu & kết thúc):**
3. **Build the Open-Ended Interview Question Bank (Xây dựng bộ câu hỏi phỏng vấn mở):**
4. **Produce SEO Show Notes & Chapter Timestamps (Soạn ghi chú tập chuẩn SEO & Mốc thời gian):**
5. **Select 60s Audiogram / Promo Clips (Chọn trích đoạn Audiogram 60 giây):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-podcast-studio/SKILL.md](./skills/ai-podcast-studio/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-podcast-studio/references/templates.md](./skills/ai-podcast-studio/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-podcast-studio.git
```

### Antigravity (Plugin)
Copy `ai-podcast-studio/` into your plugins directory / Chép thư mục `ai-podcast-studio/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-podcast-studio\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-podcast-studio/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-podcast-studio/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-podcast-studio/SKILL.md` and bilingual templates in `skills/ai-podcast-studio/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"When planning a solo, co-hosted, or guest interview podcast episode from scratch or from a rough topic"*
- *"When designing an interview question bank with logical narrative arcs and follow-up probes"*
- *"When converting a raw episode transcript or recording outline into SEO show notes, chapter timestamps, and 60s audiogram scripts"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
