# COUNTERPOINT

> A verifiable, explainable Bazi-based way to discover potentially complementary friends.

COUNTERPOINT 是一个以可核验八字排盘为基础的文化型交友发现平台，也是 OpenAI Build Week 参赛项目。

**Live demo:** https://he-xu-bazi-match.juliegold.chatgpt.site

## Why this project

许多八字产品直接输出无法复核的结论，许多交友产品又只给一个黑箱分数。COUNTERPOINT 先展示年、月、日、时四柱和五行来源，再把五行互补作为交友推荐的一项信号。它不会宣称命理能够科学预测关系，也不会把内部排序信号包装成兼容百分比。

## Current MVP

- 输入公历出生日期和时间，生成四柱
- 月柱按节气而不是农历初一切换
- 展示八个字的表层五行计数与日主
- 用明确的互补规则生成三位演示匹配对象
- 使用 DeepSeek 把锁定的确定性证据转成自然语言说明
- 明示当前按中国标准时间计算，以及尚未覆盖的边界
- 响应式中文界面，可直接用于参赛演示

## Architecture and accuracy boundary

```text
birth date/time
      │
      ▼
lunar-javascript ──► Four Pillars ──► visible Five Elements counts
                                              │
                                              ▼
                         deterministic complementarity ordering
                                              │
                                              ▼
                              DeepSeek evidence-only interpretation
```

当前版本使用 `lunar-javascript 1.7.6` 生成标准时四柱。DeepSeek 不参与排盘、不改变互补排序，也不能发明喜用神或关系结果。尚未完成的准确性边界包括：

- 出生地经纬度与真太阳时校正
- 海外历史时区及夏令时转换
- 23:00 换日规则已作为可见设置提供；其他流派配置仍待扩展
- 喜用神、旺衰、藏干权重与合冲刑害的可配置模型

这些差异会在正式产品中作为可见设置和复核提示，而不是被隐藏在一个“AI 结果”里。

完整的当前计算假设与测试范围见 [docs/accuracy-assumptions.md](docs/accuracy-assumptions.md)。

The MVP now exposes the 00:00 / 23:00 day-boundary convention, records the selected rule in the result, and warns users who enter a 23:xx birth time to compare both results.

## How Codex accelerated the build

This project was created from an empty repository during OpenAI Build Week with Codex as the primary development partner. Codex accelerated:

- product framing: moved the idea from “fortune-telling match score” to a verifiable cultural social-discovery tool;
- technical implementation: scaffolded the vinext/React app, integrated the calendar engine, and deployed the working site;
- quality work: replaced starter tests with reference-chart, time-period, solar-term-boundary, rendering, and GPT evidence-contract tests;
- design decisions: created the modern Chinese editorial interface and the finished social-preview card;
- submission work: drafted the English description, official-requirements audit, and under-three-minute demo script.

Key decisions made with Codex are visible in the commit history and in [`docs/submission.md`](docs/submission.md) and [`docs/official-requirements.md`](docs/official-requirements.md).

## Evidence-locked AI interpretation

The server route at [`app/api/explain/route.ts`](app/api/explain/route.ts) calls DeepSeek Chat Completions with `deepseek-v4-flash`. Its prompt receives only the deterministic chart and match-evidence object—never the raw birth date or time. The model may summarize the evidence and suggest a low-pressure conversation starter; it may not recalculate pillars, invent a compatibility percentage, claim scientific validity, or predict outcomes. The UI at [`app/AiExplanation.tsx`](app/AiExplanation.tsx) exposes this explanation after a match is generated.

Set `DEEPSEEK_API_KEY` to exercise the live interpretation. The deterministic Bazi and matching features work without it.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
npm test
```

Open `http://localhost:5173`, keep the sample birth data, and select “生成我的五行名片”.

## Environment

To enable the DeepSeek interpretation locally, copy `.env.example` to `.env.local` and set `DEEPSEEK_API_KEY` there. The real `.env.local` is ignored by Git.

## Test coverage

`npm test` builds the production worker and verifies:

- published reference Four Pillars for 1986-05-29 00:00;
- two-hour Earthly Branch transitions;
- Li Chun solar-term year/month transition;
- reproducible 00:00 / 23:00 day-boundary behavior at 23:30;
- valid pillars across representative 1900–2099 dates;
- evidence-locking and mock-response requirements in the DeepSeek route;
- input invariants for valid dates, future dates, element totals, and time boundaries;
- finished product server rendering without starter artifacts.

## Privacy and ethics

出生时间和地点属于敏感个人资料。正式版本应加密保存、允许删除、默认隐藏完整八字，并禁止根据命理结果做歧视性筛选。产品定位是传统文化启发的社交发现工具，不是科学的人际关系预测器。

## Galuxium preparation

The current two-person product flow, privacy boundary, monetization proposal, and remaining SaaS work are documented in [docs/galuxium-submission.md](docs/galuxium-submission.md). It is intentionally explicit about what is live today and what must be implemented before a production SaaS claim.

## License

[MIT](LICENSE)

The matching cards can expand visible element-level evidence. Internal ordering is not presented as a compatibility percentage.

## Hairuo AI Lab record

This project is maintained as a living experiment in the Hairuo AI Lab. Its current project card, test plan, evidence boundaries and iteration log are in [docs/hairuo-ai-lab.md](docs/hairuo-ai-lab.md).
