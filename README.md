# Budgetbeheer

Een eenvoudige webapp voor persoonlijk budgetbeheer, volledig in het Nederlands en in euro.

- Inkomsten, uitgaven en terugbetalingen invoeren, bewerken en verwijderen
- Terugkerende transacties (wekelijks of maandelijks)
- Week-, maand- en jaaroverzicht met grafieken
- Maandbudget per categorie met voortgangsbalk
- CSV-export en -import, en een JSON-back-up
- Synchroniseren tussen toestellen met een geheime code of QR-code (versleuteld)
- Installeerbaar als app en werkt ook zonder internet

## Gegevens

Alles wordt bewaard in de browser van het toestel (`localStorage`). Zonder synchroniseren gaat er niets
naar een server en worden gegevens **niet** gedeeld tussen toestellen. Maak regelmatig een back-up.

## Synchroniseren tussen toestellen

Werkt zoals in Voorraadbeheer:

1. Op je eerste toestel: **Instellingen → Synchroniseren → Nieuwe code maken**. Met **Code tonen** zie je de code en de QR-code.
2. Op het andere toestel: **Instellingen → Synchroniseren → Code invoeren**. Typ de code, of tik op
   **QR-code scannen** en richt de camera op de QR-code. Je kunt de QR-code ook met de gewone camera van
   je gsm scannen: dan opent de app met de code al ingevuld.
3. Kies of je de gegevens op dat toestel wilt **vervangen** of **samenvoegen**.

Daarna gaan wijzigingen vanzelf over (bij elke wijziging, en elke 45 seconden zolang de app open is).
Het groene bolletje bij *Instellingen* betekent dat synchroniseren aan staat; oranje betekent dat er iets misliep.

Alles wordt op het toestel versleuteld (AES-256) met een sleutel die van de code is afgeleid; de server
bewaart alleen onleesbare bytes. Budgetbeheer gebruikt dezelfde synchronisatieserver (Cloudflare Worker)
als Voorraadbeheer, maar in eigen, gescheiden ruimtes. Het adres staat in `sync-adres.js`; laat je het leeg,
dan kun je het in de app zelf invullen.

## Online zetten met GitHub Pages

1. Maak een nieuwe repository op GitHub, bijvoorbeeld `budgetbeheer`.
2. Upload alle bestanden uit deze map (ook de iconen en het bestand `.nojekyll`) naar de hoofdmap van de repository.
3. Ga naar **Settings → Pages**, kies bij *Source* **Deploy from a branch**, selecteer de branch `main` en de map `/ (root)`, en klik op **Save**.
4. Na een minuutje staat de app op `https://<gebruikersnaam>.github.io/budgetbeheer/`.

## Installeren als app

Open de link en kies:

- **Chrome / Edge (computer):** het installatie-icoon in de adresbalk, of het menu → *App installeren*
- **Android (Chrome):** menu ⋮ → *App installeren* of *Toevoegen aan startscherm*
- **iPhone / iPad (Safari):** deelknop → *Zet op beginscherm*

## Bijwerken

Pas je bestanden aan, verhoog dan `VERSION` in `sw.js` (bv. `budgetbeheer-v6`), zodat
geïnstalleerde apps de nieuwe versie ophalen.

## Bestanden

| Bestand | Doel |
|---|---|
| `index.html` | De volledige app (HTML, CSS en JavaScript) |
| `manifest.webmanifest` | Naam, kleuren en iconen voor installatie als app |
| `sw.js` | Service worker voor offline gebruik |
| `sync-adres.js` | Adres van de synchronisatieserver |
| `vendor/qrcode.js`, `vendor/jsQR.js` | QR-codes maken en scannen |
| `icon-*.png`, `icon.svg` | App-iconen |
| `.nojekyll` | Zorgt dat GitHub Pages de bestanden ongewijzigd serveert |
