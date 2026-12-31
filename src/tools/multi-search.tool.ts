import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { searchMultipleMCP } from "../services/registry.service.js";

import { filterMCP } from "../services/filter.service.js";
import { rankMCP } from "../services/ranking.service.js";


export function registerMultiSearchTool(server: McpServer) {
  server.registerTool(
    "search_multiple_mcp",
    {
      description: "Search MCP servers using multiple keywords",
      inputSchema: {
        keywords: z.array(z.string().min(2))
          .min(1)
          .max(5),
      },
    },

   async ({ keywords }) => {
  const result = await searchMultipleMCP(keywords);

  const filtered = filterMCP(result);

  const ranked = rankMCP(filtered, keywords);

  const bestMCP = ranked.slice(0, 5);

  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(bestMCP, null, 2),
      },
    ],
  };
}

  );
}