import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerSearchTool } from "./tools/search.tool.js";
import { registerMultiSearchTool } from "./tools/multi-search.tool.js";



const server = new McpServer({
  name: "mcp-finder",
  version: "1.0.0",
});

// register
registerSearchTool(server);
registerMultiSearchTool(server);




// start
async function main() {

  const transport = new StdioServerTransport();

  await server.connect(transport);
}

main().catch(console.error);