import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

export const sheetsTool = createTool({
  id: 'read-google-sheet',
  description: 'Read a public Google Sheet (CSV export) and return rows as array of objects',
  inputSchema: z.object({
    sheetId: z.string().describe('Google Sheet ID (the long id in the URL)'),
    gid: z.string().optional().describe('Optional sheet gid (defaults to 0)'),
  }),
  outputSchema: z.array(z.record(z.string(), z.string())),
  execute: async (inputData) => {
    const sheetId = (inputData as any).sheetId;
    const gid = ((inputData as any).gid || '0');

    if (!sheetId) {
      throw new Error('sheetId is required');
    }

    const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/export?format=csv&gid=${encodeURIComponent(gid)}`;

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to fetch sheet: ${res.status} ${res.statusText}`);
    }

    const text = await res.text();
    const lines = text.split(/\r?\n/).filter(Boolean);
    if (lines.length === 0) return [];

    const headers = lines[0].split(',').map((h) => h.trim());

    const rows = lines.slice(1).map((line) => {
      // naive CSV split — fine for simple public sheets without complex quoting
      const cols = line.split(',').map((c) => c.trim());
      const obj: Record<string, string> = {};
      for (let i = 0; i < headers.length; i++) {
        obj[headers[i] || `col${i}`] = cols[i] ?? '';
      }
      return obj;
    });

    return rows;
  },
});

