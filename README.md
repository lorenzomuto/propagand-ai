![Propagand.ai — The 350K Method](assets/banner.svg)

# PROPAGAND.AI — THE 350K METHOD

[![License: MIT](https://img.shields.io/badge/license-MIT-111111.svg)](LICENSE) [![Format: Agent Skill](https://img.shields.io/badge/format-Agent%20Skill-C82127.svg)](skills/propagand-ai/SKILL.md)

**Attention is not an accident.**

One open-source method for turning social evidence into emotion-led, original storytelling. Use the same workflow in the interactive demo, Codex or Claude Code. Inspired by Edward Bernays and developed by Lorenzo Muto.

Created by **Lorenzo Muto**, storyteller and content creator.

**[Install in one command](#one-command-install-codex-and-claude-code)** · [Download offline ZIP (v0.2.0)](https://github.com/lorenzomuto/propagand-ai/releases/download/v0.2.0/propagand-ai-v0.2.0.zip) · [Try the interactive demo](https://lorenzomuto.github.io/propagand-ai/) · [Read the Field Guide](METHOD.md).

## The story behind The 350K Method

In one year, Lorenzo grew his audience to 350,000 followers using an emotion-led approach to content (creator-reported). Propagand.ai turns the philosophy behind that experience into a reusable editorial workflow: understand the human meaning of a story, create authentic emotional resonance, and earn attention through evidence and original storytelling.

**Emotion first. Evidence always.**

The milestone reflects Lorenzo's personal experience; it is not a controlled study or a guarantee of growth.

## The five stages

| Stage | What you do | What you leave with |
| --- | --- | --- |
| **OBSERVE** | Start with real social discourse, a question or supplied analytics. | Evidence ledger and human tension |
| **FEEL** | Select an authentic intended emotional experience; treat it as a hypothesis. | One emotional angle |
| **PROVE** | Verify the claim and identify a concrete, credible detail. | Source-backed reframe |
| **TELL** | Turn the insight into an original hook, narrative and payoff. | Ready-to-edit story or script |
| **TEST** | Define one creative variable, a baseline and a measurable outcome. | Test plan and learning loop |

The 350K Method is a structured editorial workflow, not a follower forecast or a validated causal model. The interactive walkthrough and installable Agent Skill are two ways to use this single method.

Read the [Field Guide](METHOD.md) for stage-by-stage decision gates, an illustrative before/after, and a [copyable editorial worksheet](examples/method-worksheet.md).

## Product Hunt launch — December 27, 2026

Propagand.ai launched on [Product Hunt](https://www.producthunt.com/products/propagand-ai) on December 27, 2026. If you are discovering the project there, start with the interactive method below or install the full open-source skill in Codex or Claude Code.

For technical questions, reproducible examples or constructive feedback, use [GitHub Issues](https://github.com/lorenzomuto/propagand-ai/issues). For launch discussion, join the Product Hunt conversation.

## Try The 350K Method

**[Open the live browser demo](https://lorenzomuto.github.io/propagand-ai/)** — build an evidence brief, then navigate all five stages. Record observation provenance and a claim/reference pair; review the explicit self-reported evidence status; generate template-based hooks and a draft outline; define an opening comparison with your chosen metric and denominator, evaluation window, historical reference (optional) and decision rule; self-review evidence, emotional relevance, originality, promise/payoff and testability against the Field Guide criteria; download the worksheet as Markdown or copy an agent prompt. Unchecked, missing or contradicted claims remain research placeholders in the draft.

The demo is a free, client-side walkthrough, not a hosted AI model or social analytics service. Evidence status is supplied by the user, not automatically verified. The demo sends no inputs to a server. The [full skill](skills/propagand-ai/SKILL.md) performs deeper work in your AI agent using authorized evidence.

## Try it in 60 seconds

Give your agent a post, transcript, comment sample, analytics export or a verified story. Ask:

> Use Propagand.ai to identify the human tension behind this topic, generate three genuinely distinct hooks, and write an original short-form script. Separate verified facts from creative hypotheses.

See [a completed five-stage worksheet with two matched drafts and a predeclared test plan](examples/storytelling.md) and [a sample social audit](examples/social-audit.md) before installing. Both are explicitly illustrative; neither reports real campaign results.

**If the skill helps you, star this repository to support the project.** Share what worked (and what did not) in [Issues](https://github.com/lorenzomuto/propagand-ai/issues).

## Why Propagand.ai?

Most AI writing workflows start with a prompt and end with copy. Propagand.ai starts one step earlier: understanding what people are talking about, what makes an idea meaningful, and what evidence can support a compelling story.

It adapts selected concepts from Edward Bernays's *Crystallizing Public Opinion* (1923) and *Propaganda* (1928) into an editorial workflow for modern social media. This is a new practical framework, not a reproduction of a historical method or a promise of viral success.

## Capabilities

- Analyze posts, comments, transcripts, profiles, competitors and supplied analytics.
- Identify cultural signals, recurring questions and narrative tensions.
- Develop original hooks, short-form scripts, captions and editorial formats.
- Rewrite drafts without losing factual accuracy or creator voice.
- Propose controlled creative tests and interpret observed results.

| Mode | Purpose |
| --- | --- |
| LISTEN | Understand public conversations |
| AUDIT | Assess content and compare performance |
| WRITE | Create original editorial content |
| REWRITE | Improve existing copy |
| STRATEGY | Plan positioning, formats and campaigns |
| FULL | Connect evidence, strategy, writing and evaluation |

## Install

Propagand.ai uses the shared Agent Skills format: a directory containing a `SKILL.md` manifest. The skill itself has no additional dependencies and does not execute background processes.

### One-command install (Codex and Claude Code)

```bash
npx skills add lorenzomuto/propagand-ai --skill propagand-ai -g -a codex -a claude-code
```

This uses the third-party [Skills CLI](https://github.com/vercel-labs/skills), which requires Node.js 22.20 or newer. It targets both agents for your user account; review the installation prompts before confirming. To install for just one agent, omit the other `-a` option. Omit `-g` for project-local installation. The manual Git installation below remains available if you prefer not to use the CLI.

Activate the same skill with `$propagand-ai` in Codex or `/propagand-ai` in Claude Code.

### Offline ZIP installation

Download the [verified v0.2.0 skill ZIP](https://github.com/lorenzomuto/propagand-ai/releases/download/v0.2.0/propagand-ai-v0.2.0.zip) or check [GitHub Releases](https://github.com/lorenzomuto/propagand-ai/releases) for newer versions. This is a release snapshot; for the latest editorial review instructions use the current skill installation or build a ZIP from `main`. Extract it, review its `SKILL.md`, and copy the contained `propagand-ai/` directory into `~/.agents/skills/` (Codex) or `~/.claude/skills/` (Claude Code). The package contains the skill instructions and MIT license; it does not install software or need network access after download. Use the same activation commands as above. If you already have the skill, review your existing copy before replacing it.

To reproduce the ZIP from a checkout of the matching release tag (Python 3.9+; no third-party dependencies):

```bash
python3 scripts/package-skill.py /tmp/propagand-ai.zip
```

The builder checks the archive against the source files and prints its SHA-256 checksum. Download counts for uploaded release assets represent transfers of that asset, not unique users, installations, or downloads via Git or the Skills CLI.

### Manual installation

Install with Git and a POSIX-compatible shell (macOS, Linux or WSL). First-time install commands below clone the source into the current directory and copy the skill into your personal skills directory. Review the [skill instructions](skills/propagand-ai/SKILL.md) before use. If you have already installed it, inspect your existing copy before overwriting.

### Codex

Install for your user account:

```bash
git clone --depth 1 https://github.com/lorenzomuto/propagand-ai.git && mkdir -p ~/.agents/skills && cp -R propagand-ai/skills/propagand-ai ~/.agents/skills/
```

For one project only, copy `propagand-ai/skills/propagand-ai/` into that project's `.agents/skills/` directory instead.

Example prompt:

> Use $propagand-ai to analyze these three video scripts and their supplied analytics. Identify patterns, explain the limits of the data, and propose three original follow-up stories.

### Claude Code

Install for your user account:

```bash
git clone --depth 1 https://github.com/lorenzomuto/propagand-ai.git && mkdir -p ~/.claude/skills && cp -R propagand-ai/skills/propagand-ai ~/.claude/skills/
```

For one project only, copy `propagand-ai/skills/propagand-ai/` into that project's `.claude/skills/` directory instead.

Example prompt:

> /propagand-ai Audit these Instagram posts, then write two distinct video hooks supported by the evidence.

Paths and invocation depend on your client version and configuration. See the [Codex skill documentation](https://developers.openai.com/codex/skills/) and [Claude Code skill documentation](https://code.claude.com/docs/en/skills).

## Example requests

- "Analyze these 20 short-form videos. Compare their opening lines and share rates, then suggest three experiments."
- "Turn this verified story into a 60-second script that earns attention without clickbait."
- "Analyze these public comments. Identify recurring questions and objections, distinguishing facts from hypotheses."
- "Build four repeatable editorial formats for a science communication channel."
- "Rewrite this script in my established voice without introducing unverified claims."

## What it does not do

Propagand.ai is a skill, not a hosted analytics product. It does not provide API access, credentials, automated social scraping, social account management, private analytics or ongoing monitoring. Its evidence is limited to material provided by the user or accessible through authorized tools. It cannot guarantee that content will go viral.

It is designed for transparent editorial work, not manipulation, covert persuasion, political targeting, fake engagement or exploitation of personal vulnerabilities.

## Roadmap

- More useful editorial review criteria and evidence-led improvements within the integrated five-stage workflow.
- Evidence-led case studies, audit templates and illustrative sample datasets.
- Evaluation fixtures for factuality, voice consistency and narrative quality.
- Accessible translations and optional authorized data integrations, within the same method.

## Contribute

Smoke-test the browser workflow's logic using Node.js: `node tests/demo-smoke.cjs` (simulated DOM, no dependencies). Visual layout and real browser behavior still require browser testing.

This is an early open-source project. Real-world examples and constructive feedback are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) to submit a reproducible example, documentation fix or improvement.

Created by [Lorenzo Muto](https://github.com/lorenzomuto). [Social profiles and audience](https://profile.google.com/@lorenzo_muto?safe=active).

## License

MIT. See [LICENSE](LICENSE).

This project is independent and is not affiliated with OpenAI or Anthropic.
