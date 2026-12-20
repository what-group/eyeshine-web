<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Monorepo

- `apps/web` is the landing page, `apps/video` is the Remotion demo video, and `packages/ui` (`@eyeshine/ui`) is what both use. Anything both apps draw belongs in `packages/ui`. An app never imports from the other app.
- `next` is installed in `apps/web`, so its docs are in `apps/web/node_modules/next/dist/docs/`.

## ui-sdk

- Before using ui-sdk, follow the `ui-sdk` skill if it's installed, and read `packages/ui/node_modules/@ui-sdk/react/docs/llms.txt`.
- To build a new component, also search `packages/ui/node_modules/@ui-sdk/react/docs/core.md` by heading, and read `rendering.md` next to it.

## Components and tokens

- The project follows the shadcn architecture on the `ui-sdk` base. Run `pnpm dlx shadcn@latest add <name>` in `apps/web`; components land in `packages/ui/src/components`.
- Design tokens live in `packages/ui/src/styles/globals.css` under `:root` and `.dark`, written as `oklab()`. Expose new ones through `@theme inline`.
- Use semantic classes such as `bg-background` and `text-muted-foreground` in components. No raw colors or palette classes.
- ui-sdk's `--ui-*` variables point at the shadcn tokens. Change the token, not the `--ui-*` variable.
- `--input` and `--ring` are darker than shadcn's defaults so control edges and focus rings keep 3:1 contrast.

## Landing page

- The look is its own, not the app's: Bagel Fat One headlines (`display`), Figtree text, and the `tone-*` section colors.
- `Headline` turns every "oo" into a pair of eyes, so write headlines that have one.
- Eyes are friendly toys in pairs: flat irises, big pupils, bright lids. Never realistic, skin-colored or glowing red. Only the camera lens is single.
- The 3D wall of eyes lives in `packages/ui/src/scene`, in plain three.js. `moods.ts` holds one entry per `data-scene` section.
- All motion starts in `experience.tsx`, which skips it for reduced motion. Anything that keeps moving must also stop on `data-paused`.
- The download link comes from GitHub's latest release through `apps/web/src/lib/release.ts`. Never hardcode a version.
- Copy sounds like a friend who travels a lot. Jokes are on objects, never on people, and one per section. Nothing funny in the Found section. Never say a room is safe, and never use guilt, countdowns or teasing lines.
- Never mention price, “free” or “no ads”, because the business model isn’t decided. Never say nothing is sent: the Privacy section lists what goes online, and it must match `docs/app.md` in the app’s repository.
- The 14 places are `things` in `room-things.tsx`, drawn on a 400 by 500 grid. The same room appears on the page and in the app screen.
- The phones show live screens from `app-screens.tsx`, not images. They follow `docs/design.md` in the app's repository, so change both together.
- `apps/web/src/lib/pan.ts` carries the screens sideways with Lenis. Swipes, drags and arrows all move the page's own scroll, so never add a second scroller there.
- Every section's content sits on the `gutter` edge, the navbar included.
- The eye scrollbar only mirrors native scrolling, and shows only with a mouse. Never make it the way the page scrolls.
- Keep idle work low: the wall draws at 30 fps when nobody is touching it, and CSS loops run only inside a visible `data-loop`.

## Demo video

- Every frame must depend only on its frame number. Never use CSS transitions, running CSS animations, timers or `Math.random()`.
- The eyes follow `packages/ui/src/lib/gaze.ts`, as on the page. The wall simulates with `advance()` and paints with `draw()`.
- The video never uses viewport units or breakpoints, because Remotion Studio has a different viewport.
- The phone shows recordings of the real app from `public/app`, never drawn screens. Cover the status bar, and keep device names, photos and faces out.
- The film tells one story: a sister’s voice note, in one room. Never turn it into a list of features, and keep it under 100 seconds.
- Time everything in `src/story.ts` from spoken words with `when()`, never from fixed seconds.
- The older sister is worried, not cheerful, and talks like a real voice note in Indian English, with fillers and repeats. If a line sounds like an ad, rewrite it.
- Both voices are fluent Indian English on `eleven_multilingual_v2`, the model they were trained on. Newer models smooth the accent away, and spelling the lines in Hindi letters makes it too heavy.
- Record each voice in one take. Lines recorded one by one sound robotic.
- On screen there are only names, places and key terms, with no full stop. Never caption the voice.
- The music is silent while the sister says what to do if a camera is found. Keep jokes and sounds out of that part.
- The script is `src/script.ts` and follows the same copy rules as the page. Keys stay in `apps/video/.env`.

## Commits

- Use Conventional Commits on a single line, with no body: `type(scope): summary`, such as `feat(auth): add sign-in form`.
- Split work into several small commits, one idea each.
- Never add `Co-Authored-By` or other attribution trailers.
- The repository uses the SHA-256 object format. Never recreate it with Git's SHA-1 default; a new copy made with `git init` needs `--object-format=sha256`.
