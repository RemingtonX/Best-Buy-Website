# Open-box deals (Bowling Green, KY)

A phone-friendly page listing Best Buy open-box deals, newest first, flagged when
a store within 20 miles of ZIP 42104 carries the item, plus instant phone alerts.

How it works: a GitHub Action runs every 15 minutes, asks Best Buy's official
Open Box API for offers, checks nearby stores for new items, saves `deals.json`,
and sends a notification through the free **ntfy** app for each new nearby deal.
GitHub Pages serves `index.html`, which you add to your iPhone home screen.

## One-time setup (about 15 minutes)

1. **Best Buy API key** – sign up at https://developer.bestbuy.com (needs a
   work or company email; Gmail/Yahoo/Outlook addresses are refused). Copy the key.
2. **GitHub repo** – public repo `Best-Buy-Website` (this one) (Pages is free for public repos).
3. **Secrets** – repo Settings › Secrets and variables › Actions:
   - `BBY_API_KEY` = your Best Buy key
   - `NTFY_TOPIC` = a long random name only you know, e.g. `bg-openbox-7f3k29qx`
4. **Pages** – Settings › Pages › Deploy from branch › `main` / root.
5. **First run** – Actions tab › "Update open-box deals" › Run workflow.
6. **iPhone page** – open the Pages URL in Safari › Share › Add to Home Screen.
7. **iPhone alerts** – install "ntfy" from the App Store › + › subscribe to the
   same topic name › allow notifications.

## Tuning (`config.json`)
- `zip`, `radiusMiles` – which stores count as "near you".
- `notifyNearOnly` – only alert for items carried near you.
- `minPercentOff` – smallest discount worth an alert.
- `categories` – Best Buy category ids to watch.

Notes: Best Buy's API says which nearby stores carry an item, not which store holds
the specific open-box unit, so "near you" is a strong hint; confirm on the product page.
