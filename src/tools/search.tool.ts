import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { searchMCP } from "../services/registry.service.js";



export function registerSearchTool(server: McpServer) {
  server.registerTool(
    "search_mcp",
    {
      description: "Search MCP servers by keyword",
      inputSchema: {
        keyword: z.string().min(2),
      },
    },
    async ({ keyword }) => {
      const result = await searchMCP(keyword);


      

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    }
  );
}