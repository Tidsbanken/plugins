// node scripts/validate-plugins.mjs: checks both catalogues and each plugin's two setups (Claude, and ChatGPT and Codex), then lets Claude Code validate the formats. CI runs the same script.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (path) => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
const problems = [];
const same = (where, what, a, b) => a === b || problems.push(`${where}: ${what} differs: ${a} / ${b}`);

const claudeCatalogue = read('.claude-plugin/marketplace.json');
const openaiCatalogue = read('.agents/plugins/marketplace.json');
const folders = readdirSync(new URL('plugins/', root), { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
const listed = (plugins, source) => JSON.stringify(plugins.map((plugin) => [plugin.name, source(plugin)]));
const expected = JSON.stringify(folders.map((name) => [name, `./plugins/${name}`]));

same('catalogues', 'name', claudeCatalogue.name, openaiCatalogue.name);
same('.claude-plugin/marketplace.json', 'plugins and the folders in plugins/', listed(claudeCatalogue.plugins, (plugin) => plugin.source), expected);
same('.agents/plugins/marketplace.json', 'plugins and the folders in plugins/', listed(openaiCatalogue.plugins, (plugin) => plugin.source.path), expected);

for (const plugin of folders) {
    const claude = read(`plugins/${plugin}/.claude-plugin/plugin.json`);
    const portable = read(`plugins/${plugin}/plugin.json`);
    const servers = (file) => Object.fromEntries(Object.entries(read(`plugins/${plugin}/${file}`).mcpServers).map(([name, server]) => [name, server.url]));

    same(plugin, 'name', claude.name, portable.name);
    same(plugin, 'version', claude.version, portable.version);
    same(plugin, 'description', claude.description, portable.description);
    same(plugin, 'MCP servers', JSON.stringify(servers('.mcp.json')), JSON.stringify(servers('mcp.json')));
    // The Agent Plugins schema allows nothing else in a server entry, and Codex drops a server that has more.
    for (const [name, server] of Object.entries(read(`plugins/${plugin}/mcp.json`).mcpServers)) {
        const extra = Object.keys(server).filter((key) => !['type', 'url', 'headers', 'command', 'args', 'env', 'cwd'].includes(key));
        if (extra.length) problems.push(`${plugin}: server ${name} in mcp.json has ${extra.join(', ')}, which the schema does not allow`);
    }
    // The name and the version become the tag and the file name of a release.
    same(plugin, 'folder and name', plugin, claude.name);
    if (!/^\d+\.\d+\.\d+$/.test(claude.version)) problems.push(`${plugin}: version ${claude.version} is not on the form 1.2.3`);

    for (const url of Object.values(servers('.mcp.json'))) if (url.includes('sandkasse')) console.warn(`${plugin}: points at sandkasse (${url}), so its release is marked as a pre-release.`);
    console.log(`${plugin} ${claude.version}: read`);
}

if (problems.length) {
    for (const problem of problems) console.error(problem);
    process.exit(1);
}

for (const path of ['.', ...folders.map((name) => `plugins/${name}`)]) execFileSync('claude', ['plugin', 'validate', path], { cwd: root, stdio: 'inherit' });
