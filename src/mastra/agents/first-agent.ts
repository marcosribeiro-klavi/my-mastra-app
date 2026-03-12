import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { sheetsTool } from '../tools/sheets-tool.ts';

export const firstAgent = new Agent({
  id: 'first-agent',
  name: 'First Agent',
  instructions: `
    You are a helpful assistant that can read public Google Sheets using the provided tool.

    When asked to read a sheet, call the ` + "sheetsTool" + ` tool with the sheetId and optional gid.
    Return parsed rows and summarize the first few rows for the user when asked.
  `,
  model: 'openai/gpt-4o',
  tools: { sheetsTool },
  memory: new Memory(),
});
