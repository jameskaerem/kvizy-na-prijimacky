# Biologie člověka pro učitele (J. Machová) — mapa pokrytí

Kvíz v šesté záložce „Pro učitele“. Úložiště `machova-learning-v2`, volba kapitoly `machova-section`, sekce podle kapitol knihy a „Všechny otázky“. Generátory dávek `create_machova_*.py` (funkce `build_book` v `batch_tools.py`), banky `machova-*.json`, začlenění do aplikace `machova_integration.py`.

## Zdroj (zdroje projektu, mimo GitHub)

| Soubor | Publikace | Rozsah | Poznámka |
|---|---|---|---|
| `Biologie-c-love-ka-pro-uc-itele-Jitka-Machova.pdf` (SHA-256 v [SOURCES.json](SOURCES.json)) | Jitka Machová: *Biologie člověka pro učitele*, Univerzita Karlova v Praze, Nakladatelství Karolinum | 234 stran PDF, tištěné strany 18–256 (úvodní strany 1–17 ve skenu chybějí) | Sken bez textové vrstvy. Text přečten přes OCR (tesseract, čeština), kopie OCR je ve zdrojích projektu `zdroje-machova/machova-ocr.txt`. Kniha je výklad bez testových úloh a bez klíče, otázky jsou vlastní. |

Tištěná strana se od strany PDF liší o 16 až 22 (vložené obrazové strany). Odkaz u otázky uvádí kapitolu a tištěnou stranu.

## Sekce kvízu a kapitoly knihy

| Klíč sekce | Název v kvízu | Kapitoly knihy | Tištěné strany | Stav |
|---|---|---|---|---|
| `zaklady` | Systém, buňka a tkáně | Systémový přístup, systém a prostředí, znaky života | 18–19 | 1–6 |
| Systém, buňka a tkáně | Základy cytologie, mitóza, meióza | 22–23 | 7–9 |
| Systém, buňka a tkáně | Tkáň výstelková | 26 | 10–14 |
| Systém, buňka a tkáně | Tkáň pojivová, chrupavka, tkáň kostní | 26–28 | 15–22 |
| Systém, buňka a tkáně | Tkáně svalové | 29 | 23–24 |
| Systém, buňka a tkáně | Tkáň nervová, synapse, neuroglie | 29–30 | 25–30 |
| Systém, buňka a tkáně | Obecná fyziologie svalové a nervové tkáně, tělní tekutiny | 31–32 | 31–32 |
| Kostra a svaly | Organismus jako celek, soustava kosterní | 34–37 | 33–39 |
| Kostra a svaly | Páteř, hrudník | 38–39 | 40–45 |
| Kostra a svaly | Kostra hlavy | 40–41 | 46–50 |

Vyřazené kandidáty této dávky (poznatek už testuje jiná záložka): biocenóza (LF MU 489), největší buňka vajíčko (LF MU 41), centriol při dělení (UK 770, 803), metafáze (UK 772), telofáze (UK 774, ČB 300), kolagenní vlákna tuhého vaziva (SOM 51), regenerace chrupavky (SOM 72), sodíko-draslíková pumpa (BIO 409), růst kosti do tloušťky z okostice (SOM 81, BIO 26), kostní dřeň jako velký orgán (SOM 151), krvetvorba v plochých kostech dospělého (ČB 621), pánevní kost ze tří kostí (BIO 45, ČB 88), nejpohyblivější kloub ramenní (ČB 41, SOM 91), nosič bez těla (BIO 35, ČB 43), otáčení hlavy mezi nosičem a čepovcem (BIO 36, ČB 327), fylogeneze a ontogeneze (BIO 752), zpětná vazba (BIO 4), repolarizace (BIO 427). Bez duplicity, ale vynechané pro nízkou studijní hodnotu nebo sporné znění: hierarchie buňka–jedinec, velikost červené krvinky, tvar bílých krvinek, dělení krvetvorných buněk (spojené se zastaralým tvrzením o neuronech), délka buněk hladké svaloviny, Schwannovy buňky (překryv s otázkou o oligodendroglii), vitamin D a parathormon.

## Otevřené případy

- Tištěné strany 42–256 čekají na další dávky (od ID 51).
