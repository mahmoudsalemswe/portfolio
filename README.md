# Portfolio - Mahmoud Mohamed Ibrahim

A static, single-page portfolio. Dark and technical: near-black surfaces, one lime accent, Geist type, and one distorted wireframe icosahedron in the hero.

## Stack

- Next.js 15 (App Router) with TypeScript, exported as a static site
- Tailwind CSS
- React Three Fiber + Three.js for the hero object (lazy loaded, custom vertex-displacement shader)
- Geist Sans and Geist Mono, bundled through the `geist` package (no external font requests)

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build      # writes the static site to ./out
```

`out/` is a plain static folder. Drag it onto Netlify or Cloudflare Pages, or push the repo to GitHub and import it in Vercel (framework preset: Next.js, build command `npm run build`, output directory `out`).

## Where things live

- `app/page.tsx` - the page: hero, work, experience, stack, certifications, contact
- `app/globals.css` - base styles, reveal animation, reduced-motion handling
- `components/Hero.tsx` - hero layout; lazy loads the 3D scene
- `components/HeroScene.tsx` - the icosahedron, its shader, cursor parallax, reduced-motion and no-WebGL fallbacks
- `components/StaticGlyph.tsx` - static SVG icosahedron used when WebGL is unavailable
- `lib/data.ts` - **edit this to change content**: projects, roles, stack groups, certifications, links

## Content notes

- Project links point at github.com/MahmoudElhefnawyy. Only MatchIQ has a public repo linked directly; the other three point at the profile until their repos are public.
- Motion is limited to small scroll reveals and hover states. With `prefers-reduced-motion` set, reveals are instant and the hero renders one static frame.
- No analytics, no backend, no cookies.
- `scripts/shots.mjs` and `scripts/verify.mjs` are the screenshot and fallback checks used while building it; they need a local Chrome and are not part of the site.
