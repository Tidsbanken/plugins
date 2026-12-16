"""Build the OpenAI submission from a Tidsbanken Support release zip."""

import json
import sys
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

NAME = "tidsbanken-support"
ENDPOINT = "https://api-support.tidsbanken.net/mcp"
ICON = "assets/icon.png"


def encode(data):
    return (json.dumps(data, ensure_ascii=False, indent=2) + "\n").encode()


def submission_files(archive):
    def read(path):
        return archive.read(f"{NAME}/{path}")

    plugin = json.loads(read("plugin.json"))
    claude = json.loads(read(".claude-plugin/plugin.json"))
    if plugin["name"] != NAME or plugin["version"] != claude["version"]:
        raise ValueError("Expected a Tidsbanken Support release with matching versions")

    del plugin["$schema"]
    openai = plugin["extensions"]["com.openai"]
    plugin.update(skills="./skills/", mcpServers="./.mcp.json", interface=openai.pop("interface"))
    # The plugin folder holds one image, the icon Claude's directory reads, and no text that points to it.
    plugin["interface"].update(composerIcon=f"./{ICON}", logo=f"./{ICON}")
    cases = openai["review"]["test_cases"]
    if len(cases["positive"]) < 5 or len(cases["negative"]) < 3:
        raise ValueError("Expected at least five positive and three negative review cases")
    if len(plugin["interface"]["shortDescription"]) > 30:
        raise ValueError("OpenAI short description exceeds 30 characters")

    # Only the upload uses OpenAI's auth extension. Keep the portable mcp.json unchanged.
    servers = json.loads(read("mcp.json"))["mcpServers"]
    if servers != {NAME: {"type": "streamable-http", "url": ENDPOINT}}:
        raise ValueError("Review authentication before packaging a different MCP server")
    server = servers[NAME]
    del server["type"]
    server["extensions"] = {"com.openai": {"auth": {"type": "none"}}}

    files = {
        ".codex-plugin/plugin.json": encode(plugin),
        ".mcp.json": encode({"mcpServers": servers}),
    }
    for path in ("LICENSE", "TERMS.md", "PRIVACY.md", "skills/tidsbanken-hjelp/SKILL.md"):
        files[path] = read(path)
    files[ICON] = read(".claude-plugin/icon.png")
    return files


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Usage: python3 scripts/build-openai.py <release.zip>")
    source = Path(sys.argv[1])
    with ZipFile(source) as archive:
        files = submission_files(archive)

    output = source.with_name(f"{source.stem}-openai.zip")
    with ZipFile(output, "w") as archive:
        for path, content in files.items():
            archive.writestr(ZipInfo(path), content, compress_type=ZIP_DEFLATED)
    print(output)
