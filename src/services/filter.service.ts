



export function filterMCP(servers: any[]) {

  return servers.filter(item => {
    const meta =
      item._meta?.["io.modelcontextprotocol.registry/official"];

    return (
      meta?.status === "active" &&
      meta?.isLatest === true
    );
  });
  
}
