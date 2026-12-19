<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## ui-sdk

- Before using ui-sdk, follow the `ui-sdk` skill if it's installed, and read `node_modules/@ui-sdk/react/docs/llms.txt`.
- To build a new component, also search `node_modules/@ui-sdk/react/docs/core.md` by heading, and read `rendering.md` next to it.

## Components and tokens

- The project follows the shadcn architecture on the `ui-sdk` base. Add components with `pnpm dlx shadcn@latest add <name>`; they land in `src/components/ui`.
- Design tokens live in `src/app/globals.css` under `:root` and `.dark`, written as `oklab()`. Expose new ones through `@theme inline`.
- Use semantic classes such as `bg-background` and `text-muted-foreground` in components. No raw colors or palette classes.
- ui-sdk's `--ui-*` variables point at the shadcn tokens. Change the token, not the `--ui-*` variable.
- `--input` and `--ring` are darker than shadcn's defaults so control edges and focus rings keep 3:1 contrast.

## Landing page

- The look is its own, not the app's: Bagel Fat One headlines (`display`), Figtree text, and the `tone-*` section colors.
- `Headline` turns every "oo" into a pair of eyes, so write headlines that have one.
- Eyes are friendly toys in pairs: flat irises, big pupils, bright lids. Never realistic, skin-colored or glowing red. Only the camera lens is single.
- The 3D wall of eyes lives in `src/lib/scene`, in plain three.js. `moods.ts` holds one entry per `data-scene` section.
- All motion starts in `experience.tsx`, which skips it for reduced motion. Anything that keeps moving must also stop on `data-paused`.
- The download link comes from GitHub's latest release through `src/lib/release.ts`. Never hardcode a version.
- Copy sounds like a friend who travels a lot. Jokes are on objects, never on people, and one per section. Nothing funny in the Found section. Never say a room is safe, and never use guilt, countdowns or teasing lines.
- The 14 places are `things` in `room-things.tsx`, drawn on a 400 by 500 grid. The same room appears on the page and in the app screen.
- The phones show live screens from `app-screens.tsx`, not images. They follow `docs/design.md` in the app's repository, so change both together.
- `src/lib/pan.ts` carries the screens sideways with Lenis. Swipes, drags and arrows all move the page's own scroll, so never add a second scroller there.
- Every section's content sits on the `gutter` edge, the navbar included.
- The eye scrollbar only mirrors native scrolling, and shows only with a mouse. Never make it the way the page scrolls.
- Keep idle work low: the wall draws at 30 fps when nobody is touching it, and CSS loops run only inside a visible `data-loop`.

## Commits

- Use Conventional Commits on a single line, with no body: `type(scope): summary`, such as `feat(auth): add sign-in form`.
- Split work into several small commits, one idea each.
- Never add `Co-Authored-By` or other attribution trailers.
- The repository uses the SHA-256 object format. Never recreate it with Git's SHA-1 default; a new copy made with `git init` needs `--object-format=sha256`.
