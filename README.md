<p align="center">
  <img src=".github/assets/banner.svg" alt="Tidsbanken plugins for KI-assistenten din" width="100%">
</p>

Plugins fra [Tidsbanken](https://www.tidsbanken.no) for deg som bruker en KI-assistent som Claude eller ChatGPT.

> **Forhåndsversjon.** Pluginen lanseres sammen med Tidsbankens nye supportsenter, og er til utprøving fram til da.

## Plugins

| Plugin | Hva den gjør |
|---|---|
| [Tidsbanken Support](plugins/tidsbanken-support) | Finner svar i [Tidsbankens supportsenter](https://support.tidsbanken.net) og på tidsbanken.no: veiledninger, feilsøking, nyheter, webinarer og integrasjoner, med lenke til kilden |

## Tidsbanken Support

Du spør som vanlig, for eksempel «hvordan overfører jeg ferie til nytt år?», «en ansatt får ikke stemplet inn» eller «hva er nytt i Tidsbanken?». Assistenten søker i hjelpeartiklene og på tidsbanken.no, leser det som passer, og svarer med lenke til kilden.

Pluginen krever ingen innlogging.

- **Bare det som er åpent.** Assistenten får de samme hjelpeartiklene som alle kan lese i supportsenteret, og det som ligger åpent på tidsbanken.no.
- **Ingen tilgang til dataene deres.** Den ser ikke bedriftens oppsett, ansatte eller timer, og kan ikke endre noe i Tidsbanken.
- **Sjekk kilden.** En KI-assistent kan ta feil. Svaret skal ha lenke til artikkelen, så du kan kontrollere det.

Se også pluginens [personvernerklæring](plugins/tidsbanken-support/PRIVACY.md).

## Installasjon

### Claude Code

Kjør dette i Claude Code:

```
/plugin marketplace add Tidsbanken/plugins
/plugin install tidsbanken-support@tidsbanken-plugins
```

### Claude

1. Last ned zip-filen for nyeste versjon fra [Releases](https://github.com/Tidsbanken/plugins/releases).
2. Åpne **Customize** og velg **Plugins**.
3. Velg **Add** og **Upload plugin**, og last opp zip-filen.
4. Åpne pluginen, gå til **Connectors** og koble til «tidsbanken-support».

### ChatGPT og Codex

Med Codex CLI:

```sh
codex plugin marketplace add Tidsbanken/plugins
```

Start ChatGPT eller Codex på nytt, åpne plugin-katalogen, velg **Tidsbanken** som kilde og installer pluginen.

I ChatGPT Business, Enterprise og Edu kan en administrator gjøre pluginen tilgjengelig for hele arbeidsområdet: åpne **Admin**, velg **Plugins**, **Add** og **Import marketplace**, og oppgi `https://github.com/Tidsbanken/plugins` som kilde.

## Oppdatering

En plugin får nytt versjonsnummer hver gang den endres. I Claude Code henter du nyeste versjon slik:

```
claude plugin marketplace update tidsbanken-plugins
claude plugin update tidsbanken-support@tidsbanken-plugins
```

Har du lastet opp zip-filen selv, laster du ned den nye fra [Releases](https://github.com/Tidsbanken/plugins/releases) og laster den opp på nytt.

## Trenger du hjelp?

- Kundeservice: [support@tidsbanken.no](mailto:support@tidsbanken.no) eller 55 27 37 00, hverdager 08–16.
- Driftsstatus: [status.tidsbanken.net](https://status.tidsbanken.net).

## Lisens

Innholdet i dette repoet er lisensiert under [MIT](LICENSE). Navnet Tidsbanken og Tidsbankens logoer er varemerker som tilhører Tidsbanken AS, og er ikke omfattet av lisensen.

Skal du endre noe i dette repoet, se [CONTRIBUTING.md](CONTRIBUTING.md).
