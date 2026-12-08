---
name: ui-builder
description: Build and refine a simple, clean, professional portfolio UI with shadcn/ui, Tailwind CSS and React/Next.js. Use whenever the user mentions their portfolio, personal website, landing page, hero, projects section, about page, resume page, or wants a UI that looks polished, minimal, clean or professional, even if they do not say "shadcn".
license: MIT
compatibility: opencode
metadata:
  stack: nextjs, react, tailwindcss, shadcn-ui, typescript
  audience: professionals, recruiters, clients
---

# Clean Professional Portfolio UI with shadcn/ui

Build a portfolio that feels calm, confident and easy to read. The design should
step back and let the work speak: plenty of white space, one typeface family,
neutral colors, and almost no decoration. A recruiter or client should understand
who you are, what you do and where to find your work within 30 seconds.

**Principle: if an element does not help someone understand or contact you, remove it.**

## When to use this skill

- Creating a new portfolio or restyling an existing one.
- Adding or changing any section: hero, about, skills, projects, experience, contact, footer, navbar.
- The user asks for "simple", "clean", "minimal", "professional" or "modern".

## Step 0: Inspect before writing

1. Read `package.json`, `components.json`, `tailwind.config.*`, `app/globals.css` (or `src/`).
2. Detect: Next.js (App Router vs Pages), Vite + React, Tailwind v3 vs v4, TypeScript, package manager (lockfile).
3. If shadcn is not initialised, run `npx shadcn@latest init` (use the detected package manager equivalent). Choose **New York** style, **neutral** base color, CSS variables enabled.
4. Never overwrite the user's existing content, copy or routes without asking. Extend instead.
5. When restyling an existing techy design, **remove** the old gimmicks (terminal prompt, blinking cursor, command palette, window-chrome frames, code-block About, git-log timeline, mono labels) rather than hiding them. Keep the content and routes.
6. Ask once for missing real data (name, role, links, 3-6 projects). If not provided, use clearly marked placeholders in a single `data/portfolio.ts` file so content is easy to swap.

## Install only what is needed

```bash
npx shadcn@latest add button badge card separator sheet avatar input textarea sonner
```

Add extras (`tabs`, `tooltip`, `skeleton`) only when a section requires them. Do not install the whole registry.

## Design system

### Mood
Quiet, editorial, trustworthy. Think a well-set résumé on a good website, not an IDE.
**Light theme is the default**; dark theme is supported and follows the system setting.

### Typography
- One family only: **Inter** or **Geist Sans** via `next/font` (`display: swap`).
- No monospace for labels, tags, dates or navigation. Mono appears only inside real code snippets, if any.
- Sentence case everywhere. No ALL CAPS labels, no tracked-out eyebrows above headings.
- Scale (keep it small and consistent):
  - Hero name: `text-4xl md:text-5xl font-semibold tracking-tight`
  - Section heading: `text-2xl md:text-3xl font-semibold tracking-tight`
  - Item title: `text-lg font-medium`
  - Body: `text-base leading-7 text-pretty`, secondary text in `text-muted-foreground`
- Keep paragraphs under about 70 characters wide (`max-w-prose`).

### Colour tokens (edit `globals.css`, never hardcode hex in components)

| Token | Light | Dark |
|---|---|---|
| `--background` | `#ffffff` | `#0f0f10` |
| `--foreground` | `#171717` | `#f4f4f5` |
| `--muted-foreground` | `#6b6b73` | `#a1a1aa` |
| `--border` | `#e7e7ea` | `#27272a` |
| `--card` | `#fafafa` | `#161618` |
| `--primary` | one calm accent, e.g. deep blue `#2554d6` (dark: `#6b8cff`) | |

Rules:
- Mostly neutral. The single accent is for links, focus rings and the primary button, nothing else.
- No gradients, glows, neon or tinted washes.
- Contrast must meet WCAG AA (4.5:1 body text) in **both** themes.
- Use `bg-background`, `text-muted-foreground`, `border-border`, not raw Tailwind colours.

### Layout
- Container: `mx-auto max-w-3xl px-6` for text-led pages; `max-w-5xl` only for the projects grid.
- Section spacing: `py-16 md:py-24`. Generous white space is the main design tool.
- Left-aligned content throughout. Do not center body text.
- One border radius (`rounded-lg`, matching `--radius`) everywhere.
- Prefer thin borders and spacing over shadows. If a shadow is used, one subtle level only (`shadow-sm`).
- No background patterns, grids or decorative shapes.
- Do not turn everything into identical cards. Use plain lists and dividers (`Separator`) where content is simple; use cards only for projects.

## Section blueprints

### Navbar
- Sticky, `bg-background/80 backdrop-blur`, `border-b`, height 56-64px.
- Left: your name in plain text (`font-medium`), linking to top.
- Right: 3-5 text links (Projects, Experience, About, Contact), theme toggle (icon button with `aria-label`).
- Active link shown with foreground colour, not a pill or underline animation.
- Mobile: shadcn `Sheet` menu.

### Hero
- H1 with your name, one line for your role, one or two sentences of pitch (under 30 words, plain language).
- Two actions at most: primary `Button` "View projects", outline `Button` "Contact me". Optional text link for CV.
- Small row of icon links (GitHub, LinkedIn, Email) using `lucide-react`, each with `aria-label`.
- Optional: a portrait in an `Avatar` or rounded image. No stock illustrations, no code card, no status pill.

