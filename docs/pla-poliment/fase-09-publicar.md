# Fase 9 — Publicar

**Qui**: un de sol. **Depèn de**: 8, i **d'una decisió que cal prendre abans**.

- [x] Decidir on va cada meitat. Pere, el 30/11/2026 (§11.94): **el web a
      Vercel i l'API a Render**, sense el combustible oficial preparat.
- [x] El codi a punt, el 30/11/2026: `web/vercel.json` reenvia `/api` a Render
      i serveix les rutes d'Angular; `npm start` de l'API arrenca sense `.env`;
      i la §9 del README diu, camp per camp, com es publica cada meitat.
- [x] Les claus fora del que es publica: van al panell de Render. El CORS no
      cal, perquè el navegador només parla amb Vercel.
- [x] Publicar, el 30/11/2026: el web a https://ignislab-seven.vercel.app i
      l'API a https://ignislab-api.onrender.com, en el pla gratuït. Render va
      connectat per l'adreça pública del repositori i no es torna a publicar
      sol (§11.94).
- [x] Comprovar-ho publicat, el 30/11/2026: `/api/health` directe i a través
      de Vercel, amb les dues claus, i les deteccions al mapa. Pere hi ha
      fet una simulació sencera i ha comprovat que, amb Render adormit, la
      primera petició arriba bé.

A Vercel hi va bé el `web/`, que és estàtic. **L'API no hi encaixa tal com
és**: és un Fastify que viu, i a Vercel seria una funció que neix i mor a cada
petició. Perdria els tres caus en memòria —deteccions, taula de
disponibilitat, observacions—, el cau en disc del combustible
(`api/data/cache`) i el comptador que limita a dues preparacions alhora. A més,
els 21 MB de dades preparades no són al repositori.

Les tres sortides:

- **El web a Vercel i l'API en un servidor que viu** (Render, Fly, Railway,
  una màquina). És el que menys toca el codi: només canvia d'on penja `/api`.
- **Tot a Vercel**, amb l'API com a funcions: cal decidir on viuen les dades i
  què es fa amb els caus. Toca codi, i la memòria ho ha d'explicar.
- **Només el web**, amb les dades congelades per a la demostració. Barat, però
  deixa de ser una aplicació que respon.
