<p align="center">
  <img src="src/app/icon.svg" width="112" height="112" alt="Eyeshine logo: a half-lidded eye with a glint in its pupil">
</p>

<h1 align="center">Eyeshine website</h1>

<p align="center">
  <strong>Is this room looking at you?</strong><br>
  The landing page for <a href="https://github.com/what-group/Eyeshine">Eyeshine</a>, the Android app that helps you spot hidden cameras with just your phone.
</p>

<p align="center">
  <img src="src/app/opengraph-image.png" width="800" alt="The Eyeshine home page: pairs of toy eyes on an orange wall, around one camera lens">
</p>

## What's on the page

- **A wall of eyes** in 3D. They follow your cursor or finger, and shut when you poke them. The only thing with one eye is the camera.
- **Headlines that look back.** Every "oo" is a pair of eyes.
- **Four checks** as stacking cards, and **six app screens** that travel sideways as you scroll.
- **A room with 14 hiding places.** Tap each thing to shut its eye.
- **A download button that keeps itself up to date.** It links to the newest release of the app on GitHub.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer and [pnpm](https://pnpm.io). There are no environment variables to set.

```bash
pnpm install
pnpm dev
```

Then open [localhost:3000](http://localhost:3000).

| Command | What it does |
|---|---|
| `pnpm dev` | Starts the site for development |
| `pnpm build` | Builds it for production and checks the types |
| `pnpm start` | Runs the production build |
| `pnpm lint` | Checks the code with ESLint |

## Built with

[Next.js](https://nextjs.org), [React](https://react.dev), [Tailwind CSS](https://tailwindcss.com), [ui-sdk](https://ui-sdk.dev) with [shadcn](https://ui.shadcn.com), [three.js](https://threejs.org), [GSAP](https://gsap.com) and [Lenis](https://github.com/darkroomengineering/lenis).

## Where things are

| Path | What's in it |
|---|---|
| `src/app` | The page, its metadata, the icon, the share image and `globals.css` with every design token |
| `src/components/landing` | The sections of the page, in the order `page.tsx` lists them |
| `src/components/landing/experience.tsx` | Starts all the motion, and skips it for people who turned motion off |
| `src/components/landing/app-screens.tsx` | The six phone screens, drawn live |
| `src/components/landing/room-things.tsx` | The room and its 14 hiding places |
| `src/components/ui` | shadcn components |
| `src/lib/scene` | The 3D wall of eyes |
| `src/lib/pan.ts` | The sideways scroll |
| `src/lib/release.ts` | Finds the app's newest release, and checks again every hour |

## Change something

- **Colors:** edit the `--tone-*` tokens in `src/app/globals.css`. They are written in `oklab()`, and the 3D wall reads them too.
- **A hiding place:** edit `things` in `room-things.tsx`.
- **A headline:** `Headline` adds the eyes by itself, so write one with an "oo" in it.
- **The look as a whole:** the app's design file covers the logo, type, color and writing style. Keep the two in step.

[AGENTS.md](AGENTS.md) has the rules for code, copy and design. Please read it first, even if you're a person.

## Accessibility

The page works with a keyboard and with touch. It has a pause button for the motion, stays still for people who prefer reduced motion, and keeps text contrast at 4.5:1 or better.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org) on a single line, such as `feat(landing): add the room`. No attribution trailers. This repository uses Git's SHA-256 object format.

## Credits

Made by [Boss Bandits](https://github.com/what-group). Type is [Bagel Fat One](https://fonts.google.com/specimen/Bagel+Fat+One) and [Figtree](https://fonts.google.com/specimen/Figtree), icons are from [Lucide](https://lucide.dev) and [Simple Icons](https://simpleicons.org), and the phone frame is adapted from [Magic UI](https://magicui.design/docs/components/android) (MIT).
