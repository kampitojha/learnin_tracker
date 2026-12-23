# Learning Tracker

An app for remembering to revise what you study. Add a topic, rate how confident you are, and it tells you when to go over it again.

![Topic list, and a topic that is overdue for revision](docs/screenshot.png)

*Shown with sample topics.*

The less confident you are, the sooner a topic comes back:

| Confidence | Revise after |
| --- | --- |
| 1 | 3 days |
| 2 | 5 days |
| 3 | 7 days |
| 4 | 10 days |
| 5 | 15 days |

You can filter topics by category, confidence or "needs revision", and sort them by name, confidence or date. Everything is stored on your device, so it works offline and needs no account.

## Run it

You need Node.js 20.19.4 or newer.

```sh
git clone https://github.com/kampitojha/learnin_tracker.git
cd learnin_tracker
npm install
npx expo start
```

Press `w` to open it in the browser, or scan the QR code with Expo Go on your phone. If the first start fails with a "Failed to get the SHA-1" error, stop it and run it again.

## Not done yet

- The Edit button on a topic leads to a screen that doesn't exist yet.
- Deleting asks for confirmation with a native alert, so it works on a phone but not in the browser.
- There are no reminder notifications.
- `server/` and `drizzle/` hold a tRPC and MySQL backend from the starter template. The app doesn't store topics there.

## Built with

Expo (React Native), TypeScript, Expo Router, NativeWind and AsyncStorage. There is a longer walkthrough of the code, in Hinglish, in [PROJECT_ARCHITECTURE.md](PROJECT_ARCHITECTURE.md).
