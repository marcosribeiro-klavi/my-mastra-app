import { mastra } from '../index.ts';

async function main() {
  const agent = mastra.getAgent?.('firstAgent') as any;
  if (!agent) {
    console.error('Agent "first-agent" not found. Make sure it is registered in src/mastra/index.ts');
    process.exit(1);
  }

  const sheetId = process.argv[2];
  const gid = process.argv[3];

  if (!sheetId) {
    console.error('Usage: npx ts-node src/mastra/bin/run-first-agent.ts <SHEET_ID> [gid]');
    process.exit(1);
  }

  const userPrompt = `Please read the public Google Sheet with sheetId=${sheetId}${gid ? ` gid=${gid}` : ''}.
Return the first 5 rows as JSON and a short 2-line summary. Use the provided tool to fetch the sheet.`;

  // Use the same streaming API used in workflow examples
  const response = await agent.stream([
    {
      role: 'user',
      content: userPrompt,
    },
  ]);

  let output = '';
  for await (const chunk of response.textStream) {
    process.stdout.write(chunk);
    output += chunk;
  }

  console.log('\n\n---\nRunner finished.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
