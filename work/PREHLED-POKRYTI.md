# Přehled středoškolských (J. Vacík: chemie, E. Svoboda: fyzika) — mapa pokrytí

Kvíz v sedmé záložce „Přehled středoškolských“. Úložiště `prehled-learning-v2`, volba knihy nebo tématu `prehled-section`. Každá kniha je jedna sekce (`chemie`, `fyzika`) a dělí se na témata (`ch-*`, `fy-*`). Otázka má uložené téma, sekce celé knihy se odvozuje při sestavení. Generátory dávek `create_prehled_*.py` (funkce `build_prehled` v `batch_tools.py`), banky `prehled-*.json`, začlenění do aplikace `prehled_integration.py`.

## Zdroje (zdroje projektu, mimo GitHub)

| Soubor | Publikace | Rozsah | Poznámka |
|---|---|---|---|
| `Přehled-Středoškolske-Chemie-Vacik.pdf` (SHA-256 v [SOURCES.json](SOURCES.json)) | Jiří Vacík a kol.: *Přehled středoškolské chemie*, SPN, 3. doplněné vydání 1995, ISBN 80-85937-08-5 | 183 stran PDF (dvoustrany), výklad na tištěných stranách 14–348 | Sken bez textové vrstvy, přečteno přes OCR (tesseract, čeština), kopie ve zdrojích projektu `zdroje-prehled/vacik-chemie-ocr.txt`. |
| `Prehled-Stredoskolske-Fyziky-Svoboda-PDF-Free.pdf` (SHA-256 v [SOURCES.json](SOURCES.json)) | Emanuel Svoboda a kol.: *Přehled středoškolské fyziky*, Prometheus, dotisk 3. vydání 2001, ISBN 80-7196-116-7 | 482 stran PDF, výklad na tištěných stranách 8–484 | Sken bez textové vrstvy, přečteno přes OCR, kopie `zdroje-prehled/svoboda-fyzika-ocr.txt`. |

Obě knihy jsou výklad bez testové banky a bez klíče, otázky jsou vlastní. Odkaz u otázky uvádí knihu, kapitolu a tištěnou stranu.

# Chemie – Vacík

## Dávka ID 1–50: vývoj chemie, životní prostředí, látky a vzorce

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Vývoj chemie a životní prostředí | Chemie a životní prostředí | 14–16 | 1–9 |
| Vývoj chemie a životní prostředí | Alchymie | 20 | 10 |
| Vývoj chemie a životní prostředí | Období formování chemie | 20–21 | 11–12 |
| Vývoj chemie a životní prostředí | Rozvoj chemie v 19. století | 21 | 13 |
| Vývoj chemie a životní prostředí | Rozdělení chemie | 24 | 14–15 |
| Vývoj chemie a životní prostředí | Izolační metody | 25–26 | 16–22 |
| Vývoj chemie a životní prostředí | Zjišťování struktury látek | 27 | 23–26 |
| Vývoj chemie a životní prostředí | Nové materiály | 28 | 27–28 |
| Látky a chemické výpočty | Hmota, pole a látky | 31 | 29–30 |
| Látky a chemické výpočty | Soustava | 33 | 31–32 |
| Látky a chemické výpočty | Látkové množství | 34 | 33 |
| Látky a chemické výpočty | Hmotnosti atomů a molekul | 34–36 | 34–36 |
| Látky a chemické výpočty | Chemicky čistá látka | 36 | 37 |
| Látky a chemické výpočty | Názvy a značky prvků | 36 | 38 |
| Látky a chemické výpočty | Vzorce sloučenin | 37–39 | 39–43 |
| Látky a chemické výpočty | Směsi a disperzní soustavy | 41–44 | 44–47 |
| Látky a chemické výpočty | Rozpouštění | 43 | 48 |
| Látky a chemické výpočty | Základní chemické zákony | 44 | 49–50 |

