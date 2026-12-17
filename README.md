# BullDeck

<img src="icons/icon-192.png" alt="BullDeck pitbull logo" width="96">

**Tu meta. Tu dinero. Tu control.**

BullDeck is a local-first personal finance app I built for my own daily use and use every day. It answers one question clearly: how much can I spend today without putting my fixed payments at risk?

**Try it:** https://andresribla1-art.github.io/bulldeck-pwa/

No account. No cloud. No bank credentials. Your data stays on your device.

## Why local-first

Most finance apps ask for bank logins, subscriptions and your data on their servers. BullDeck takes the opposite route. Everything lives in your browser storage on your device, works offline as an installed PWA, and can be exported and imported by you at any time. Control over your money should not require giving control over your data.

## What it does

- Shows a clear daily amount based on your real liquidity, not just your bank balance.
- Pay yourself first, as a habit you can activate or pause.
- Tracks streaks and your next 30 days of fixed payments, debts and subscriptions.
- Reconciles with your bank balance when you choose to check it.
- Exports and imports your data, so you are never locked in.
- Interface in Spanish, English and German, following your device language.

## Honest limits

- Data lives in the browser of each device. The installed app and the browser keep separate storage, so moving data means exporting and importing a copy.
- Backups are files you keep. There is no server copy to recover from.
- PDF import only works with text-based statements.
- BullDeck is a personal organisation tool. It is not financial advice and it never moves money.

## My role

Product decisions, financial rules, design criteria and daily testing are mine. Implementation was done with AI assistance, reviewed and corrected against real daily use. The pitbull is the brand essence, inspired by Gordon, my dog in Peru.

Felix Rios · https://www.linkedin.com/in/frios05

## Technical notes

Static PWA served from this repository root over HTTPS: `index.html`, `diagnostico.html`, `sw.js`, `manifest.webmanifest` and `icons/`. Relative paths, so it works under the `/bulldeck-pwa/` subpath. No backend, no analytics and no external resources. Data is stored only on the device in localStorage.

Install on iPhone: open the link in Safari, Share, Add to Home Screen, then open the installed app once online so it is saved for offline use. On Android or Chrome: Install app. Local test: `python3 -m http.server 8080`.

© Felix Rios. No license is granted for reuse of the code or brand assets.
