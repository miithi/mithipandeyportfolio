# Mithi Pandey — Portfolio (cats, chai & code)

## Original problem statement
I want to make a website for myself that looks similar to this https://divyamr.com. My name is Mithi, I will attach my resume. My linkedin, GitHub, email can be on the website, I love cats and I will attach my cat's photo to show how my cat looks. I want cats, and coffee on my website. I want my website to change according to the temperature in my location, like right now my location is San Jose California, and it should update the cat's outfit according to that, if it's sunny, my cat wears sunglasses, if its's raining in my area my cat has an umbrella, and if it's cold my cat is wearing a sweater. I also want to have coffee chai based on the weather so if it's raining it's chai, if it's hot it's iced coffee and if it's cold it's hot coffee. I want my website to have a switch to turn on festive mode and everything turns into christmas and my cat wears a Santa hat and a christmas sweater, along with the coffee changes to hot cocoa mugs. Other than that, I like divyam's websites color schemes, just that instead of the bright royal blue, I want a soft pink, also make the cat, mugs cartoony and cute, I love cute things.

Follow-ups: "On the side" page with book recommendations, current TBR, swipeable photo stack + Instagram handle. Cat is grey (not brown) and slimmer. Show that the weather is Mithi's local weather with time zone.

## Choices
Weather always San Jose (Open-Meteo, no key); AI-generated cartoon Caramel per outfit; links from resume; manual weather preview toggle.

## Architecture
- Backend FastAPI: `GET /api/weather` proxies Open-Meteo for San Jose (10-min cache).
- Frontend React: `/` (hero w/ weather-reactive Caramel + drink, marquee, projects, experience, about+skills, footer) and `/on-the-side`. Lenis smooth scroll, framer-motion reveals, festive theme via CSS vars on `html[data-festive]`, snow + lights. Content in `src/data/content.js`. Assets in `public/assets`, self-hosted fonts in `public/fonts`.

## Implemented (2026-12-10)
- Weather mood: rain→umbrella+chai, warm/sunny→sunglasses+iced coffee, cold→sweater+hot coffee; festive→Santa hat+sweater+cocoa
- Live San Jose readout with Pacific local time; Live/Sun/Rain/Cold preview
- Festive switch (dark pine theme, snow, twinkle lights)
- Pet-the-cat hearts, 3D tilt, scroll parallax, masked hero reveal, editorial marquee, cat-mug SVG logo/favicon
- On the side: book recs grid, TBR shelf, swipeable photo stack, Instagram button

## Implemented (2026-12-10, update 2)
- Fog mood (Open-Meteo codes 45/48): Caramel in striped scarf + matcha latte, drifting fog wisps, "Fog" preview button
- Pet Caramel plays a synthesized meow + purr (Web Audio, no files)
- On the side filled: recs (Before the Coffee Gets Cold, My Year of Rest and Relaxation), TBR (Blue Sisters, Cleopatra and Frankenstein, Picking Daisies on Sundays) with real covers from Open Library saved in public/assets/books; 5 of Mithi's photos in swipe stack; Instagram @miithiiip

## Placeholders
None remaining.

## Backlog
- P1: Fill real books/TBR/photos/Instagram
- P1: Resume download link (resume contains phone number — confirm first)
- P2: Project screenshots/links, hear-my-name audio, more weather states (fog/wind)

- Dec 10, 2026: Added 4 more personal photos (Golden Gate, cafe, park, city-at-night) to the On the side photo stack (9 total), served from public asset URLs.

- Dec 11, 2026: Split site into pages: / (hero, marquee, Projects/Experience link tiles, Education "Where I built my foundation", About), /work (projects), /experience (research + industry roles), /on-the-side. Nav: Home, Projects, Experience, About, On the side. Also: Stanford HAI FDE role, Tap me badge + 3 meow variants, weather card relabel, site title "miiithiii", email pandeymithi08@gmail.com.
- Dec 11, 2026: /work now lists 10 projects. /experience is a single newest-first horizontal timeline of 4 role blocks (no research/industry split) with 8 draggable stickers (drinks + strawberry pastries, assets in public/assets/stickers).
- Dec 12, 2026: Experience page is stacked long cards (stickers removed); no dashes in site copy. Added "Laser Librarian" canvas game at the bottom of /on-the-side (src/lib/laserGame.js + components/side/CatGame.jsx), endless levels, session-only score.
