# Tidsbanken-plugins

Plugins fra Tidsbanken for deg som bruker en KI-assistent som Claude eller ChatGPT. De krever ingen innlogging.

| Plugin | Hva den gjør |
|---|---|
| [Tidsbanken Support](plugins/tidsbanken-support) | Finner svar i Tidsbankens supportsenter: veiledninger, feilsøking og oppsett |

Status: testutgave. Pluginen peker foreløpig på testmiljøet (sandkasse), ikke på det offentlige supportsenteret.

## For oss som vedlikeholder

- Hver plugin ligger i sin egen mappe under `plugins/`, med oppsett for både Claude (`.claude-plugin/plugin.json` og `.mcp.json`) og ChatGPT og Codex (`plugin.json` og `mcp.json`).
- `node scripts/check.mjs` kontrollerer at de to oppsettene er enige om navn, versjon og adresse, og sier fra hvis en plugin peker på sandkasse. `claude plugin validate .` kontrollerer formatet.
- Øk `version` i begge oppsettene når noe endres, ellers får ikke de som har installert pluginen den nye utgaven.
- Alt i dette repoet blir offentlig. Ikke legg inn noe internt.
