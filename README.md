# Time Map

An interactive, illustrated timeline of world history with 250 stories. Compare the lives of people in different regions, follow the rise and fall of governments, and save stories for later.

[Explore the timeline](https://vibertthio.com/time-map/) · [Japan from Heian to Edo](https://vibertthio.com/time-map/#japan)

## Exploring

- Choose **Jump to era → Japan timeline** or open [the Japan guide](https://vibertthio.com/time-map/#japan) to follow the three shogunates and the changes between them. Search `幕府` to see all three governments, or use names such as `足利幕府`, `Kamakura` or `Tokugawa`.
- Scroll down through time and drag to pan. Select any period, caption or illustration for its story. Use **Meanwhile, elsewhere** to follow overlapping histories.
- Select a regional heading or era name to browse that part of the chart. Select a date on the left to compare regions during that year and see events within 50 years.
- Press **/** to search. Try *Indus*, *Rome*, *trade* or *2500 BCE*. Use the arrow keys and Enter to choose a result.
- Press **+** or **−** to zoom and **0** to reset. The four-corner button fits the poster on screen. Select any location in the overview to zoom in. Escape closes a story or returns to the earlier view.

## Scope and references

The twelve headings group selected histories from 3300 BCE through 2000 CE. Short labels and the positions of illustrations are adjusted for readability. Open the story for the dates. The chart uses one horizontal row per century and passes directly from BCE to CE. Many dates, especially for archaeological cultures, are estimates. The era headings are regional conventions. They do not describe developments everywhere at once.

The dotted lines guide the eye between regions and periods. They are schematic, with no claim about population size, genetic descent or exact migration routes. Band width provides room for type. The background is decorative and its borders reflect a later map.

Each story has a further-reading link, sometimes to a broader chapter. Starting points include [OpenStax World History to 1500](https://openstax.org/books/world-history-volume-1/pages/b-world-history-volume-1-to-1500-maps-and-timelines), [World History from 1400](https://openstax.org/books/world-history-volume-2/pages/b-world-history-volume-2-from-1400-maps-and-timelines), [the Met’s chronology of Egypt](https://artistproject.metmuseum.org/toah/ht/02/afe.html), [its chronology of Mesopotamia](https://artistproject.metmuseum.org/toah/ht/02/wam.html), [English Heritage on Stonehenge](https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/), and UNESCO site records including [Caral-Supe](https://whc.unesco.org/en/list/1269/) and [Mohenjo-daro](https://whc.unesco.org/en/list/138/).

For Japan, the bands follow political transitions. The [Columbia University timeline](https://afe.easia.columbia.edu/timelines/japan_timeline.htm) places Kamakura in 1185–1333 and Muromachi in 1336–1573. [Yoritomo’s appointment in 1192](https://www.nippon.com/en/articles/-/13697) and [Takauji’s appointment in 1338](https://www.worldhistory.org/Muromachi_Period/) are separate milestones. The [Edo section](https://www.japan-guide.com/e/e2128.html) covers the handover in 1867 and the abolition of the shogunate in 1868.

## Development

Use Node.js 24 and npm. Run `npm ci` and then `npm run dev`. Vite prints the local URL.

- Run `npx playwright install chromium` once, then `npm test` to build and check the app in Chromium.
- Run `npm run offline` for a self-contained copy in `dist/world-history.html`. Verify it with `node scripts/test.mjs dist/world-history.html`. Further-reading links need an internet connection. Saved stories stay in the browser on the device where they were saved.
- Pushes to `main` build and deploy the site with GitHub Pages.

The timeline data and references live in [chronology.js](app/chronology.js) and [japan.js](app/japan.js). [Poster.jsx](app/Poster.jsx) draws the chart and [Panels.jsx](app/Panels.jsx) provides the stories and search.

## Artwork and type

The background is a decorative [1855 map published by Harper’s](https://commons.wikimedia.org/wiki/File:World_Map_1855.jpg). The illustrations are AI-generated interpretations of historical subjects. Consult the referenced records for evidence about specific objects and sites. Source Sans 3 is included under the [SIL Open Font License](app/art/OFL.txt).
