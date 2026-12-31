# TinyScenario

Animerade skärmsläckare för tv:n.

| Scen | Fil | Öppna |
| --- | --- | --- |
| Nordpolen: en by strax före gryningen, med tomte, tomtemor, nissar, renar, norrsken, polarexpress och ett trettiotal slumpade händelser | `north-pole/index.html` | https://magnustjerneld.github.io/TinyScenario/north-pole/ |
| Skidorten: ett helt dygn på 24 minuter, med liftar, slalomtävling, fackeltåg, fyrverkeri, snökanoner och pistmaskiner | `ski-resort/index.html` | https://magnustjerneld.github.io/TinyScenario/ski-resort/ |
| Nyårsafton: en nordisk hamnstad i verklig tid från 23:45 till 00:45, med folkfest, nedräkning, fyrverkeri, disco, DJ Santa, båtar och norrsken | `new-year/index.html` | https://magnustjerneld.github.io/TinyScenario/new-year/ |
| Raceday: en racingsöndag på Rivieran på 24 minuter, från förarparad och nationalsång till lopp med regn, depåstopp och säkerhetsbil, prispall, konsert och fyrverkeri | `grand-prix/index.html` + `assets/` | https://magnustjerneld.github.io/TinyScenario/grand-prix/ |

Nordpolen, Skidorten och Nyårsafton är en enda fil var. Raceday hämtar sina delar ur mappen `assets/`, som alltså måste ligga bredvid. Inget har något byggsteg, och allt går att öppna direkt från disk, utan nätverk.

Rotens `index.html` skickar bara vidare till Nordpolen, så att gamla länkar och bokmärken fortsätter att fungera.

## Tillgångskatalogen

https://magnustjerneld.github.io/TinyScenario/assets/ visar 145 figurer, djur, fordon, båtar, saker och fyrverkerier från alla fyra scenerna, levande och i dag-, skymnings- eller nattljus. Under varje bild står kodraden som ritar den. Klicka på raden för att kopiera den.

En ny scen börjar med inställningarna (`LOOP`, `DAY`, `CLK`, `WINTER`, `HORIZON`, `size`), laddar `assets/engine.js` och sedan de filer den behöver. `grand-prix/index.html` är förlagan.

De tre äldre scenerna har kvar sina egna kopior och påverkas inte av ändringar i `assets/`. Raceday gör det, så titta på den igen när något där ändras.

## Göra en ny scen

`template/` är en liten färdig exempelscen att utgå från, och `template/README.md` förklarar hur den fungerar. `tools/` innehåller verktyg som letar fel, tar stillbilder och gör video. `new-year/README.md` beskriver vad som händer när under nyårsafton.

Videor, testbilder och gamla versioner ligger i `local/`. Den mappen är inte med i git och finns bara på den egna datorn.

## Tangenter

### Nordpolen

| Tangent | Gör |
| --- | --- |
| Klick, Enter eller F | Helskärm |
| N eller högerpil | Nästa händelse |
| T | Kör tåget |
| B | Bocken brinner (om inget annat händer på planen just då) |

### Skidorten, Nyårsafton och Raceday

| Tangent | Gör |
| --- | --- |
| Klick, Enter eller F | Helskärm |
| Vänsterpil och högerpil | 15 sekunder bakåt eller framåt |
| Mellanslag | Paus |
| T | Visar eller döljer tidsmarkören |

Lägg till `?t=296` i adressen för att börja vid en viss sekund, eller `?speed=4` för att spela snabbare.

Raceday kör samma lopp varje gång. `?race=42` ger ett annat lopp med en annan vinnare. Vilket positivt heltal som helst fungerar.

## Nyårsafton som nedräkning

Scenen är exakt en timme lång. Den börjar 23:45:00 och går i verklig tid hela vägen till 00:45:00. Tolvslaget kommer exakt 15:00 in. Starta den alltså 23:45:00 på nyårsafton, så stämmer klockan.

## Publicering

Varje push till `main` publiceras till GitHub Pages via `.github/workflows/pages.yml`.

## Licens

[MIT](LICENSE). Fri att använda, ändra och sprida, så länge upphovsraden (Magnus Tjerneld) följer med.