## Dávka ID 51–100: výpočty, stavba atomu, periodická soustava, vazba

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Látky a chemické výpočty | Chemická rovnice | 45 | 51 |
| Látky a chemické výpočty | Hustota a molární objem | 46–47 | 52–53 |
| Látky a chemické výpočty | Hmotnostní zlomek | 49 | 54–55 |
| Látky a chemické výpočty | Objemový a molární zlomek | 51 | 56 |
| Látky a chemické výpočty | Látková koncentrace | 46–51 | 57–58 |
| Látky a chemické výpočty | Změny složení roztoků | 52–53 | 59–60 |
| Látky a chemické výpočty | Výpočty z chemické rovnice | 55–59 | 61–64 |
| Látky a chemické výpočty | Vyčíslování rovnic | 61–63 | 65–67 |
| Stavba atomů a molekul | Stavba atomu | 65 | 68 |
| Stavba atomů a molekul | Složení atomového jádra | 65 | 69 |
| Stavba atomů a molekul | Nuklidy a izotopy | 65–66 | 70–71 |
| Stavba atomů a molekul | Radioaktivita | 66 | 72–74 |
| Stavba atomů a molekul | Bohrův model atomu | 67 | 75 |
| Stavba atomů a molekul | Kvantově mechanický model | 68–72 | 76–77 |
| Stavba atomů a molekul | Kvantová čísla | 70 | 78–79 |
| Stavba atomů a molekul | Elektronová konfigurace | 78 | 80–83 |
| Stavba atomů a molekul | Periodická soustava | 78–81 | 84–87 |
| Stavba atomů a molekul | Velikost atomů a iontů | 83 | 88–89 |
| Stavba atomů a molekul | Ionizační energie | 84 | 90 |
| Stavba atomů a molekul | Elektronová afinita | 86 | 91 |
| Stavba atomů a molekul | Chemická vazba | 87–93 | 92–95, 97 |
| Stavba atomů a molekul | Tvar molekul | 94–97 | 96, 98–100 |

## Dávka ID 101–150: krystaly, chemická reakce, kinetika, energetika, rovnováha

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Stavba atomů a molekul | Polarita vazeb | 101–103 | 101–102 |
| Stavba atomů a molekul | Iontové krystaly | 108 | 103–105 |
| Stavba atomů a molekul | Kovalentní krystaly | 109–112 | 106–107 |
| Stavba atomů a molekul | Kovová vazba | 110 | 108 |
| Stavba atomů a molekul | Mezimolekulové síly | 110–112 | 109–110 |
| Stavba atomů a molekul | Molekulové krystaly | 112 | 111 |
| Stavba atomů a molekul | Modifikace látek | 113 | 112–113 |
| Skupenství, roztoky a reakce | Podstata chemické reakce | 113 | 114 |
| Skupenství, roztoky a reakce | Třídění reakcí | 115–119 | 115–119 |
| Skupenství, roztoky a reakce | Kinetika | 119–127 | 120–127, 132 |
| Skupenství, roztoky a reakce | Katalýza | 125–126 | 128–131 |
| Skupenství, roztoky a reakce | Energetika | 127–128 | 133–135 |
| Skupenství, roztoky a reakce | Termochemie | 129–132 | 136–141 |
| Skupenství, roztoky a reakce | Entropie a Gibbsova energie | 133–136 | 142–146 |
| Skupenství, roztoky a reakce | Rovnováha | 136–140 | 147–150 |

## Dávka ID 151–200: kyseliny, pH, elektrochemie, vodík, voda, halogeny

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Skupenství, roztoky a reakce | Rovnováha | 124–140 | 151–153 |
| Skupenství, roztoky a reakce | Elektrolyty | 141 | 154 |
| Skupenství, roztoky a reakce | Kyseliny a zásady | 142–144 | 155–158 |
| Skupenství, roztoky a reakce | pH | 145–146 | 159–160, 162 |
| Skupenství, roztoky a reakce | Galvanické články | 151–152 | 161, 163, 166–169 |
| Skupenství, roztoky a reakce | Srážecí rovnováhy | 148 | 164 |
| Skupenství, roztoky a reakce | Redoxní děje | 150 | 165 |
| Anorganická chemie | Prvky na Zemi | 155–156 | 170–171 |
| Anorganická chemie | Názvosloví | 159–163 | 172–176, 200 |
| Anorganická chemie | Kovy a nekovy | 164 | 177–178 |
| Anorganická chemie | Vodík | 166–170 | 179–182, 199 |
| Anorganická chemie | Voda | 170–174 | 183–187 |
| Anorganická chemie | Vzácné plyny | 175–176 | 188–190 |
| Anorganická chemie | Halogeny | 177–179 | 191–198 |

