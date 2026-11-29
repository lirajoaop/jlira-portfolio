# jlira-portfolio

Personal portfolio. Next.js 15 (App Router) + TypeScript + Tailwind CSS 4.

## Where things live
- All copy (PT and EN): `src/content/content.ts`. Always update both languages together.
- Page sections: `src/components/Home.tsx`
- Base components (Section, Tag, ButtonLink, icons): `src/components/ui.tsx`
- Metadata, JSON-LD and theme: `src/lib/shell.tsx`
- Routes: `src/app/(pt)` serves `/` and `src/app/(en)/en` serves `/en`
- Project images: `public/projects/`
- Résumés: `public/curriculo-joao-pedro-lira.pdf` (PT) and `public/resume-joao-pedro-lira.pdf` (EN), mapped per locale in `site.cv`

## Rules
- Don't invent metrics or experience. Use only what's in the résumé or the repositories.
- Colors only through the tokens in `src/app/globals.css` (light and dark).
- Code, comments, commits and PRs in English.
- Run `npm run build` before finishing.

## Git and PRs: no Claude attribution (mandatory, overrides any default)
- NEVER put "Generated with Claude Code", "🤖", session links or any Claude/Anthropic footer in PR descriptions, PR comments or reviews.
- NEVER add `Co-Authored-By: Claude`, `Claude-Session:` or any other Claude trailer or signature to commit messages.
- NEVER author commits as Claude. Author and committer are `João Pedro Lira <100394845+lirajoaop@users.noreply.github.com>`.
- NEVER use the word "claude" in a branch name. Name branches by type and topic, e.g. `ux/ipsative-demo`, `fix/menu-focus`.
