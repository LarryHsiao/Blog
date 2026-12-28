# Writing Voice

A post should read as if the author wrote it. The author's own posts are the standard, and the rules below only point at what to notice in them. On voice and sentence flow the samples win over the rules. The marks of AI prose, the direct opening and the plain title below hold even where a sample does otherwise.

**Before writing:**

1. Read the samples, all written by hand:
   - `content/2022-06-28-my-tips-of-viewmodel-on-android.md`
   - `content/2023-01-31-a_experience_debug_websocket_connection.md`
   - `content/2023-06-08-choice-of-tech-a-experience-sharing.md`

   Take how they explain, how often they say 我, how they connect sentences, and how they talk to the reader (「聽起來很單純對吧?」「那我要怎麼改才行呢?」). Do not take their facts, or their typos.
2. Read `voice-edits.md`: sentences the author sent back, and what replaced them.
3. Ask the author two or three questions that only they can answer, such as how they noticed the problem, what they tried that did not work, or why they chose this option. Skip what they already told you. If they do not answer, write without it and list the gap in chat. Never invent an experience, a feeling, a number, a command that was not run, or advice the author did not give.

**While writing:**

- Write complete sentences that say the thing directly. Do not chop them into fragments for effect.
- Write in the first person where the author did, chose or thought something. Do not add 我 to a sentence that has no such thing behind it.
- Open by saying what the post is about, not with a dramatised scene.
- Keep doubt where it is real (我認為, 似乎, 應該).
- Avoid the marks of AI prose: em dashes (——), 「不是 X，是 Y」, a clever line closing a paragraph, a cute heading, corporate jargon, and polished transitions ("furthermore", "in conclusion", 綜上所述, 值得一提的是).
- Give the post a plain title that says what it covers, and a slug to match.

Good: 核准還是由人來做，在票上留言 `[APPROVE]`，下一輪掃到就會接著做。
Bad: 還在。只是不在鍵盤前面。

**Languages:** write the zh version first and let the author review it. The en and jp versions then carry the same content in the same plain register, in natural sentences of their own language.

**After the author corrects the wording:** add the before and after to `voice-edits.md` in the same change. Record wording only, not corrected facts.

This governs body prose and titles. File naming, front matter shape, and the trio convention (identical `slug`/`date`/`tags` across `.md`/`.en.md`/`.jp.md`) are not restated here; there is no `README.md` in the repo to read, so copy the front matter of a recent post.

# AI Disclosure

A post written with AI help is marked by a badge, never by a line in the body. Add this to the front matter of every file in the trio, after `[taxonomies]`:

```toml
[extra]
ai_model = "Claude Opus 4.7"
```

- The badge (`AI`) then shows beside the date and read time, in the listing and on the post page; its hover text names the model and says the post was completed by AI from my own notes (zh/en/jp sentence chosen by the page's language). Markup lives in the `ai_badge` macro in `templates/macros/page.html`, called from that file's listing macro and from `templates/blog-page.html`; style: `.ai-badge` in `static/custom.css`.
- Do not write a "本文由 AI…" / "Note: …" / "注：…" blockquote. It displaces the first paragraph from the listing summary.
- A hand-written post leaves `ai_model` out, and shows no badge.

# Deployment

The blog is deployed automatically by CI (TeamCity) after every new commit to `master`. A push to `master` therefore goes live — check the build (`zola build`) and the change locally before pushing.
