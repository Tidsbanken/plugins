// node scripts/check.mjs: each plugin's two setups (Claude, and ChatGPT and Codex) must agree, since the address and the version live in both.
import { readdirSync, readFileSync } from 'node:fs';

const root = new URL('../plugins/', import.meta.url);
const read = (plugin, file) => JSON.parse(readFileSync(new URL(`${plugin}/${file}`, root), 'utf8'));
let failed = false;

for (const plugin of readdirSync(root)) {
    const claude = read(plugin, '.claude-plugin/plugin.json');
    const portable = read(plugin, 'plugin.json');
    const servers = (file) => Object.fromEntries(Object.entries(read(plugin, file).mcpServers).map(([name, server]) => [name, server.url]));
    const differences = [
        ['name', claude.name, portable.name],
        ['version', claude.version, portable.version],
        ['description', claude.description, portable.description],
        ['MCP servers', JSON.stringify(servers('.mcp.json')), JSON.stringify(servers('mcp.json'))],
        ['folder', plugin, claude.name],
    ].filter(([, a, b]) => a !== b);

    for (const [what, a, b] of differences) console.error(`${plugin}: ${what} differs: ${a} / ${b}`);
    failed ||= differences.length > 0;
    for (const url of Object.values(servers('.mcp.json'))) if (url.includes('sandkasse')) console.warn(`${plugin}: points at sandkasse (${url}). Not for publishing.`);
    if (!differences.length) console.log(`${plugin} ${claude.version}: ok`);
}

process.exit(failed ? 1 : 0);
