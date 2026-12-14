# dtr-sample-docs-shots

> **FIXTURE for Docs That Run.** A tiny tool that screenshots every docs page, made to test one common gap in real READMEs: the steps work on a laptop that already has a browser's system libraries, and fail on a clean Linux machine.

Takes a PNG of every page in `pages/` and saves it in `shots/`.

## Setup

```bash
git clone https://github.com/richlira/dtr-sample-docs-shots ~/docs-shots && cd ~/docs-shots
npm install
npx playwright install chromium
```

## Take the screenshots

```bash
npm run shots
ls shots/intro.png shots/setup.png
```

MIT license.
