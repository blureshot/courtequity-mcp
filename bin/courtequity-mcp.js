#!/usr/bin/env node
// Stdio bridge to the hosted CourtEquity MCP server (https://courtequity.com/mcp) for clients that only run local servers.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const url = process.env.COURTEQUITY_MCP_URL || "https://courtequity.com/mcp";
const args = [url, "--transport", "http-only"];
const pkgDir = path.dirname(require.resolve("mcp-remote/package.json"));
const bin = require("mcp-remote/package.json").bin;
const entry = path.join(pkgDir, typeof bin === "string" ? bin : bin["mcp-remote"]);
const child = spawn(process.execPath, [entry, ...args], { stdio: "inherit" });
child.on("exit", (code) => process.exit(code ?? 0));
