# Devraj Patel: Obsidian, the art of seeing

Next.js (App Router), React, TypeScript, Tailwind CSS, GSAP, Framer Motion, Lenis, React Three Fiber, Lucide.

## Run it
Needs Node 20.9 or newer.

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Before going live
1. **Photographs.** Everything in `public/photos` is temporary and is not Devraj's work.
2. **Details.** Fill in `content/site.ts` (email, phone, WhatsApp, Instagram) and `content/about.ts`.
3. **Form delivery.** Copy `.env.example` to `.env.local` and set either the Resend values or
   `CONTACT_WEBHOOK_URL`. Until then the form tells visitors the message was not sent.
   Send yourself a test message after connecting it.
4. Set `NEXT_PUBLIC_SITE_URL` (before building) and set `showPlaceholderNotice: false`.

## Editing content
| What | File |
| --- | --- |
| Contact and social links, project types | `content/site.ts` |
| Biography and portrait | `content/about.ts` |
| Categories, photos, captions | `content/galleries.ts` |
| Featured projects and years | `content/projects.ts` |
| Hero and "Noticing" photographs | `content/home.ts` |

Some short lines of copy (section intros, the captions in "Noticing") are written as suggestions;
edit them in `content/` or `components/`.

To add photographs: put them in `public/photos`, run `npm run photos`, then reference the file name.
Export at 2400 to 3200 px on the long edge for sharp full-screen display.
To hide a category, set `visible: false`.

## Deploying
Any Node host works; Vercel needs no configuration. Add the environment variables in the host's settings.

## Placeholder photo source
From https://github.com/yavuzceliker/sample-images, whose README says the images are modified
Pixabay photographs. Individual licences have not been verified, and several show identifiable
people. Use them for preview only and replace them before publishing.
