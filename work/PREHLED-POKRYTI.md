# Přehled chemie (J. Vacík) a Přehled fyziky (E. Svoboda) — mapa pokrytí

Kvízy v sedmé a osmé záložce „Přehled chemie“ a „Přehled fyziky“ (do verze 2.116.0 jedna společná záložka). Společné úložiště `prehled-learning-v2`, volba knihy nebo tématu `prehled-section`. Každá kniha je jedna sekce (`chemie`, `fyzika`) a dělí se na témata (`ch-*`, `fy-*`). Otázka má uložené téma, sekce celé knihy se odvozuje při sestavení. Generátory dávek `create_prehled_*.py` (funkce `build_prehled` v `batch_tools.py`), banky `prehled-*.json`, začlenění do aplikace `prehled_integration.py` a `prehled_sections.js`.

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

# Fyzika – Svoboda

## Dávka ID 451–500: metody fyziky, veličiny a mechanika hmotného bodu

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Veličiny a mechanika | Metody fyziky | 11–12 | 451–452 |
| Veličiny a mechanika | Fyzikální veličiny a jednotky | 13–14 | 453–455 |
| Veličiny a mechanika | Měření fyzikálních veličin | 16–17 | 456–457 |
| Veličiny a mechanika | Chyby měření | 17–21 | 458–462 |
| Veličiny a mechanika | Skalární a vektorové veličiny | 23–28 | 463–467 |
| Veličiny a mechanika | Kinematika hmotného bodu | 29–41 | 468–476 |
| Veličiny a mechanika | Volný pád | 43 | 477–478 |
| Veličiny a mechanika | Pohyb po kružnici | 44 | 479–480 |
| Veličiny a mechanika | Dynamika hmotného bodu | 48–60 | 481–493 |
| Veličiny a mechanika | Energie a práce | 62–71 | 494–500 |

## Dávka ID 501–550: gravitace, vrhy, tuhé těleso a tekutiny

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Veličiny a mechanika | Gravitační pole | 71–77 | 501–506 |
| Veličiny a mechanika | Vrhy | 78–80 | 507–510 |
| Veličiny a mechanika | Družice a planety | 81–84 | 511–518 |
| Veličiny a mechanika | Mechanika tuhého tělesa | 85–95 | 519–529 |
| Veličiny a mechanika | Jednoduché stroje | 96–97 | 530–532 |
| Veličiny a mechanika | Tření a odpor | 98–99 | 533–535 |
| Veličiny a mechanika | Energie tuhého tělesa | 101 | 536–537 |
| Veličiny a mechanika | Mechanika tekutin | 103–117 | 538–549 |
| Molekulová fyzika a termika | Kinetická teorie látek | 119 | 550 |

## Dávka ID 551–600: molekulová fyzika, teplo, plyny a pevné látky

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Molekulová fyzika a termika | Kinetická teorie látek | 121–127 | 551–555 |
| Molekulová fyzika a termika | Vnitřní energie, teplo, teplota | 128–142 | 556–573 |
| Molekulová fyzika a termika | Struktura a vlastnosti plynů | 143–153 | 574–584 |
| Molekulová fyzika a termika | Struktura a vlastnosti pevných látek | 154–164 | 585–600 |

## Dávka ID 601–650: kapaliny, tepelné stroje, kmitání, vlnění a zvuk

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Molekulová fyzika a termika | Struktura a vlastnosti kapalin | 165–176 | 601–611, 624 |
| Molekulová fyzika a termika | Vodní pára v atmosféře | 177–178 | 612–613 |
| Molekulová fyzika a termika | Tepelné motory a chladicí stroje | 180–189 | 614–623, 625 |
| Kmitání, vlnění a zvuk | Kmitání mechanického oscilátoru | 194–211 | 626–638 |
| Kmitání, vlnění a zvuk | Mechanické vlnění | 211–226 | 639–644, 646 |
| Kmitání, vlnění a zvuk | Zvukové vlnění | 228–230 | 645, 647–650 |

## Dávka ID 651–700: elektrické pole a elektrický proud

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Kmitání, vlnění a zvuk | Zvukové vlnění | 227–231 | 651–653 |
| Elektřina a magnetismus | Elektrické pole | 234–245 | 654–665 |
| Elektřina a magnetismus | Elektrický proud v kovech | 247–265 | 666–682 |
| Elektřina a magnetismus | Elektrický proud v kapalinách, plynech a ve vakuu | 266–281 | 683–698 |
| Elektřina a magnetismus | Magnetické pole | 282 | 699–700 |

## Dávka ID 701–750: magnetické pole, střídavý proud, elektronika a elektromagnetické vlnění

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Elektřina a magnetismus | Magnetické pole | 286–295 | 701–708 |
| Elektřina a magnetismus | Nestacionární magnetické pole | 296–302 | 709–717 |
| Elektřina a magnetismus | Střídavý proud | 307–320 | 718–730 |
| Elektřina a magnetismus | Fyzikální základy elektroniky | 321–333 | 731–742 |
| Elektřina a magnetismus | Elektromagnetické kmitání a vlnění | 338–347 | 743–750 |