## Dávka ID 201–250: kyslík až rtuť

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Anorganická chemie | Kyslík | 182–184 | 201–202, 205 |
| Anorganická chemie | Oxidy | 183–184 | 203–204 |
| Anorganická chemie | Síra | 184–187 | 206–209 |
| Anorganická chemie | Dusík | 188–190 | 210–213 |
| Anorganická chemie | Fosfor | 191–194 | 214–215 |
| Anorganická chemie | Uhlík | 195–196 | 216–219 |
| Anorganická chemie | Křemík | 197–200 | 220–223 |
| Anorganická chemie | Cín a olovo | 201 | 224 |
| Anorganická chemie | Hliník | 203 | 225–226 |
| Anorganická chemie | Bor | 202 | 227 |
| Anorganická chemie | Alkalické kovy | 205–206 | 228–232 |
| Anorganická chemie | Kovy alkalických zemin | 207–208 | 233–236 |
| Anorganická chemie | Přechodné kovy | 210–212 | 237–239 |
| Anorganická chemie | Železo | 215–216 | 240–243 |
| Anorganická chemie | Slitiny | 217 | 244 |
| Anorganická chemie | Koroze | 217 | 245–246 |
| Anorganická chemie | Měď, stříbro, zlato | 218–219 | 247–249 |
| Anorganická chemie | Rtuť | 219 | 250 |

## Dávka ID 251–300: prvky f, jaderná energie, uhlovodíky

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Anorganická chemie | Prvky f | 220 | 251–252 |
| Anorganická chemie | Jaderná energie | 221 | 253 |
| Organická chemie | Základní pojmy | 225 | 254–257 |
| Organická chemie | Izomerie | 226–227 | 258–262 |
| Organická chemie | Konformace | 228 | 263 |
| Organická chemie | Vazby | 229–230 | 264–266 |
| Organická chemie | Aromatické sloučeniny | 230–231 | 267–269 |
| Organická chemie | Rozdělení | 231–232 | 270–271 |
| Organická chemie | Názvosloví | 233–237 | 272–278 |
| Organická chemie | Homologické řady | 238 | 279–281 |
| Organická chemie | Alkany | 238–239 | 282–288 |
| Organická chemie | Alkeny | 240–241 | 289–293 |
| Organická chemie | Alkadieny | 242 | 294 |
| Organická chemie | Alkiny | 242–243 | 295–296 |
| Organická chemie | Areny | 243–245 | 297–300 |

## Dávka ID 301–350: deriváty uhlovodíků a reakční mechanismy

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Organická chemie | Halogenové deriváty | 246–247 | 301–306 |
| Organická chemie | Nitrosloučeniny | 248 | 307 |
| Organická chemie | Aminy | 248–249 | 308–312 |
| Organická chemie | Alkoholy | 251–252 | 313–318 |
| Organická chemie | Fenoly | 252–253 | 319–320 |
| Organická chemie | Ethery | 253–254 | 321–323 |
| Organická chemie | Karbonylové sloučeniny | 254–256 | 324–328 |
| Organická chemie | Karboxylové kyseliny | 256–258 | 329–334 |
| Organická chemie | Funkční deriváty kyselin | 258–260 | 335–337 |
| Organická chemie | Substituční deriváty kyselin | 260–261 | 338–339 |
| Organická chemie | Heterocyklické sloučeniny | 263 | 340 |
| Organická chemie | Elektronové efekty | 264 | 341–342 |
| Organická chemie | Reakční mechanismy | 266–272 | 343–350 |

