# Platinum Mobile Detailing

Single-page website for Platinum Mobile Detailing, a mobile car detailer in Cedar Key, FL.
Static HTML, CSS and vanilla JS. No build step, no frameworks, no external JS.

Live (GitHub Pages): https://welcometothenextlevel.github.io/platinum-mobile-detailing/

## Files

```
index.html            the whole site (sections, SEO tags, JSON-LD)
css/style.css         all styles, mobile first (breakpoints 600 / 768 / 900 / 1024 / 1280)
js/main.js            menu, lightbox, scroll reveal, quote form -> SMS
img/                  his photos as WebP (640w + 1080w), og-image.jpg (1200x630)
favicon.svg, favicon-32.png, apple-touch-icon.png
sitemap.xml, robots.txt, .nojekyll
```

All paths are relative (`./css/...`, `./img/...`), so the site works under
`/platinum-mobile-detailing/` and later on a custom domain without changes.

## Deploy

1. Create the repo `platinum-mobile-detailing` under `welcometothenextlevel` and push this folder to `main`.
2. Settings > Pages > Deploy from branch > `main` / root.

## Where the facts come from

From his Facebook page (screenshot in the client folder, 10 Dec 2026):

- Name: Platinum Mobile Detailing
- Phone (call and text): (352) 949-8338. Facebook shows it as "+352 94 98 33 8" in the Details box; the post gives (352) 949-8338.
- Facebook: https://www.facebook.com/profile.php?id=61597041790632
- City: Cedar Key, FL. Facebook lists a street address, which is deliberately **not** on the site.
- Service wording ("deep interior cleaning", "complete inside-and-out detail", "No shortcuts, no rushed jobs") is from his welcome post.
- Email on Facebook (not used on the site, the brief did not list it): platinummobiledetailing214@gmail.com

All 19 photos are his. They all show one black Ram pickup. EXIF data was stripped; the originals had none anyway.

20 more photos were added on 2026-12-10 (sent by him through the agency): a Subaru Forester, a Ford F-150 Platinum, a Chevrolet Tahoe High Country and a Chevrolet Corvette, shown under "More vehicles we've detailed" (`.cars` in `#work`). They are after-only shots. Before publishing, these were removed: the Forester's rear plate and a bumper sticker, a house sign and two house numbers (Tahoe and F-150 driveways), a disabled-parking placard (blurred in two Tahoe windshield shots, cropped out of the Tahoe cabin shot), and a partial house number reflected in the F-150 door glass. The captions don't say where each car was detailed, because the photos don't show it. "Inside and out" and "Exterior" describe what the photos show, not which package the customer bought.

## Placeholders still to fill

| What | Where | Note |
|---|---|---|
| Service list | `index.html` `#services` cards, the `<select id="f-service">` options, the JSON-LD `OfferCatalog` | The three services (Interior, Exterior, Full Detail) come from his Facebook post, not from a price list. Rename, add or remove to match his real list. Keep all three places the same. |
| What each service includes | the `<ul class="includes">` lists | Written from what his photos show (wheels, wheel wells, floors, dash, door panels, seats, foam wash). Confirm with him. |
| Nearby towns | hero, service area, FAQ, JSON-LD `areaServed` | The site says "Cedar Key, FL and nearby areas". Add real town names once he confirms them (good for SEO too). |

## Prices

From the client (Dec 2026): Interior $100, Exterior $100, Full Detail (in and out) $225. These are base prices; the final price depends on how soiled the vehicle is, and the site says so under the cards. The JSON-LD Offers carry them as `minPrice`.

## Things to know

- **Quote form** opens the visitor's text app with the answers prefilled (`sms:+13529498338`, `&body=` on Apple devices, `?body=` elsewhere). Nothing goes to a server. On a desktop without a text app nothing opens, so the success note shows the message with a **Copy message** button.
- **robots.txt and sitemap.xml** only take effect at a domain root. On `welcometothenextlevel.github.io/platinum-mobile-detailing/` crawlers read the account's root robots.txt instead. Once on a custom domain, update the URLs in `index.html` (canonical, `og:url`, `og:image`, JSON-LD), `sitemap.xml` and `robots.txt`, then submit the sitemap in Google Search Console.
- **Google Business Profile** matters more than the site for "near me" searches. Set it up as a service-area business (address hidden) and link the site from it.
- **No reviews section** on purpose. Facebook shows "Not yet rated (0 reviews)". Add real reviews once he has them.
- **Logo**: his logo (car swoosh + "PLATINUM DETAIL" + "LUXURY VEHICLE CARE") was rebuilt as vector from his 644px business-card photo: the swoosh is traced, the lettering is set in Jost (OFL, a free Futura-style font) to the card's measured size and spacing. Files: `img/logo.svg`, `img/logo-name.svg`, `img/logo-512.png`; the header and footer use inline copies. If he has the original logo file, swap it in. Note the logo says "Platinum Detail" while the business name is "Platinum Mobile Detailing".
