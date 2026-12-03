// Adres van de synchronisatieserver (dezelfde Cloudflare Worker als Voorraadbeheer, zie README.md → "Synchroniseren").
// De server bewaart alleen versleutelde pakketten; Budgetbeheer gebruikt eigen, gescheiden "ruimtes".
// Leeg laten: dan kun je het adres in de app zelf invullen.
window.BUDGET_SYNC_ADRES = 'https://voorraad-sync.chug-erratic-roman.workers.dev';
