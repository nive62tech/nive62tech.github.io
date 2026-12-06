# Wedding Invitation Site
Pastel (peach / cream / mint), bilingual (EN + Malayalam). Plain HTML/CSS/JS, no build step.

## Pages (nav order: Home, Celebrations, Our Story, Gallery)
- index.html: hero (photos, names, date, venue, Muhurtham), Celebrations (wedding first, then pre-wedding, receptions, each with a location link), countdown at the bottom
- story.html: vine timeline (add or remove `<article class="moment">` blocks freely)
- gallery.html: first meeting, photoshoot, engagement, then event sections filled after each event

## Photos (assets/photos/)
bride.jpg, groom.jpg, bride_kid1-2.jpg, groom_kid1-2.jpg (hanging frames), story1-6.jpg, meeting1-4.jpg, shoot1-6.jpg, engagement1-3.jpg
Missing photos show a pastel placeholder.

## Edit checklist
1. Names, date, Muhurtham time in index.html (hero + wedding card); set `data-date` on #countdown
2. Venue names + replace VENUE+NAME+CITY in each Maps link
3. Story moments in story.html
4. Music: assets/music.mp3
5. Hero side designs: replace the two `.side` SVGs in index.html

## Deploy (GitHub Pages)
Repo Settings > Pages > Deploy from branch > main > / (root)
- Hindi (हिन्दी) is available as a third language: EN / മലയാളം / हिन्दी toggle in the header
