# SVN Builders — Company Website

A modern, responsive, **frontend-only** corporate website for **SVN Builders** (civil construction, PEB structures and steel structures). The company name, email, phone number and project photos are SVN Builders' own. Product technical specifications come from a supplier profile PDF (`ACT PROFILE 1.pdf`). Details that belonged to that profile's company (address, certification, clients, capacity, factories) have been removed. See **Pending details** below.

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Lucide React icons

There is no backend, database, API or authentication. The enquiry form is validated in the browser and does **not** send data anywhere.

## Getting started

Requires **Node.js 18+** (LTS recommended).

```bash
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:5173
npm run build      # type-check and build for production into dist/
npm run preview    # serve the production build locally
npm run typecheck  # TypeScript check only
```

The `dist/` folder is a static site. It can be hosted on any static host, such as Netlify, Vercel, GitHub Pages or an ordinary web server. The build uses relative paths (`base: './'` in `vite.config.ts`), so it works at a domain root or in a sub-folder without changes.

## Deploy to GitHub Pages

The repository includes a workflow (`.github/workflows/deploy.yml`) that builds the site and publishes it to GitHub Pages on every push to `main`. It can also be run manually from the **Actions** tab.

### 1. Publish from your account

Create an empty **public** repository on GitHub (for example `svn-builders-site`), without a README. Then, in this folder:

```bash
git init
git add .
git commit -m "SVN Builders website"
git branch -M main
git remote add origin https://github.com/<your-username>/svn-builders-site.git
git push -u origin main
```

`.gitignore` keeps `node_modules`, `dist`, the source PDF and the original logo image out of the repository. Check `git status` before committing.

On GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. If the first workflow run failed because Pages wasn't enabled yet, re-run it from the **Actions** tab. The site is published at:

`https://<your-username>.github.io/svn-builders-site/`

### 2. Host a copy on a friend's account (fork)

1. Your friend opens your repository and clicks **Fork**.
2. In the fork, they open the **Actions** tab and click **"I understand my workflows, go ahead and enable them"**. GitHub turns off workflows in forks by default.
3. **Settings → Pages → Source → GitHub Actions.**
4. **Actions → Deploy to GitHub Pages → Run workflow** (on `main`).

Their copy is published at `https://<friend-username>.github.io/svn-builders-site/`. To pick up your later changes, they click **Sync fork** on their repository page; the push triggers a new deploy.

> To give your friend an independent repository with no "forked from" link, use **Use this template** (enable *Settings → Template repository* first) or **Settings → Transfer ownership** instead of forking. The Pages steps are the same.

### Custom domain (optional)

In **Settings → Pages → Custom domain**, enter the domain (e.g. `www.svnbuilders.com`) and add the DNS records GitHub shows. No code changes are needed.

## Project structure

```
.github/workflows/deploy.yml GitHub Pages build & deploy
brand/                      Refreshed logo as standalone SVGs (light, dark, mark)
public/favicon.svg          Brand mark favicon
src/
  assets/images/            Optimised photos extracted from the company profile
  components/
    layout/                 Navbar (sticky, mobile menu, scroll-spy), Footer
    sections/               Hero, About, Services, Capabilities, Projects,
                            WhyChooseUs, Contact
    ui/                     Logo, Modal, Reveal (scroll animation), SectionHeading
  data/                     All site content, kept separate from UI
    company.ts              Name, intro, motto, contact details, units, stats, codes
    services.ts             Product lines and their technical specifications
    projects.ts             Project gallery entries and filter categories
    strengths.ts            "Why Choose Us" cards
    navigation.ts           Nav links / section ids
  hooks/                    useInView, useActiveSection, useScrolled
  utils/validation.ts       Enquiry form validation rules
  index.css                 Tailwind theme (colours, fonts) and shared utilities
```

## Editing content

All text is in `src/data/`. To change a phone number, add a project or update a spec table, edit those files. No component code needs to change.

To add a project, put the image in `src/assets/images/`, import it in `src/data/projects.ts` and add an entry. Set the `location` field once it is known; until then the detail modal shows "Available on request".

## Brand

The SVN Builders mark is a pre-engineered steel portal frame enclosing a three-tower skyline, with the tallest tower in construction orange. It carries over the skyline and steel frame from the original SVN logo in a simpler form that stays clear at icon size. The wordmark reads **SVN BUILDERS** with the tagline *Building Your Vision*.

- Colours: navy `#0b1f3a`, orange `#f07c1b`
- Light and dark variants are used in the navbar, footer and favicon
- Standalone SVGs are in `brand/` (`svn-logo-light.svg`, `svn-logo-dark.svg`, `svn-mark.svg`)

## Features

- Sticky navbar, transparent over the hero and solid on scroll; active-section highlighting; accessible mobile menu
- Smooth scrolling, scroll-reveal animations (respects `prefers-reduced-motion`)
- Product cards that open a detail dialog with technical specification tables
- Filterable project gallery with a detail modal (keyboard ← → navigation)
- Accessible dialogs (focus trap, Escape to close, focus restore, scroll lock)
- Enquiry form with field-level validation, ARIA error messaging and a success state
- Responsive from 320 px phones to large desktops, with no horizontal scrolling

## Pending details

These details are still needed from SVN Builders. Until they arrive they are left off the site, so nothing unconfirmed is shown.

**Contact (`src/data/company.ts`)**
- Office address (and Google Maps link, if wanted)
- Additional phone or WhatsApp number, and business hours
- Website domain and social media links (Facebook, Instagram, LinkedIn, YouTube)

**Company background (`src/data/company.ts`, About section)**
- Year founded and the founder/owner's name
- Years of experience, number of projects completed, total area built
- Service area (cities/states covered)
- Registration details, if they should be shown (GSTIN etc.)
- Certifications (ISO etc.) and memberships
- Whether SVN Builders manufactures products or supplies them (and its relationship to the PDF's company and brands)
- Own vision and mission statements (the current values text is adapted from the PDF)

**Projects (`src/data/projects.ts`)**
- For each photo: project name, client (if it may be named), location, year, size (sq. ft / tonnage) and scope
- Confirmation that every photo is SVN's own work (especially the steel platform with the spiral staircase)
- More project photos, ideally landscape and without date stamps

**Services and claims**
- Whether every product line listed (LGSF, deck sheets, PUF panels, crash barriers, UPVC roofing etc.) is offered
- Confirmation of the design codes listed (IS 800/875/1893, AISC, MBMA ...)
- Own photos for the product cards (the current ones come from the PDF)

**Clients and testimonials**
- Client names/logos with permission to display them, and any customer testimonials

**Contact form**
- Which delivery method to use for enquiries: Formspree/Web3Forms email, WhatsApp, or none
