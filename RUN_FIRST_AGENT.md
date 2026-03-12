# Run the First Agent (Google Sheets example)

This runner demonstrates how to call the `first-agent` which uses the `sheetsTool` to read a public Google Sheet (CSV export) and return rows.

Prerequisites
- Node.js and npm
- Project dependencies installed (`npm install`)
- For running the TypeScript runner directly you'll need `ts-node` (see commands below)

Commands

1) Install dev tools (if you don't already have them):

```bash
npm install -D ts-node typescript @types/node
```

2) Run the runner (replace `<SHEET_ID>` with the Google Sheet ID):

```bash
npx ts-node src/mastra/bin/run-first-agent.ts <SHEET_ID> [gid]
```

Notes
- The sheet must be publicly accessible (anyone with the link can view) for the CSV export URL to work.
- The runner streams the agent's response to stdout; you should see the agent's text as it arrives.
- If you prefer, build the project (`npm run build`) and run the compiled output instead.
