# Yalda Glass

Keep the application static, dependency-free and usable under a subdirectory. `index.html` contains the RTL home view, icon symbols, scene selection and one native modal. `css/main.css` owns glass materials, responsive layout, reduced motion and reading styles. Keep the portrait image query synchronized with its CSS breakpoint. Use the local WebP files outside Netlify.

`js/app.js` controls focus, category navigation, transient settings, cancellable reveals and sharing. Keep output as text, not HTML. `js/fortunes.js` holds the two short-message collections. `js/hafez-engine.js` selects unseen records from the lazily loaded `js/hafez-database.js`. Do not edit literary content or discard attribution. The original `data/Faals.json` and maintenance scripts remain in the repository; regenerate with `python3 tools/build-hafez-db.py` only after authorized source changes. `node tools/validate-hafez.js` is the supplied database checker.

Retain the Persian font licenses and notices. Refresh the downloadable ZIP from the static files when the site changes; do not include Netlify internals or the archive itself.
