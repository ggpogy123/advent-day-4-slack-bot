# Matcha

A cafe themed Slack welcomer bot made with TypeScript and Slack Bolt for Hack Club Advent Day 4.

[Try it in #ggpogy123s-channel](<https://hackclub.enterprise.slack.com/archives/C0CTTRN9MGD>)

## What it does
- **Custom welcome card:** Greets anyone who joins `#ggpogy123s-channel` with a mention (`<@user>`) and a welcome message.
- **Auto-reactions:** Automatically reacts to every welcome message with `:tea:` and `:sparkles:`.
- **Interactive buttons:** Includes **Order a drink** (serves a random cafe drink like Iced Matcha Latte, Masala Chai, or Boba Milk Tea) and **Fortune Cookie** (cracks open a random dev fortune).
- **Secret cafe codewords:** Responds in the channel when someone types `menu`, `vibe`, `matcha`, `chai`, or `coffee`.

## What I used
- **TypeScript & Node.js**
- **@slack/bolt** and **dotenv**
- **Hack Club Nest** for hosting `systemd`
- **Hackatime**

## Running it locally
1. Clone the repo and run `npm install`.
2. Create a `.env` file with `SLACK_BOT_TOKEN`, `SLACK_SIGNING_SECRET`, and `CHANNEL_ID`.
3. Run `npm run dev` (or `npm run build` followed by `npm start`).

## Screenshots

![](images/welcome-buttons.jpg)

![](images/codewords.jpg)
