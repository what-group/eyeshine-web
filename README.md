<p align="center">
  <img src="apps/web/src/app/icon.svg" width="112" height="112" alt="Eyeshine logo: a half-lidded eye with a glint in its pupil">
</p>

<h1 align="center">Eyeshine website</h1>

<p align="center">
  <strong>Is this room looking at you?</strong><br>
  The landing page for <a href="https://github.com/what-group/Eyeshine">Eyeshine</a>, the Android app that helps you spot hidden cameras with just your phone.
</p>

<p align="center">
  <img src="apps/web/src/app/opengraph-image.png" width="800" alt="The Eyeshine home page: pairs of toy eyes on an orange wall, around one camera lens">
</p>

## What's on the page

- **A wall of eyes** in 3D. They follow your cursor or finger, and shut when you poke them. The only thing with one eye is the camera.
- **Headlines that look back.** Every "oo" is a pair of eyes.
- **Four checks** as stacking cards, and **six app screens** that travel sideways as you scroll.
- **A room with 14 hiding places.** Tap each thing to shut its eye.
- **A download button that keeps itself up to date.** It links to the newest release of the app on GitHub.

## What's in this repository

| Folder | What it is |
|---|---|
| `apps/web` | The landing page, in Next.js |
| `apps/video` | The demo video, in [Remotion](https://remotion.dev), made from the same components as the page |
| `packages/ui` | What both share: the design tokens, eyes, headlines, phone screens, the room, the 3D wall and the shadcn components |

## Run it

You need [Node.js](https://nodejs.org) 22.18 or newer and [pnpm](https://pnpm.io). The website needs no environment variables.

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
| `pnpm lint` | Checks all the code with ESLint |
| `pnpm typecheck` | Checks the types in every package |
| `pnpm studio` | Opens the video in Remotion Studio |
| `pnpm voice` | Records the two voices with ElevenLabs |
| `pnpm sound` | Makes the music and sound effects with ElevenLabs |
| `pnpm render` | Renders the video to `apps/video/out/eyeshine-demo.mp4` |

On Vercel, set the project's **Root Directory** to `apps/web`.

## The demo video

The film is one voice note. An older sister tells her little sister about her own first night away, when a red light on the ceiling kept her up till morning, and then how to check the room. It all happens in the room from `room-things.tsx`, and one camera moves through it.

The renders, app recordings, voices, music and sounds aren’t in this repository, so make them before you open the video. To record it, put your [ElevenLabs](https://elevenlabs.io) key in `apps/video/.env`, which Git ignores:

```
ELEVENLABS_API_KEY=your-key
```

| Command | What it makes |
|---|---|
| `pnpm voice` | Both voices, each in one take with the long gaps shortened, and the time of every word in `src/voice.json` |
| `pnpm sound` | The music and the sound effects that aren’t there yet |
| `pnpm render` | The film at 1080p, 30 fps |
| `pnpm render:4k` | The film at 4K, 60 fps |
| `pnpm thumbnail` | The YouTube thumbnail. The title and description are in `apps/video/YOUTUBE.md` |

- **Change what they say:** edit `src/script.ts`, then run `pnpm voice`. The pictures wait for words, so `src/story.ts` has to know any word you change. Delete `public/sound/score.mp3` and run `pnpm sound` too, because the music is written to the length of the voice.
- **Change what you see:** edit `src/story.ts`, which holds every camera move, light, blink, phone and sound.
- **Change the phone:** record the app with `adb shell screenrecord` into `apps/video/public/app`, and check that it shows no names, photos or notifications.

## Built with

[Next.js](https://nextjs.org), [React](https://react.dev), [Tailwind CSS](https://tailwindcss.com), [ui-sdk](https://ui-sdk.dev) with [shadcn](https://ui.shadcn.com), [three.js](https://threejs.org), [GSAP](https://gsap.com) and [Lenis](https://github.com/darkroomengineering/lenis).

## Where things are

| Path | What's in it |
|---|---|
| `apps/web/src/app` | The page, its metadata, the icon and the share image |
| `packages/ui/src/styles/globals.css` | Every design token |
| `apps/web/src/components/landing` | The sections of the page, in the order `page.tsx` lists them |
| `apps/web/src/components/landing/experience.tsx` | Starts all the motion, and skips it for people who turned motion off |
| `packages/ui/src/brand/app-screens.tsx` | The six phone screens, drawn live |
| `packages/ui/src/brand/room-things.tsx` | The room and its 14 hiding places |
| `packages/ui/src/components` | shadcn components |
| `packages/ui/src/scene` | The 3D wall of eyes |
| `apps/web/src/lib/pan.ts` | The sideways scroll |
| `apps/web/src/lib/release.ts` | Finds the app's newest release, and checks again every 10 minutes |
| `apps/video/src/story.ts` | When everything in the film happens |

## Change something

- **Colors:** edit the `--tone-*` tokens in `packages/ui/src/styles/globals.css`. They are written in `oklab()`, and the 3D wall reads them too.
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
