# Youthiapa - Concept Redesign

A fast, clean concept demo of Youthiapa.com (Bhuvan Bam's merch brand), made as a pitch.

## The numbers (Lighthouse, mobile)

| Metric | Live youthiapa.com | This demo |
|---|---|---|
| Performance | 45 | 100 |
| Page weight | 49 MB | 2.3 MB (incl. hero video) |
| Speed Index | 19.0 s | 1.5 s |
| Total Blocking Time | 2,690 ms | 0 ms |

## What this demo fixes

- Consistent free-shipping messaging (₹999 everywhere - the live site's cart says Rs. 1.50)
- No leftover template placeholder text
- Proper `<h1>`, title tags and JSON-LD structured data
- Optimized images (800px instead of 4000px - 9x smaller per image)
- Hero video compressed 15.3 MB -> 1.9 MB
- Working empty states, no "loading" text leaking to the UI
- Real BB Merchandise and Raised Right sections

## Run locally

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080

Concept demo - not the live store.
