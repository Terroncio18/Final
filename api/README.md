# IgnisLab — API

El servidor: **Fastify 5** amb TypeScript. Fa d'intermediari entre la web i
quatre fonts —NASA FIRMS, AEMET, IPMA i la cartografia de combustible— perquè
**les claus no arribin mai al navegador**.

Per a **instal·lar el projecte sencer des de zero** mira el
[`README.md` de l'arrel](../README.md). Aquest fitxer només explica aquesta
meitat, suposant que ja hi ha `node_modules`.

## Ordres

Totes es llancen des d'aquesta carpeta.

| Ordre                    | Què fa                                                                      |
| ------------------------ | --------------------------------------------------------------------------- |
| `npm run build`          | Compila `src/` a `dist/`                                                    |
| `npm start`              | Engega `dist/server.js`: **cal compilar abans**                             |
| `npm run dev`            | Compila en mode vigilància i reengega el servidor a cada canvi              |
| `npm test`               | Les proves de `tests/`, sense xarxa ni claus                                |
| `npm run test:coverage`  | La cobertura de les proves                                                  |
| `npm run lint`           | ESLint                                                                      |
| `npm run format:check`   | Prettier, sense tocar res                                                   |
| `npm run fuels:prepare`  | Importa un conjunt: un fitxer (`--input=`) o una regió MITECO (`--region=`) |
| `npm run fuels:official` | Baixa i prepara els conjunts oficials                                       |
| `npm run fuels:verify`   | Les proves d'`integration/`: llegeixen les dades preparades i la xarxa      |

Escolta a `127.0.0.1:3000`. És IPv4 a posta: a Windows, `localhost` pot ser
`::1`, i el proxy de la web va a l'IPv4.

## El `.env`

`npm start` i `npm run dev` llegeixen les variables d'un `.env` en aquesta
carpeta si n'hi ha, i si no, de l'entorn: és el que fa Render, on les claus
van al panell. Per treballar a la teva màquina, copia `.env.example` a `.env`
i posa-hi les claus.

| Variable        | Per a què                                       | Si falta                                                    |
| --------------- | ----------------------------------------------- | ----------------------------------------------------------- |
| `FIRMS_MAP_KEY` | Les deteccions de focs actius                   | `/api/hotspots` respon 503 amb `reason: missing-key`        |
| `AEMET_API_KEY` | La meteorologia en directe d'Espanya            | `/api/weather?country=ES` respon 502; Portugal no la demana |
| `FUEL_DATA_DIR` | On són les dades preparades i la cau de dominis | `data/fuels`, relatiu a la carpeta des d'on s'engega        |
| `PORT`, `HOST`  | On escolta                                      | `3000` i `127.0.0.1`                                        |

Les dues claus són gratuïtes; on es demanen, a l'arrel i a `.env.example`.

## Les quatre rutes

**`GET /api/hotspots?from=AAAA-MM-DD&to=AAAA-MM-DD`**, o `?days=N`. Les
deteccions de FIRMS en GeoJSON, de tres satèl·lits VIIRS i de dues àrees, la
península amb les Balears i les Canàries. Combina el temps quasi real (NRT)
amb l'històric reprocessat (SP) segons el que FIRMS diu que té. Com a molt
31 dies, i res del futur. Les dades viuen 10 minuts a la memòria, i només un
minut si alguna àrea no ha respost. Si FIRMS cau i hi ha una resposta
desada, la serveix vella abans que fallar. Les capçaleres `x-` diuen el rang
resolt, les fonts, si és parcial, l'edat i si és vella.

**`GET /api/weather?country=ES|PT&lon=…&lat=…`**. L'observació de l'estació
amb dades més propera: AEMET a Espanya i IPMA a Portugal. Cada país es
demana sencer i es reaprofita 20 minuts; si el servei cau, es fa servir
l'última resposta i es diu `stale: true`.

**`GET /api/fuels?bbox=oest,sud,est,nord&size=N`**. El model de combustible
Anderson 13 de cada cel·la, de 16 a 1.024 cel·les de costat. Primer els
conjunts oficials preparats; on no n'hi ha, una estimació a partir d'ESA
WorldCover 2021, que es llegeix **per xarxa**. La resposta diu quantes
cel·les són oficials, estimades o desconegudes, d'on surt cada una, i els
avisos. Cada domini es desa comprimit a la cau, que guarda els 96 més
recents. Respon 503 si ja en prepara dos, i 502 si no pot llegir res.

**`GET /api/health`**. Si hi ha les dues claus, quins períodes té FIRMS de
cada font, i què hi ha a la memòria cau de deteccions.

## Les dades preparades

`data/fuels/` **no és al repositori**: són uns 21 MB que es fan amb les
ordres `fuels:`. Dins hi ha:

- `datasets/`: un directori per conjunt oficial, amb el seu `manifest.json`
  —font, data, atribució i prioritat— i les tessel·les de 512 × 512.
- `cache/`: els dominis ja calculats, en `.json.gz`. Es pot esborrar sense
  por: es torna a omplir.

Sense `datasets/`, tot surt estimat i la resposta ho avisa. Les fonts
oficials, amb l'adreça de cada una, són a `scripts/official-fuel-sources.mjs`.

## Què hi ha a `src/`

| Fitxer                          | Què fa                                                             |
| ------------------------------- | ------------------------------------------------------------------ |
| `server.ts`                     | Engega el servidor; res més, perquè les proves no obrin cap port   |
| `app.ts`                        | Les rutes de deteccions, meteorologia i salut                      |
| `config.ts`                     | Ports, claus, adreces de les fonts, àrees i límits                 |
| `firms.ts`                      | Les peticions a FIRMS: finestres de 5 dies, NRT i SP, i el CSV     |
| `hotspot-cache.ts`              | La memòria cau de deteccions, amb un màxim de 32 rangs             |
| `weather.ts`, `weather-data.ts` | AEMET i IPMA: les peticions i la lectura de les respostes          |
| `fuel-routes.ts`                | La ruta del combustible i els seus errors                          |
| `fuels.ts`                      | Combina conjunts oficials i WorldCover en la graella d'un domini   |
| `fuel-grid.ts`                  | La graella: validació, tessel·les i la taula WorldCover → Anderson |
| `fuel-raster.ts`                | La lectura dels ràsters, amb les seves projeccions                 |
| `fuel-cache.ts`                 | Escriu la cau de dominis sense deixar fitxers a mitges             |
| `read-json.ts`, `json-value.ts` | Llegir JSON de fora sense fiar-se'n                                |

`scripts/` té els preparadors de combustible, que no formen part del
servidor.

## Les proves

- **`tests/`**, amb `npm test`. Llegeixen `src/` i no `dist/`: així la
  cobertura diu quina línia nostra no es prova. Les
  rutes es proven amb `app.inject()` i la xarxa és simulada, de manera que
  no cal cap clau.
- **`integration/`**, amb `npm run fuels:verify`. Van a la xarxa de debò i
  necessiten les dades preparades: no formen part de `npm test`.
