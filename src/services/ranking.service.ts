
 

export function rankMCP(
  servers: any[],
  keywords: string[]
) {
  return servers
    .map(item => {
      let score = 0;

      const name = item.server.name.toLowerCase();
      const title = (item.server.title ?? "").toLowerCase();
      const description = (
        item.server.description ?? ""
      ).toLowerCase();

      for (const keyword of keywords) {
        const word = keyword.toLowerCase();

        if (name.includes(word)) score += 10;
        if (title.includes(word)) score += 8;
        if (description.includes(word)) score += 5;
      }

      return {
        ...item,
        score,
      };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score);
}