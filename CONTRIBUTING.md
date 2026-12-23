# Contributing

Thanks for your interest in Alpha Trading Lab.

1. Fork the repo and create a branch: `git checkout -b feature/my-idea`
2. Keep it vanilla — no build step, no runtime dependencies.
3. New strategies go in `js/backtest.js` (`strategySignals`) with parameters wired in `index.html` + `js/app.js`.
4. Verify: `node --check js/*.js` and run each preset once in the browser.
5. Open a pull request describing the change and how you tested it.

Please do not add financial-advice claims, guaranteed-return language, or broker affiliate links.
