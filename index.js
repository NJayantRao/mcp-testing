import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import * as z from "zod/v4";

const server = new McpServer({ name: "greeting-server", version: "1.0.0" });

server.registerTool(
  "add",
  {
    description: "Add two numbers",
    inputSchema: z.object({ a: z.number(), b: z.number() }),
  },
  async ({ a, b }) => ({
    content: [{ type: "text", text: `The sum of ${a} and ${b} is ${a + b}` }],
  }),
);

const runStdioTransport = async () => {
  const transport = new StdioServerTransport();
  await server.connect(transport);
};

runStdioTransport().catch((err) => {
  console.error("Error running stdio transport:", err);
  process.exit(1);
});
