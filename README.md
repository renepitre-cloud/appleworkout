# Workout for iPhone and iPad

114 exercises with animated demos, a weekly and monthly schedule, a custom plan builder, ranks for each muscle area, an injury filter, and gym sheets read from a photo or PDF on the phone. Works offline. By RPautomation.

The Android version is in [Workout](https://github.com/renepitre-cloud/Workout).

## Install

**App file:** [release/Workout.ipa](https://github.com/renepitre-cloud/appleworkout/raw/main/release/Workout.ipa). Apple only installs signed apps, so sign it with your Apple ID, for example with Sideloadly on a Windows PC. With a free Apple ID it stops opening after 7 days until you sign it again.

**Web app, no signing:** open https://renepitre-cloud.github.io/appleworkout/ in Safari, tap Share, then Add to Home Screen. This needs GitHub Pages turned on (Settings, Pages, branch `main`, folder `/docs`).

## Privacy

Plans, weights and injury settings stay on the device. The daily update check reads `version.json` from this repository and sends no workout data. Nobody's gym sheets belong in this repository.

## Release a new version

1. Edit the app in `assets`.
2. Raise `code` and `version` in `version.json` and write the notes.
3. Run `./make_web.sh`, then commit and push. GitHub builds the new `Workout.ipa` in a few minutes.

The drawings, tips and injury filter are general guidance, not medical advice.

Sheet reading uses PDF.js and Tesseract.js-core, both under the Apache License 2.0 (see `assets/lib`).

© 2026 RPautomation
