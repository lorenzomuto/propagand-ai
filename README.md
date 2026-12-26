# PROPAGAND.AI

**Attention is not an accident.**

An open-source Agent Skill for social intelligence, editorial strategy and evidence-based storytelling, inspired by Edward Bernays.

Created by **Lorenzo Muto**, storyteller and content creator.

## From 350,000 followers to an open-source skill

In one year, Lorenzo grew his audience to 350,000 followers using an emotion-led approach to content (creator-reported). Propagand.ai turns the philosophy behind that experience into a reusable editorial workflow: understand the human meaning of a story, create authentic emotional resonance, and earn attention through evidence and original storytelling.

**Emotion first. Evidence always.**

The milestone reflects Lorenzo's personal experience; it is not a controlled study or a guarantee of growth.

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

Propagand.ai uses the shared Agent Skills format: a directory containing a `SKILL.md` manifest. It has no additional dependencies and does not execute background processes.

Clone this repository or download its source from GitHub, then enter the repository directory.

### Codex

Install for your user account:

```bash
mkdir -p ~/.agents/skills
cp -R skills/propagand-ai ~/.agents/skills/
```

For one project only, copy the folder to that project's `.agents/skills/` directory instead.

Example prompt:

> Use $propagand-ai to analyze these three video scripts and their supplied analytics. Identify patterns, explain the limits of the data, and propose three original follow-up stories.

### Claude Code

Install for your user account:

```bash
mkdir -p ~/.claude/skills
cp -R skills/propagand-ai ~/.claude/skills/
```

For one project only, copy the folder to that project's `.claude/skills/` directory instead.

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

- Reusable audit templates and sample analytics datasets.
- More platform-specific examples.
- Evaluation fixtures for factuality, voice consistency and narrative quality.
- Optional authorized data integrations.

## License

MIT. See [LICENSE](LICENSE).

This project is independent and is not affiliated with OpenAI or Anthropic.
