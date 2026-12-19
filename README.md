# BullDeck

<img src="icons/icon-192.png" alt="BullDeck pitbull logo" width="96">

**Tu meta. Tu dinero. Tu control.**

BullDeck is an app for my personal money. I made it for myself and I use it every day. It answers one question for me: how much can I spend today without problems with my fixed payments?

**Try it:** https://andresribla1-art.github.io/bulldeck-pwa/

It has no account and no cloud. It does not ask for bank passwords. My data stays on my phone.

![BullDeck today screen with sample data](docs/bulldeck-today.png)

This is the today screen with sample data. My real data never leaves my phone.

## Why I made it like this

Most apps for money ask you to connect your bank and save your data on their servers. I did not want that for my own money. In BullDeck everything is saved in the browser of your device. It works without internet when you install it. And you can export your data and import it again when you want.

## What it does

- It shows how much you can spend today. It is not only your bank balance, because some of that money is already for fixed payments.
- You can save first, before you spend. You can turn this on or pause it.
- It shows your next 30 days: fixed payments, debts and subscriptions.
- It counts the days you use it in a row.
- You can compare the number in the app with your real bank balance when you want to check.
- You can export and import your data. Your data is yours.
- It works in Spanish, English and German, with the language of your device.

## What you need to know

- The data is in the browser of each device. The installed app and the browser do not share the same data. To move your data, you export it in one place and import it in the other.
- Your backup is a file that you keep. There is no copy on a server.
- The PDF import only works with statements that have text.
- BullDeck helps you order your money. It is not financial advice and it never moves your money.

## My part

The product decisions, the money rules, the design and the daily tests are mine. I built it with help from AI and I corrected it with my real use, day by day. The pitbull is the logo of BullDeck. It comes from Gordon, my dog in Peru.

Felix Rios · https://www.linkedin.com/in/frios05

## Technical notes

Static PWA served from this repository root over HTTPS: `index.html`, `diagnostico.html`, `sw.js`, `manifest.webmanifest` and `icons/`. Relative paths, so it works under the `/bulldeck-pwa/` subpath. No backend, no analytics and no external resources. Data is stored only on the device in localStorage.

Install on iPhone: open the link in Safari, Share, Add to Home Screen, then open the installed app once online so it is saved for offline use. On Android or Chrome: Install app. Local test: `python3 -m http.server 8080`.

© Felix Rios. No license is granted for reuse of the code or brand assets.
