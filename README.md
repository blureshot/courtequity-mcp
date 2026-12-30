# CourtEquity Sheriff Sale Data MCP server

Read-only US sheriff sale and foreclosure auction data: county calendars, auctions, surplus funds.

Hosted remote MCP server (Streamable HTTP): `https://courtequity.com/mcp`

Docs: [https://courtequity.com/mcp/](https://courtequity.com/mcp/?utm_source=github&utm_medium=readme&utm_campaign=courtequity-mcp)

No API key and no sign up. Read-only, public fields only. Amount due, equity, case number, parties and attorney stay locked: each row links to a $5 property dossier and a $15 county CSV on courtequity.com. Rate limit: 60 calls per minute per IP, 10 rows per search.

## Glama

[![blureshot/courtequity-mcp MCP server](https://glama.ai/mcp/servers/blureshot/courtequity-mcp/badges/score.svg)](https://glama.ai/mcp/servers/blureshot/courtequity-mcp)

[Browse the tools and quality score on Glama](https://glama.ai/mcp/servers/blureshot/courtequity-mcp) or test the endpoint in [MCP Inspector](https://glama.ai/mcp/inspector).

## Tools

| Tool | What it returns |
|---|---|
| `get_state_coverage` | covered states and counties with upcoming sale counts, postponed share and next sale date |
| `get_county_calendar` | upcoming sale days and lot counts per county with links to county pages |
| `search_auctions` | upcoming sheriff sale and foreclosure lots by state, county, city and date (max 10 rows) |
| `search_surplus_funds` | foreclosure surplus (overage) rules and summaries by state |

## Connect

Claude Code:

```bash
claude mcp add --transport http courtequity https://courtequity.com/mcp
```

Cursor (`~/.cursor/mcp.json`), VS Code (`.vscode/mcp.json`, key `servers`), Windsurf and other clients with remote support:

```json
{
  "mcpServers": {
    "courtequity": { "url": "https://courtequity.com/mcp" }
  }
}
```

Codex CLI (`~/.codex/config.toml`):

```toml
[mcp_servers.courtequity]
command = "npx"
args = ["-y", "mcp-remote", "https://courtequity.com/mcp"]
```

Clients that only run local stdio servers can use the bridge in this repo:

```json
{
  "mcpServers": {
    "courtequity": { "command": "npx", "args": ["-y", "github:blureshot/courtequity-mcp"] }
  }
}
```

claude.ai and Claude Desktop: Settings, Connectors, Add custom connector, URL `https://courtequity.com/mcp`.

## Example prompts

- Which Ohio counties have sheriff sales in the next two weeks?
- Show upcoming foreclosure auctions in Cuyahoga County
- How do foreclosure surplus funds claims work in Florida?

## Check the server

```bash
node test/check-remote.mjs
```

Registry name: `com.courtequity/sheriff-sale-data` ([Official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=com.courtequity/sheriff-sale-data)).

## License

MIT for the code in this repo. Data and the hosted service: see [https://courtequity.com](https://courtequity.com/?utm_source=github&utm_medium=readme&utm_campaign=courtequity-mcp).