## Dávka ID 351–400: suroviny, plasty, léčiva, lipidy a sacharidy

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Organická chemie | Suroviny | 273–275 | 351–357 |
| Organická chemie | Plasty | 275–279 | 358–367 |
| Organická chemie | Elastomery | 279 | 368–369 |
| Organická chemie | Pohonné látky | 280 | 370–371 |
| Organická chemie | Detergenty | 281 | 372–373 |
| Organická chemie | Léčiva | 281–283 | 374–377 |
| Organická chemie | Pesticidy | 283 | 378–379 |
| Organická chemie | Výbušniny | 284–285 | 380–381 |
| Přírodní látky a biochemie | Lipidy | 286 | 382–384 |
| Přírodní látky a biochemie | Isoprenoidy | 287 | 385–386 |
| Přírodní látky a biochemie | Steroidy | 288–289 | 387–388 |
| Přírodní látky a biochemie | Alkaloidy | 289 | 389–390 |
| Přírodní látky a biochemie | Sacharidy | 291–296 | 391–397 |
| Přírodní látky a biochemie | Polysacharidy | 296–297 | 398–399 |
| Přírodní látky a biochemie | Návykové látky | 298 | 400 |

## Dávka ID 401–450: biochemie a osobnosti chemie

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Přírodní látky a biochemie | Základy biochemie | 300–302 | 401–403 |
| Přírodní látky a biochemie | Enzymy | 302–306 | 404–410 |
| Přírodní látky a biochemie | Energetika | 307–309 | 411–412 |
| Přírodní látky a biochemie | Metabolismus sacharidů | 312–314 | 413–416 |
| Přírodní látky a biochemie | Regulace metabolismu | 314 | 417 |
| Přírodní látky a biochemie | Metabolismus lipidů | 316–318 | 418–421 |
| Přírodní látky a biochemie | Nukleové kyseliny | 318–321 | 422–424 |
| Přírodní látky a biochemie | Bílkoviny | 327–328 | 425–427 |
| Přírodní látky a biochemie | Metabolismus bílkovin | 331 | 428–430 |
| Přírodní látky a biochemie | Imunitní systém | 331–332 | 431–432 |
| Vývoj chemie a životní prostředí | Osobnosti chemie | 335–348 | 433–450 |

## Chemie: vyřazené a netestované

Poznatky, které už testuje jiná záložka, byly při porovnání celých bank nahrazené jinou znalostí ze stejné kapitoly. Šlo hlavně o základní výpočty látkového množství a koncentrace, typy vazeb, pH silných kyselin, vlastnosti prvků a názvosloví derivátů (UK chemie, LF MU), proenzym, koenzym, kompetitivní inhibici, β-oxidaci, struktury bílkovin a izoelektrický bod (UK), citrátový cyklus a laktát (LF MU) a toleranci k návykové látce (BIO 814). Příbuzné otázky, které zkoušejí jinou souvislost, zůstaly.

Netestováno, protože údaj knihy je zastaralý, sporný nebo chybný:

- str. 50: obsah kyslíku ve vzduchu 21,9 % (správně asi 20,9 %),
- názvy prvků 104 až 111 a jejich tehdejší značky,
- vysvětlení vazeb v SF₆ pomocí d-orbitalů,
- tetraethylolovo jako běžná přísada benzinu a kyselina boritá jako běžné antiseptikum,
- str. 272: karbokation z 1-jod-2,2-dimethylpropanu označený jako sekundární,
- str. 285: přirovnání nervově paralytických látek k herbicidům (organofosfáty jsou insekticidy),
- výtěžky 129 ATP z palmitátu a 3 ATP z NADH. Hodnota 38 ATP z glukosy je v otázce 415 uvedená jako údaj učebnice s poznámkou o novějších odhadech 30–32 ATP,
- odhad milionu genů člověka (dnes asi 20 000),
- cholesterol jako ochranná vrstva cév,
- údaje o objevu štěpení uranu (rok a společná Nobelova cena) a chybný rok Wöhlerovy syntézy.

Strany bez vlastní otázky jsou tabulky, obrázky, řešené příklady stejného typu nebo výklad, který pokrývají otázky k sousední straně a ostatní záložky. Strany 349 a dál jsou rejstřík.

## Stav pokrytí

- **Chemie (Vacík):** posouzená celá, tištěné strany 14–348, 450 otázek (ID 1–450) v 7 tématech.
- **Fyzika (Svoboda):** připravuje se, pokračuje od ID 451.
