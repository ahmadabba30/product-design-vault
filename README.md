# design-vault

A Claude Code skill that scaffolds and maintains a Persian (RTL) Obsidian documentation vault for product-design projects: feature-first folders, design-thinking stages, decision records and document templates.

<div dir="rtl">

## این اسکیل چه می‌کند؟

اسکیل `design-vault` برای پروژهٔ طراحی محصول یک ولت Obsidian فارسی می‌سازد و به ایجنت یاد می‌دهد آن را مرتب نگه دارد. سندها اول بر اساس فیچر چیده می‌شوند و بعد بر اساس مرحلهٔ طراحی، چون کار روزمره حول یک فیچر می‌چرخد.

سه کار دارد:

- **ساخت ولت:** پوشه‌ها، فهرست اصلی، چنج‌لاگ، یازده قالب سند و یک صفحهٔ شروع برای هر فیچر.
- **جا دادن منبع تازه:** جلسه، سند کارفرما یا بنچمارک کجا می‌رود و کدام سندها را عوض می‌کند. ایجنت پیش از ویرایش، فهرست سندها را نشان می‌دهد و تأیید می‌گیرد.
- **نگهداری:** بعد از هر تغییر، فهرست، صفحهٔ فیچر و چنج‌لاگ به‌روز می‌شوند.

## چه کسی چه چیزی را عوض می‌کند؟

- منبع خام فقط‌خواندنی است. اگر سندی با آن نخواند، منبع خام درست است.
- تصمیم‌ها و یادداشت جلسه‌ها مال آدم‌هاست. ایجنت فقط در چت پیشنهاد می‌دهد.
- فهرست، چنج‌لاگ و لینک‌ها کار ایجنت است و بدون پرسیدن به‌روز می‌شود.

قاعده‌ها در `CLAUDE.md` نوشته می‌شوند و `AGENTS.md` به همان فایل وصل است، تا Claude Code و Codex یک متن را بخوانند.

## نصب

پوشهٔ ریپو را در پوشهٔ اسکیل‌های Claude Code بگذار:

</div>

```bash
git clone https://github.com/ahmadabba30/design-vault.git ~/.claude/skills/design-vault
```

<div dir="rtl">

بعد در پروژه‌ات بگو «برای این پروژه ولت بساز». اگر می‌خواهی خودت اجرایش کنی، Node.js لازم است:

</div>

```bash
node ~/.claude/skills/design-vault/scripts/scaffold.mjs --root . --product "فروشگاه نمونه" --vault Sample-Shop --features "cart=سبد خرید,checkout=پرداخت" --project-folders --dry-run
```

<div dir="rtl">

با گزینهٔ `--dry-run` فقط می‌بینی چه ساخته می‌شود. اسکریپت هیچ فایل موجودی را بازنویسی نمی‌کند.

## چه ساخته می‌شود؟

</div>

```
01-wiki/<Vault>/
  00-map/        index, changelog, glossary
  01-shared/     shared definitions, decisions, meetings
  02-features/   one folder per feature, each with its own start page
  templates/     11 document templates
  _sources/      raw inputs, read-only
  assets/ · 99-archive/
```

<div dir="rtl">

## منبع روش‌ها

- وعدهٔ محصول با PR-FAQ نوشته می‌شود، از کتاب [Working Backwards](https://workingbackwards.com/).
- رفتار محصول با سناریوهای Given/When/Then نوشته می‌شود، از [Introducing BDD](https://dannorth.net/blog/introducing-bdd/) و [Gherkin](https://cucumber.io/docs/gherkin/reference/).

## مجوز

همهٔ حقوق محفوظ است. بازنشر، فروش و انتشار نسخهٔ تغییریافته بدون اجازهٔ کتبی مجاز نیست. متن کامل در فایل `LICENSE` است.

</div>
