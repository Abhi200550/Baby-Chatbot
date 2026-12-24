# Baby-Chatbot

## How it works

Chat components call describeMessage and BabyChatbot. Language detection and sentiment run in the browser.

Start with [src/services/chat.ts](src/services/chat.ts).

## Build and verify

Use Node 24. Run these commands from the repository root.

```sh
npm ci --ignore-scripts
npm run build
```

The web output is in `dist/`. Send a message and confirm a reply appears without an external service.

The root amplify.yml builds the web client only. It does not create a backend, a database or a proxy. Keep local .env files out of Git.
