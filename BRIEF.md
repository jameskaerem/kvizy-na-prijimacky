# Studijní kvízy

- **Repozitář a web:** `jameskaerem/kvizy-na-prijimacky`, větev `main`, web https://jameskaerem.github.io/kvizy-na-prijimacky/. Původní adresa https://jameskaerem.github.io/somatologie-otazky/ zůstává během migrace dostupná pro export zálohy. Kopie briefu je na stránce projektu „📋 Entrance Test Materials for my 💗“ v Notionu (databáze Projects).
- **Cíl a styl:** české webové kvízy k přijímačkám pro Markétu. Každá učebnice nebo sbírka je samostatná záložka s tematickými sekcemi. Dávky nejvýše 50 otázek, každá se zdrojem (soubor a strana nebo číslo úlohy), vysvětlením a kontrolou duplicit. Vzhled ve stylu aplikace se zápisky [fyzio-zapisky](https://github.com/jameskaerem/fyzio-zapisky).

## Aktuální stav (25. 12. 2026, v2.117.0)

- Somatologie 630, biologie 900 (uzavřená), České Budějovice 683 (9 sekcí, zmapováno), LF MU 786 (317 fyzika, 330 chemie, 139 biologie; publikace Mornstein posouzená celá, od ID 770 i úlohy s odpovědí „žádná“), 2. LF UK 1 566 (600 fyzika, 391 chemie, 575 biologie; od ID 738 formát s více správnými odpověďmi, další ID 1567), Biologie člověka pro učitele (Machová) 981 (šestá záložka od v2.94.0, kniha posouzená celá, tištěné strany 18–256), Přehled chemie 450 (sedmá záložka, Vacík, ID 1–450) a Přehled fyziky 450 (osmá záložka, Svoboda, ID 451–900), obě knihy posouzené celé, společný uložený předmět `prehled`.
- PR #1–#59 jsou sloučené. Mapy pokrytí: [LF MU](work/MUNI-POKRYTI.md), [UK](work/UK-POKRYTI.md), [Machová](work/MACHOVA-POKRYTI.md), [Přehled chemie a fyziky](work/PREHLED-POKRYTI.md), [biologie](work/COVERAGE_AUDIT.md), [Budějovice](work/BUDEJOVICE.md).
- Samostatný HTML vzniká z `work/build.py`, šablony, stylů, JS a bank v JSON. Nasazuje se vygenerovaný `index.html`. Pravidla a kontrolní příkazy jsou v [CLAUDE.md](CLAUDE.md).
- Úložiště běží v prohlížeči. Záloha JSON přenáší chyby, tipy, opakování a rozpracovaná kola všech předmětů i sekcí.
- [Soupis originálů](work/SOURCES.json) eviduje 16 souborů. Originální PDF a ZIP jsou ve složce vlastníka („Webový Kvíz“ na jeho počítači), GitHub nese jen kód, vlastní otázky a evidenci pokrytí.

## Rozhodnutí (platí)

- UK a LF MU kopírují formát skutečné zkoušky: UK zaškrtávání s více správnými, LF MU pátá možnost E „žádná“. Úlohy s více nebo žádnou správnou se nepřeformulovávají; bez ověřitelného klíče smí chybět nejvýš asi 10 na učebnici.
- ID otázek, pořadí možností a klíče úložiště (`*-learning-v2`, `market-quiz-subject`, `*-section`, `quiz-theme`) se nemění.
- Druhé PDF MUNI je stejná publikace a samostatně se nepokrývá. Asi 60 překrývajících se otázek biologie UK zůstává jako varianty.
- Codex doplňuje otázky a audity, Claude design, drobné funkce a revize. Agent PR otevře i sloučí sám, pokud projdou kontroly.

## Zamítnuto (nezkoušet znovu)

- Obrázky obalů učebnic v záložkách.
- Převádění úloh s více správnými odpověďmi na jednu správnou.

## Další krok

- Chemie UK: úlohy s více správnými odpověďmi ověřit z PDF s tučným klíčem (na počítači vlastníka) a přidat od ID 1567.
- Machová: kniha posouzená celá, případné doplňky jen jako nové otázky od ID 982, OCR text je ve zdrojích projektu `zdroje-machova/machova-ocr.txt`.
- Přehled chemie a Přehled fyziky: obě knihy posouzené celé, případné doplňky jen jako nové otázky od ID 901, OCR texty obou knih jsou ve zdrojích projektu `zdroje-prehled/`.
- Nová učebnice = nová záložka a vlastní mapa pokrytí.
