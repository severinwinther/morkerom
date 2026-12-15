# MØRKEROM

Fotobøker av Brage og Severin. Hver serie er en bok i hylla, og hvert bilde går over et helt oppslag.

Nettsiden er statiske filer som publiseres med GitHub Pages:

- `index.html`: forsiden, ett prosjekt per rad i et synlig rutenett.
- `prosjekt.html#<id>`: prosjektsiden med feltene og alle bildene.
- `arkiv.html`: bokhylla, der hvert bilde går over et helt oppslag.
- `rutenett.css` og `rutenett.js`: felles stil og hjelpelinjer.

Prosjektene ligger i `data/boker.json` og bildene i `img/<prosjekt>/`.

## Legge inn bøker og bilder

Alt gjøres fra selve nettsiden, uten å røre koden:

1. Gå til `<adressen>/arkiv.html#rediger`.
2. Lim inn en GitHub-nøkkel (se under) og trykk «Logg inn». Nøkkelen lagres bare i nettleseren din.
3. Et «+» dukker opp ytterst i bokrekka. Trykk på det, fyll inn tittel, sted, år, ISO, omslag og farge, og dra inn bildene.
4. «Lagre i repoet» krymper bildene (maks 2400 px), lagrer dem i repoet og oppdaterer `data/boker.json`. Siden er oppdatert etter et minutt eller to.
5. For å legge til bilder i en bok som finnes: åpne boka og trykk «+ Bilder», eller dra bildene rett inn i vinduet.

Logg ut fra samme dialog på `arkiv.html#rediger`.

## Lage en GitHub-nøkkel

1. Gå til https://github.com/settings/personal-access-tokens/new
2. Gi den et navn, for eksempel «mørkerom», og velg en utløpsdato.
3. Under «Repository access» velger du «Only select repositories» og `morkerom`.
4. Under «Permissions» → «Repository permissions» setter du «Contents» til «Read and write».
5. Trykk «Generate token» og kopier nøkkelen.

Brage lager sin egen nøkkel på samme måte, men da må han først være lagt til som «collaborator» på repoet.

## Domene

Legg en fil som heter `CNAME` med domenet (for eksempel `morkerom.no`) i roten av repoet, og pek domenet til GitHub Pages hos domeneleverandøren.
