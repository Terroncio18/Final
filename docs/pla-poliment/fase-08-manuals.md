# Fase 8 — Manuals i README

**Qui**: es pot partir, un manual cadascú. **Depèn de**: 7 per a les captures;
els esborranys es poden començar abans. **Acaba quan**: els tres documents són
al repositori i la 12.18 està tancada.

- [x] **Manual d'usuari** (12.18): `MANUAL.md` a l'arrel, amb vuit captures
      a `manual/`, escrit el 30/11/2026. Pere el vol com a manual d'ús, detallat
      i concís: què fa cada pantalla i cada eina, i com es fa servir. Les
      hipòtesis del model **no hi van** (§11.93); el descàrrec d'emergències,
      sí, en una línia.
- [x] **Manual d'instal·lació**: les claus d'AEMET i FIRMS, les dades
      preparades de combustible —21 MB que no són al repositori—, les ordres
      de les dues meitats, i què cal per a publicar-ho. **És el README de
      l'arrel**, decidit per Pere el 30/11/2026 (§11.91): ja ho deia tot menys
      on es publica cada meitat, i dues còpies es desfarien a la primera. La
      part de publicar s'hi afegeix a la fase 9, quan hi hagi la decisió.
- [x] **README a l'arrel**, escrit el 24/11/2026: la guia d'instal·lació
      sencera. Les versions de Node que l'Angular 22 exigeix de debò
      —`^22.22.3 || ^24.15.0 || >=26.0.0`, tretes del seu propi
      `package.json`—, les dues claus gratuïtes i on es demanen, què porta el
      repositori i què no, les dues terminals i el proxy, **què funciona sense
      cada clau**, i deu problemes amb la seva sortida. Comprovat que diu la
      veritat: `npm install` **no** falla per la versió de Node, només avisa;
      `curl` al PowerShell és un àlies que no ensenya el JSON pelat; i l'espai
      és 65 MB entregats més 520 MB de dependències, mesurat.

- [x] **`web/README.md`**, escrit el 24/11/2026. Era la plantilla de l'Angular
      CLI —`ng generate component`, i un `ng e2e` que aquí no existeix—, i
      contradeia el de l'arrel. Ara explica només aquesta meitat: les ordres
      de debò, que l'API ha d'estar engegada i per què, el mapa de `src/app/`,
      i les dues bateries de proves amb el parany de la directiva
      `// @vitest-environment jsdom`. La instal·lació no es repeteix: enllaça
      el de l'arrel.

- [x] **`api/README.md`**, escrit el 30/11/2026 sobre l'esquema que Pere va
      aprovar. Com el de `web/`, només explica la seva meitat i enllaça
      l'arrel per a instal·lar: les ordres, el `.env` i per què `npm start`
      no arrenca sense ell —Node s'atura si el fitxer no hi és, comprovat—,
      què passa quan falta cada variable, les quatre rutes amb d'on surt cada
      dada i quant es desa, què hi ha a `data/fuels/`, el mapa de `src/` i
      les dues bateries de proves.
