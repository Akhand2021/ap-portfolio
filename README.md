# Portfolio

Source for [apsinghdev.in](https://www.apsinghdev.in), built with Next.js (App Router) and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Use `npm run build` and `npm run lint` before deploying.

## Contact form and visitor tracking

Both need a free account and a setting. `.env.example` lists the settings and where to find each value. Add them on Vercel, then redeploy.

- Form messages are emailed through Resend (`app/lib/sendEnquiry.js`). If a message cannot be sent, the visitor is offered WhatsApp with the same text.
- Umami counts visits and actions (`app/components/Analytics.js`): `WhatsApp`, `Email`, `Form sent` and `Form failed`. To count another link, give it a `data-umami-event` attribute. Never put a visitor's details in an event.

## Who it is for

Business owners who may hire a developer. Keep code and technical terms out of every page except the blog.

## Where things are

- `app/data.js`: projects, process steps and contact details
- `app/content/services.js`: the service pages at `/services/...`
- `content/blog/`: blog articles in Markdown
- `app/components/Hero.js`: the opening of the home page, with the cut-out portrait
- `app/components/ShopStory.js`: the sample sale that plays while scrolling
- `app/components/PaymentProblems.js`: the payment problems comparison
- `app/components/About.js` and `Process.js`: the photo tiles and the four project steps. What a client gets at each step is `result` in `app/data.js`
- `app/components/ContactForm.js`: the contact form. Its topic buttons are `enquiryTopics` in `app/data.js`
- `app/components/ProjectStack.js` and `ServiceTiles.js`: the project cards and service tiles
- `app/components/Motion.js`: scroll animation for every page (GSAP). Add `data-split`, `data-rise` and similar to an element to use it
- `app/globals.css`: colours, and the page-load animation
- `app/components/ServiceGraphic.js`: the animated drawing for each service. A new service needs one here
- `app/site.js`: public URL, page title and description used for SEO
- `app/globals.css`: the colour palette and fonts
- `app/icon.svg`: the logo. `favicon.ico` and `apple-icon.png` are exported from it

## Adding a blog article

Create `content/blog/your-article-url.md`. It appears on the blog and the sitemap after the next build.

```
---
title: The heading shown on the page
metaTitle: Shorter title for Google, up to about 60 characters
description: One or two sentences for search results.
date: 2026-12-31
service: razorpay-integration
---
Write the article here in Markdown.
```

`service` is optional and links the article to a service page. Add `updated: 2027-01-15` after a major edit.
