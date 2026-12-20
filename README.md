# Show me, tell me – practice quiz

A phone-friendly practice quiz for the 14 "tell me" car safety questions in the UK driving test.

- 4 answers per question, shuffled. The right answers are only shown at the end.
- The questions and answers are mixed into a new order every time you finish.
- Results show your score, right/wrong/skipped counts, flagged questions, time taken and a score for each topic.
- "Retry the ones you got wrong" runs just the questions you missed.
- Settings: dyslexia-friendly mode, easy-read font, text size, background colour and read aloud. Settings are saved on the device.
- Works offline once it has been opened, and can be added to the home screen like an app.

## Files

| File | What it does |
|---|---|
| `index.html` | The page |
| `style.css` | How it looks |
| `app.js` | How the quiz works |
| `questions.js` | The 14 questions. The first answer in each list is the right one |
| `manifest.json`, `sw.js` | Let it install on a phone and work offline |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons |

## Putting it on GitHub Pages

1. On GitHub, create a new **public** repository (for example `Tell-me-quiz`).
2. Click **Add file → Upload files**, drag in **all the files from this folder** (not the folder itself), then click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**, then click **Save**.
4. After a minute or two the quiz is live at `https://<your-username>.github.io/<repo-name>/`.
5. On a phone, open that link, then use **Add to Home Screen** (Safari: Share button; Chrome: ⋮ menu → Install app).

To update it later, upload the changed files to the same repository. The new version shows the next time the app is opened with internet.

## Credits

Questions and right answers are based on GOV.UK guidance, "Car show me, tell me vehicle safety questions". Contains public sector information licensed under the Open Government Licence v3.0. The rear fog light answer uses the Highway Code rule on visibility (under 100 metres).
