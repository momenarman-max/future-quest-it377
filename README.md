# Future Quest IT377

[Play Future Quest](https://future-quest-it377.vercel.app/) · [Projector QR code](docs/classroom-qr.png) · [دليل العرض بالعربية](docs/classroom-ar.md)

A browser adventure for Modern Trends in Computer Engineering. Explore eight sky islands, make decisions about a future university and collect the crystals that power its beacon.

![Future Quest title screen](docs/title-screen.webp)

## Play

- **Start Quest** takes the class through eight experiments and 24 selected questions.
- **World Map** opens any topic, all 72 questions in Full practice, or the final simulation once all eight crystals have been collected.
- **Case Quest** on the map selects the 25 new questions. Run two Delphi rounds, build a 2×2 from independent uncertainties and route mock municipal requests. You can also switch labs directly on islands 4, 6 and 7.
- **Team Duel** gives two teams four turns each on one screen. The gold panel indicates whose turn it is. Discuss the explanation before passing the turn.
- **Field Guide** has 90 searchable examples, lesson summaries, sources and a perceptron slide. Select **Lectures 1–5** for 52 questions from the five readings on the first six islands.

Select **العربية** to switch directly to Arabic. The globe opens English, Arabic and Ukrainian. Answer choices follow the selected language without reshuffling. Use the keyboard, touch or mouse. Keys 1–4 select options. Escape returns to navigation. Cards can be tapped and placed without dragging.

## How the game teaches

| Island | Experiment | What to discuss |
| --- | --- | --- |
| 1. Future thinking | Test tutoring plans with and without connectivity | Which choice holds up across futures? |
| 2. Signals | Compare sales records across shops and years | What evidence establishes a trend? |
| 3. Drivers | Connect a smart shoe's sensor and feedback | How do wearables guide decisions? |
| 4. Forecasting | Change demand after a closure or find a Delphi panel’s median | Which assumption in the old forecast failed? |
| 5. Scenarios | Work backwards from 2040 | What do we need to start today? |
| 6. Planning | Select independent axes and test four campus worlds | Which preparations are useful in all four worlds? |
| 7. Agents | Adjust inputs and bias or route city reports | When does the perceptron fire? |
| 8. Transformers | Adjust two attention weights | How does the weighted sum change? |

The final task gives a team five credits to support offline learning, verify claims and minimise data collection. The costs and measurements in the experiments are fictional teaching examples.

## Scoring and data

Each correct first answer earns 10 XP. Reattempting missed items updates the review count while keeping the first score. Finishing an island with at least one correct first answer earns a crystal. A perfect run earns three stars, at least 65% earns two and a lower positive score earns one. Best stars survive a restart. The results view can be printed or saved as PDF using the browser.

Progress, language and sound are stored in the current browser and site. Solo routes, individual islands and duels have independent saves. The game has no accounts, remote scoreboard, analytics or external AI calls. It is for formative practice. Answer keys are available in the client code.

## Run locally

Use Node.js 22 or newer. The game has no runtime dependencies.

```sh
node serve.js
node --test tests/*.test.js
```

Open [the local game](http://127.0.0.1:3770). For deployment, serve the `public` directory over HTTP. Vercel uses the included configuration and the connected GitHub project's `main` branch.

## Content and assets

The [original course game](https://future-quest-it377.omar-arman.chatgpt.site/) supplied the question bank, course examples, slide and lecture references. See the [Arabic coverage report](docs/coverage-ar.md) for source pages, adjustments and scope. Each answer now includes a reading reference or an extra practice label. Seven extension questions go beyond the available course documents. The [Financial Times transformer explainer](https://ig.ft.com/generative-ai/) is also linked from the final island.

The new landscapes and island sprites were created with ImageGen. The wordmark and in-game controls use SVG. Rubik and Jersey 10 are bundled with their Open Font Licenses under `public/fonts`.

See the [Arabic classroom walkthrough](docs/classroom-ar.md) for a quick group demonstration.
