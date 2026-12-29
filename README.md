**English** · [فارسی](README.fa.md)

# product-design-vault

A Claude Code skill that organises the documentation of a product design project, in Persian, and keeps it tidy. The result is an Obsidian vault: a clear set of folders holding plain Markdown files, with a ready template for each kind of document.

> The skill's instructions, templates and generated documents are in Persian and laid out right to left. A [Persian version of this guide](README.fa.md) is also available.

- [What it is for](#what-it-is-for)
- [Install](#install)
- [Quick start](#quick-start)
- [What you get](#what-you-get)
- [Everyday use](#everyday-use)
- [Who may change what](#who-may-change-what)
- [Templates](#templates)
- [Script options](#script-options)
- [FAQ](#faq)
- [Where the methods come from](#where-the-methods-come-from)
- [License](#license)

## What it is for

Design documentation scatters quickly. Meeting notes sit in one place, benchmarks in another, and the reasons behind decisions live only in people's heads. AI agents add two problems: they don't know which document to start from, and they sometimes rewrite things they should have left alone.

The skill does four jobs:

1. **Builds the vault.** Folders, a master index, a changelog, twenty document templates and a start page for each feature.
2. **Files new sources.** It works out where a meeting note, client brief or benchmark belongs and which documents it affects, then asks before editing.
3. **Keeps the vault current.** After each change it updates the index, the feature page and the changelog.
4. **Helps with the design work.** It has a method and a template for defining problems, planning research, comparing options, finding missed states and testing with users.

**Who it suits:** a product designer or small team that writes in Persian, works with Claude Code and has several features on the go. It is too much for a single screen or a project that lasts a few days.

## Install

Personal use is free, on the terms in the [license](#license) section. You need:

- Claude Code
- Node.js, for the scaffold script. The script has no other dependencies.
- Obsidian, to follow the links between documents. The files are plain Markdown and open without it.

Clone the repository into your skills folder:

```bash
git clone https://github.com/ahmadabba30/product-design-vault.git ~/.claude/skills/product-design-vault
```

If Claude Code is already open, start a new conversation so it picks up the skill.

## Quick start

**1. Build the vault.** In your project folder, tell Claude Code:

> برای این پروژه ولت بساز
>
> *("Build a vault for this project")*

It asks for four things: the product name, an English folder name, the list of features and who owns decisions. You can add features later if you don't know them yet.

**2. Open it in Obsidian.** Open `01-wiki/<Vault>` as a vault. In the Templates plugin settings, choose the `templates` folder so that titles and dates fill in automatically.

**3. Start from the feature page.** Each feature has a start page named `MOC - <feature>` (MOC stands for Map of Content). The table at the top shows which documents exist and which are still missing.

To run the script yourself, use `--dry-run` first to see what it would create:

```bash
node ~/.claude/skills/product-design-vault/scripts/scaffold.mjs --root . --product "فروشگاه نمونه" --vault Sample-Shop --features "cart=سبد خرید,checkout=پرداخت" --owner "مالک محصول" --project-folders --dry-run
```

## What you get

```
01-wiki/<Vault>/
  00-map/        master index, changelog, glossary of abbreviations
  01-shared/     anything used by more than one feature:
                 definitions, decisions, meetings
  02-features/   one folder per feature, with its own start page
  templates/     twenty document templates
  _sources/      raw inputs, read-only
  assets/        images
  99-archive/    documents that have been replaced
CLAUDE.md        rules for Claude Code
AGENTS.md        the same file, for Codex
```

Inside a feature, documents are grouped by design stage. A stage folder is created only when its first document is written, so there are no empty folders.

| Folder | What goes in it |
|---|---|
| `01-empathize` | User research, benchmarks |
| `02-define` | Problem definition, PR-FAQ, behaviour scenarios, PRD, experience map, premortem |
| `03-ideate` | Option comparisons, user flows, information architecture |
| `04-prototype` | Edge cases, design feedback, developer handoff |
| `05-test` | Heuristic self-review, usability tests |

The `--project-folders` option also creates four folders outside the vault: `02-sources` for large inputs, `04-outputs` for each agent's output, `05-skills` and `99-archive`.

## Everyday use

You can ask in Persian or English. The documents are written in Persian.

| Tell Claude Code | What it does |
|---|---|
| "Add this meeting note to the vault" | Puts the raw text in `_sources`, lists the documents that would change, and edits them once you approve. |
| "This benchmark is for the cart" | Creates a benchmark document in that feature's folder and records it on the feature page. |
| "Write a PRD for checkout" | Drafts one from the PRD template and leaves gaps where there is no data. |
| "Record this decision" | Creates a design decision record (DDR) with a permanent number: what was decided, why, and what was rejected. |
| "Compare these solutions" | Writes what is good, what is bad and what it would cost to change your mind for each option. It gives no scores and does not choose for you. |
| "Find the edge cases on this screen" | Checks the screen in unusual situations and reports what was never considered and where behaviour disagrees with the documents. |
| "Critique this PRD" | Assumes the project has failed and looks for the reasons. |
| "Summarise the test notes" | Separates observations from interpretation and turns them into findings. |
| "Add a search feature" | Creates only that feature's start page and leaves existing files alone. |

## Who may change what

This table is also written into the project's `CLAUDE.md`, so every agent that joins the project reads the same rules.

| What | Owner | What an agent may do |
|---|---|---|
| Raw sources | Nobody | Read only. If a document disagrees with a raw source, the source is right. |
| Decisions and meeting notes | People | No edits. It makes suggestions in chat. |
| Research, ideas and design | Shared | Draft, but ask for approval before writing. |
| Index, changelog and links | The agent | Keep them current without asking. |

These are written instructions, not locks. Agents read and follow them, but nothing stops a file from being edited. Keep the vault in git to be safe.

## Templates

| Stage | Template | File name | When to use it |
|---|---|---|---|
| Any | Feature page (MOC) | `T - MOC فیچر` | The start page of a feature: status, documents and gaps |
| Any | Meeting | `T - جلسه` | Decisions, actions and open questions from a meeting |
| Any | DDR | `T - DDR` | Recording a decision and the reason for it |
| Empathize | Research plan | `T - طرح پژوهش` | Before talking to users |
| Empathize | Research findings | `T - یافته‌های پژوهش` | After talking to users |
| Empathize | Benchmark | `T - بنچمارک` | Studying similar products to answer a specific question |
| Define | Problem definition | `T - تعریف مسئله` | Someone asked for a solution, but the problem is unclear |
| Define | PR-FAQ | `T - PR-FAQ` | Writing the product's promise before building it |
| Define | Behaviour scenarios | `T - سناریوهای رفتاری` | Making behaviour precise and testable |
| Define | PRD | `T - PRD` | Listing requirements and the limits of the work |
| Define | Experience map | `T - سفر کاربری` | Work that takes days and moves between people and tools |
| Define | Premortem | `T - نقد طرح` | Finding reasons for failure before a document is approved |
| Ideate | Option comparison | `T - مقایسهٔ گزینه‌ها` | There are several possible solutions |
| Ideate | User flow | `T - یوزرفلو` | The path through one task, its decision points and ways back |
| Prototype | Edge cases and errors | `T - حالت‌های لبه‌ای و خطا` | When things don't go smoothly: no data, a missed deadline, a failed save |
| Prototype | Design feedback | `T - بازخورد طراحی` | A design review: what was asked and what changed |
| Prototype | Developer handoff | `T - تحویل به توسعه` | Passing the design to engineering |
| Test | Heuristic self-review | `T - خودنقدی طراحی` | Checking against Nielsen's ten heuristics before testing with users |
| Test | Usability test plan | `T - طرح تست کاربر` | The questions, tasks and script for a test |
| Test | Usability findings | `T - یافته‌های تست کاربر` | From observations to findings, and from findings to actions |

Each method and its source is described, in Persian, in [reference/methods.md](reference/methods.md).

The templates are copied into your own vault's `templates` folder, so change them there as you like.

## Script options

| Option | What it sets | Default |
|---|---|---|
| `--root` | Project folder | Current folder |
| `--product` | Product name as it appears in documents | «محصول بدون نام» ("unnamed product") |
| `--vault` | Vault folder name | Derived from the product name |
| `--features` | Features as `slug=title`, separated by commas | None |
| `--owner` | Who owns decisions | Empty |
| `--agents` | Agents working in the project | `claude,codex` |
| `--project-folders` | Creates the folders outside the vault | Off |
| `--dry-run` | Shows what would be created and writes nothing | Off |

## FAQ

**What if the project already has a vault or a `CLAUDE.md`?**
The script never overwrites an existing file. It creates only what is missing and tells you at the end what to add by hand. The text of the rules is in `reference/claude-md-block.md`.

**Can the documents be in English?**
No. The templates and rules exist only in Persian. Only the folder names are in English.

**Does it work with Codex?**
Codex reads the project rules from `AGENTS.md`, which links to `CLAUDE.md`. The skill itself is written for Claude Code and has not been tested in Codex.

**Does it work on Windows?**
The script has been tested on macOS with Node.js 24, not on Windows. Creating the `AGENTS.md` symlink may need extra permission there. With `--agents claude` that file is not created.

**How do I update it?**
Run `git pull` in the skill folder. Vaults you have already built do not change.

**What happens if I remove the skill?**
Your vault stays as it is. It is only folders of Markdown files.

## Where the methods come from

The template text was written for this skill. The methods come from public sources:

- Research and testing guidance from the [GOV.UK Service Manual](https://www.gov.uk/service-manual/user-research), used under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/)
- [Working Backwards](https://workingbackwards.com/) by Colin Bryar and Bill Carr for the PR-FAQ, and [Introducing BDD](https://dannorth.net/blog/introducing-bdd/) by Dan North for behaviour scenarios
- [MADR](https://adr.github.io/madr/) and [Michael Nygard's article](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions) for options and decisions
- [Gary Klein's article](https://hbr.org/2007/09/performing-a-project-premortem) for the premortem
- [Jakob Nielsen's ten heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) for the self-review

The full list is in [reference/methods.md](reference/methods.md).

## License

**You may** install and use the skill for your own projects, modify your own copy, and keep and share the vaults and documents you create with it.

**You may not**, without written permission, republish the skill or its templates (free or paid), sell it, or publish a modified or translated version.

To ask for permission, open an issue. The full text is in [LICENSE](LICENSE).