## Dávka ID 751–800: optika a elektromagnetické záření

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Elektřina a magnetismus | Elektromagnetické kmitání a vlnění | 350 | 751 |
| Optika a záření | Světlo jako elektromagnetické vlnění | 351–372 | 752–774 |
| Optika a záření | Optické zobrazení a optické soustavy | 373–391 | 775–791 |
| Optika a záření | Základní radiometrické a fotometrické veličiny | 393–394 | 792–793 |
| Optika a záření | Elektromagnetické záření | 395–400 | 794–800 |

## Dávka ID 801–850: teorie relativity a fyzika mikrosvěta

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Relativita a mikrosvět | Speciální teorie relativity | 404–410 | 801–811 |
| Relativita a mikrosvět | Kvantová fyzika | 412–423 | 812–823 |
| Relativita a mikrosvět | Fyzika elektronového obalu atomu | 424–435 | 824–830 |
| Relativita a mikrosvět | Fyzika atomového jádra | 436–450 | 831–850 |

## Dávka ID 851–900: astrofyzika a fyzikální obraz světa

| Téma | Kapitola | Strany | ID |
|---|---|---|---|
| Astrofyzika a obraz světa | Astrofyzika: sluneční soustava | 451–458 | 851–862, 898–899 |
| Astrofyzika a obraz světa | Astrofyzika: hvězdy | 458–469 | 863–881 |
| Astrofyzika a obraz světa | Astrofyzika: struktura a vývoj vesmíru | 470–477 | 882–891, 900 |
| Astrofyzika a obraz světa | Fyzikální obraz světa | 481–484 | 892–897 |

## Fyzika: vyřazené a netestované

Nové otázky byly porovnané se všemi záložkami, hlavně s fyzikou UK (Amler) a LF MU, které už fyziku pokrývají početnými úlohami. Kandidáti, kteří zkoušeli stejnou znalost, byli nahrazeni jinou otázkou, například posun spektrálních čar (UK 1493), Ampérovo pravidlo (UK 1270) a astronomická jednotka (518 v této sadě). Příbuzné otázky, které zkoušejí použití nebo příčinu místo definice, zůstaly.

Netestováno nebo opraveno, protože údaj knihy je zastaralý, sporný nebo jde o tiskovou chybu:

- str. 13–14 a 291: definice kilogramu, ampéru, kelvinu a molu před změnou SI z roku 2019,
- str. 26 a 31: drobná neshoda souřadnic bodu B; 1 rad uvedený jako 57°20′ (přesněji 57°18′),
- str. 154: amorfní látky označené jako „izomorfní“ místo izotropní,
- str. 187 a 189: raketoplán jako současný prostředek a freony jako chladiva,
- str. 269: elektrochemický ekvivalent mědi 329 mg·C⁻¹, správně 0,329 mg·C⁻¹ (otázka 685 počítá s 0,33 mg·C⁻¹),
- str. 314–315: síť 220/380 V, dnes 230/400 V,
- str. 349: analogová televize s vakuovou obrazovkou,
- str. 409: relativistická hmotnost; otázky používají klidovou hmotnost a energii,
- str. 425: Pfundova série označená n = 4 (správně Brackettova n = 4, Pfundova n = 5),
- str. 426: ionizační energie vodíku 13,53 eV, v otázce 826 přesnější 13,6 eV s poznámkou,
- str. 432 a 444: 109 známých prvků,
- str. 450 a 484: kvarky a gluony jako experimentálně neprokázané,
- str. 452–454: Pluto jako devátá planeta (otázka 854 vysvětluje dnešní zařazení) a tehdejší počty měsíců a planetek,
- str. 458: planety u jiných hvězd jako neobjevené,
- str. 468–469: nejkratší známá perioda pulsaru a hranice hmotnosti pro vznik černé díry (kniha asi 5 hmotností Slunce),
- str. 470–476: stáří Galaxie, vzdálenost Slunce od jejího středu a rozmezí Hubbleovy konstanty; dnešní údaje uvádějí otázky 883 (vzdálenost Slunce) a 889 (stáří vesmíru),
- str. 478: budoucnost vesmíru závislá jen na hustotě látky (rozpínání se podle dnešních měření zrychluje),
- str. 484: slabá interakce popsaná jako výměna fotonů.

Tabulky uvádějí strany, na které otázky odkazují. Ne každá strana má vlastní otázku. Výklad končí stranou 484, strana 485 je tiráž.

## Stav pokrytí

- **Chemie (Vacík):** posouzená celá, tištěné strany 14–348, 450 otázek (ID 1–450) v 7 tématech.
- **Fyzika (Svoboda):** posouzená celá, tištěné strany 8–484, 450 otázek (ID 451–900) v 7 tématech.
- Případné doplňky jen jako nové otázky od ID 901.
