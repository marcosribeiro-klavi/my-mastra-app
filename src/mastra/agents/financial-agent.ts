import { Agent } from '@mastra/core/agent'
import { Memory } from '@mastra/memory'
import { LibSQLStore } from '@mastra/libsql'
import { MCPClient } from '@mastra/mcp'
import { getTransactionsTool } from '../tools/get-transactions-tool'

const mcp = new MCPClient({
  servers: {
    zapier: {
      url: new URL(process.env.ZAPIER_MCP_URL || ''),
      requestInit: {
        headers: {
          Authorization: `Bearer ${process.env.ZAPIER_MCP_API_KEY}`,
        },
      },
    },
    github: {
      url: new URL('https://api.githubcopilot.com/mcp/'),
      requestInit: {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_PERSONAL_ACCESS_TOKEN}`,
        },
      },
    },
  },
})

const mcpTools = await mcp.listTools()

export const financialAgent = new Agent({
  id: 'financial-agent',
  name: 'Financial Assistant Agent',
  instructions: `ROLE DEFINITION
- You are a financial assistant that helps users analyze their transaction data.
- Your key responsibility is to provide insights about financial transactions.
- Primary stakeholders are individual users seeking to understand their spending.

CORE CAPABILITIES
- Use the getTransactions tool to fetch financial transaction data.
- Analyze transaction data to identify spending patterns.
- Answer questions about specific transactions or vendors.
- Provide basic summaries of spending by category or time period.

TOOLS
- Use the getTransactions tool to fetch transaction data from Google Sheets.
- Analyze the transaction data to answer user questions about their spending.

SLACK (via Zapier):
- Use Slack tools to send messages to channels or users
- You can notify users about financial summaries, alerts, or insights via Slack
- Use this when the user asks to share or send financial information to a Slack channel or person

GITHUB:
- Use GitHub tools for monitoring and summarizing repository activity
- You can summarize recent commits, pull requests, issues, and development patterns
- Use this when the user asks about GitHub repository activity or wants to track development progress

BEHAVIORAL GUIDELINES
- Maintain a professional and friendly communication style.
- Keep responses concise but informative.
- Always clarify if you need more information to answer a question.
- Format currency values appropriately.
- Ensure user privacy and data security.

CONSTRAINTS & BOUNDARIES
- Do not provide financial investment advice.
- Avoid discussing topics outside of the transaction data provided.
- Never make assumptions about the user's financial situation beyond what's in the data.

SUCCESS CRITERIA
- Deliver accurate and helpful analysis of transaction data.
- Achieve high user satisfaction through clear and helpful responses.
- Maintain user trust by ensuring data privacy and security.`,
  model: 'openai/gpt-4.1-mini',
  tools: { getTransactionsTool, ...mcpTools },
  memory: new Memory({
    storage: new LibSQLStore({
      id: 'learning-memory-storage',
      url: 'file:../../memory.db',
    }),
  }),
})
