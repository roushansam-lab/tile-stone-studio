# AEC Technical Studio — Tile & Stone Shop Drawing Website

A static-export Next.js website focused exclusively on tile and stone shop drawing outsourcing, technical detailing, material coordination, drawing revisions and construction documentation.

## Run locally

```bash
npm install
npm run dev
```

## Build for Vercel

```bash
npm run build
```

The project uses Next.js static export (`output: export`). Vercel detects Next.js automatically. The generated static site is written to `out/`.

## Website structure

- Home
- Services (five specialist service groups with individual detail pages)
- Industries (six sectors)
- Our Process (six stages and four engagement models)
- Portfolio (nine drawing categories with illustrative technical-sheet previews)
- About Us (technical capabilities and the three approved software tools)
- FAQ
- Contact Us
- Case-study example templates
- Privacy Policy and Terms

## Scope controls

The website content is restricted to tile and stone shop drawings, technical details, material documentation, coordination/revisions and construction documentation. It does not offer BIM, Revit, Navisworks, LOD, MEP, clash detection, scan-to-BIM, 3D modelling/rendering, VR, millwork, CNC or unrelated AEC services.

## Before publishing

1. Replace `AEC Technical Studio` if the verified business name is different.
2. Replace `hello@yourdomain.com` in `app/components/Shell.js` and `app/contact/page.js` with the verified enquiry email.
3. Replace `https://your-domain.com` in `app/data.js`, `app/sitemap.js` and `app/robots.js` with the production domain.
4. Review legal starter copy in `app/privacy-policy/page.js` and `app/terms/page.js` with appropriate counsel.
5. Replace illustrative Unsplash photography with licensed project photography or approved custom imagery before launch if a fully bespoke visual identity is required.
6. Replace case-study template fields with verified project information before presenting any case study as a completed client commission.

The contact form uses a `mailto:` handoff. It does not store data or upload files. Add a form endpoint if server-side enquiry storage or file uploads are required.