### About
- Single column, 2-3 short paragraphs. Concrete outcomes beat adjectives ("reduced page load time by 40%").
- Optional small facts list (location, current role, languages) as plain `dl` rows.

### Skills
- Short, grouped plain-text lists (e.g. "Frontend: React, Next.js, TypeScript"). Use `Badge variant="secondary"` only if it improves scanning.
- No percentage bars, star ratings or logo walls.

### Projects (most important section)
- Grid `md:grid-cols-2`, 3-6 projects, ordered by strength.
- Each `Card`: optional screenshot (fixed aspect ratio, `next/image`, `loading="lazy"`, meaningful `alt`), title, one-sentence description, 3-5 tech names in `text-sm text-muted-foreground`, links (Live, Source).
- Hover: border colour changes to `border-foreground/20`. No lift, no scale, no glow.
- Whole card focusable if clickable.
- Content formula: **what it is, who it is for, what you did, result.**

### Experience
- Simple list, newest first: role and company on one line, dates in `text-muted-foreground`, 2-3 bullet outcomes. Separate entries with `Separator` or spacing. No timeline rail, no dot markers.

### Contact
- Short pitch, visible email address with a "Copy email" button and `sonner` toast, social links.
- If a form is requested: shadcn `Input`, `Textarea`, `Button`; validate with `react-hook-form` + `zod`; handle loading/error/success states; add honeypot field. Never fake submission success.

### Footer
- One line: `© 2026 Your Name`. Optional links. Nothing else.

## Motion

- Default is **no decorative motion**.
- Allowed: colour transitions on hover/focus (150ms), and responses to user actions (menu opening, toast, button loading state).
- Do not add scroll-reveal animations, staggered entrances, parallax or looping animations.
- Respect `prefers-reduced-motion` for any transition that exists.

## Code quality requirements

- TypeScript, strict. No `any`.
- Content in `data/portfolio.ts` (typed). Components are presentational.
- Structure:
  ```
  app/
    layout.tsx        # fonts, ThemeProvider, metadata
    page.tsx          # composes sections
    globals.css       # tokens
  components/
    ui/               # shadcn generated (do not hand-edit unless necessary)
    sections/         # hero.tsx, about.tsx, projects.tsx, ...
    site/             # navbar.tsx, footer.tsx, theme-toggle.tsx
  data/portfolio.ts
  lib/utils.ts
  ```
- Use `cn()` for conditional classes. Prefer composition of shadcn primitives over custom CSS.
- Server components by default; add `"use client"` only for interactivity (theme toggle, mobile menu, copy button).
- Theme via `next-themes` with `attribute="class"`, `defaultTheme="system"`, `suppressHydrationWarning` on `<html>`.
- Avoid adding dependencies for effects. No `framer-motion` unless the user asks for animation.

## Accessibility and performance checklist

- [ ] Semantic landmarks: `header`, `nav`, `main`, `section[aria-labelledby]`, `footer`.
- [ ] One `h1`; headings in order.
- [ ] Visible focus ring (`focus-visible:ring-2 ring-ring`).
- [ ] Icon-only buttons have `aria-label`.
- [ ] Skip-to-content link.
- [ ] Images: `next/image`, explicit sizes, `alt`.
- [ ] Metadata: title, description, Open Graph image, favicon, `theme-color`.
- [ ] Both light and dark themes checked for contrast.
- [ ] Lighthouse target: 95+ across Performance, Accessibility, Best Practices, SEO.
- [ ] Responsive at 360, 768, 1024, 1440px. No horizontal scroll.

## Workflow

1. **Inspect** the repo (Step 0) and state the detected stack in one line.
2. **Plan** briefly: list the sections, the accent colour and the typeface. List which old techy elements will be removed.
3. **Set up** tokens, font, theme provider, and install shadcn components.
4. **Build** the data file, then layout, navbar/footer, then sections top to bottom.
5. **Polish**: spacing consistency, hover/focus states, mobile nav, empty states.
6. **Critique**: look at the page and remove one more decoration. If a section still feels busy, simplify it.
7. **Verify**: run type check, lint and build (`pnpm lint && pnpm build` or equivalent). Fix errors before reporting done. If a dev server is available, check mobile and desktop widths.
8. **Report**: summarise files changed, how to edit content (`data/portfolio.ts`), and any placeholders still to replace.

## Copywriting rules

- First person, calm, concrete. Lead with what you do and for whom.
- Plain language, sentence case, active voice. Button text says what happens ("View projects", "Copy email").
- Quantify results where real numbers exist; never invent metrics. Mark unknowns as `TODO`.
- No clichés ("passionate", "ninja", "rockstar", "guru") and no jokes in the UI chrome.
- Keep the hero pitch under 30 words.

## Common mistakes to avoid

- Leftover developer gimmicks: terminal prompts, `// comments` as labels, monospace everywhere, blinking cursors, fake window frames.
- More than one accent colour, or gradients and glows.
- Centered everything, or every section wrapped in identical cards.
- Animations on every section or card.
- Hardcoded colours instead of theme tokens.
- Editing `components/ui/*` heavily instead of wrapping them.
- Skill-percentage bars, stock illustrations, lorem ipsum left in place.
- Only testing one theme.