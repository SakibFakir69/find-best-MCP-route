const REGISTRY_URL = "https://registry.modelcontextprotocol.io/v0.1/servers";




export async function searchMCP(keyword: string) {
  const url = new URL(REGISTRY_URL);

  url.searchParams.set("search", keyword);
  url.searchParams.set("limit", "20");

  const response = await fetch(url, {
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Registry error: ${response.status}`);
  }

  const data = await response.json();

  return data.servers;
}

export async function searchMultipleMCP(keywords: string[]) {
  const results = await Promise.all(
    keywords.map((keyword) => searchMCP(keyword)),
  );

  const servers = results.flat();

  return [...new Map(servers.map((item) => [item.server.name, item])).values()];
}
