# Vedlikehold

Alt i dette repoet er offentlig, også historikken. Ikke legg inn noe internt.

## Struktur

```
.claude-plugin/marketplace.json    Katalog for Claude
.agents/plugins/marketplace.json   Katalog for ChatGPT og Codex
plugins/<navn>/                    Én mappe per plugin
  .claude-plugin/plugin.json       Oppsett og versjon for Claude
  .mcp.json                        MCP-servere for Claude
  plugin.json                      Oppsett og versjon for ChatGPT og Codex
  mcp.json                         MCP-servere for ChatGPT og Codex
  skills/<navn>/SKILL.md           Ferdigheter, felles for alle verktøy
docs/admin-setup.md                Veiledning for administratorer, lenket fra Claudes katalog. Ikke flytt den
scripts/validate-plugins.mjs       Kontroll av kataloger og oppsett
scripts/build.sh                   Bygger zip-filene
scripts/build-openai.py            Lager opplastingsfilen til OpenAI
```

## Endringer

Alle endringer går gjennom en pull request til `master`. Der kjøres to kontroller:

- **Validate manifests** kjører `scripts/validate-plugins.mjs` og bygger zip-filene.
- **Check version bump** krever at en plugin som er endret, har fått høyere versjon.

Øk versjonen likt i `.claude-plugin/plugin.json` og `plugin.json`. De som har installert pluginen, får bare endringer som har nytt versjonsnummer.

| Endring | Eksempel |
|---|---|
| Justering av noe som finnes | `0.1.0` → `0.1.1` |
| Ny ferdighet eller funksjon | `0.1.1` → `0.2.0` |
| Ferdighet fjernet eller omdøpt | `0.2.0` → `1.0.0` |

Kontroller før du pusher:

```
node scripts/validate-plugins.mjs
```

Skriptet krever Node og Claude Code.

## Utgivelser

Når en ny versjon kommer inn i `master`, bygges pluginen og legges ut under [Releases](https://github.com/Tidsbanken/plugins/releases) med taggen `<navn>-v<versjon>` og zip-filen `<navn>-<versjon>.zip`. Zip-filen er den som lastes opp i Claude.

En plugin som peker på testmiljøet (sandkasse), gis ut som forhåndsversjon. Da er «latest» alltid en versjon som peker på det ekte supportsenteret.

`scripts/build.sh` bygger de samme zip-filene lokalt i `dist/`. Den tar med det som er committet, ikke ulagrede endringer.

## Innsending til OpenAI

Bruk zip-filen fra GitHub Releases eller bygg den lokalt med `scripts/build.sh` etter commit. Kjør deretter pakkeskriptet med Python 3.9 eller nyere. Bytt ut versjonsnummeret ved neste utgivelse.

```sh
python3 scripts/build-openai.py dist/tidsbanken-support-1.0.10.zip
```

Last opp `dist/tidsbanken-support-1.0.10-openai.zip` i utviklerportalen. Skriptet tilpasser manifestet og MCP-oppsettet til OpenAI og beholder originalfilen til Claude. Det stopper hvis MCP-serveren avviker fra produksjonsoppsettet.

## MCP Registry

[`mcp-registry/server.json`](mcp-registry/server.json) beskriver den offentlige MCP-serveren til Tidsbanken Support. Oppføringen har egen versjon. Øk den når du endrer oppføringen. Endringer i pluginen alene krever ingen ny publisering i registeret.

Kjør `mcp-publisher validate mcp-registry/server.json` for å sjekke oppføringen. Når filen endres på `master`, publiserer [GitHub Actions](.github/workflows/mcp-registry.yml) den med [GitHub OIDC](https://modelcontextprotocol.io/registry/github-actions). Ved feil kan du kjøre jobben på nytt fra `master`. En identisk aktiv versjon hoppes over.
