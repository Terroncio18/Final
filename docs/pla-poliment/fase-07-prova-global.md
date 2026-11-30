# Fase 7 — Prova global final

**Qui**: Pere. **Depèn de**: 3, 4, 5 i 6. **Acaba quan**: tot el que hi ha a
sota està marcat. És la porta de la fase 8.

- [x] El guió de la fase 2 passa sencer. Seients 1 a 3 el 25/11/2026; el 4,
      el 30/11 (§11.90).
- [x] La suite automàtica és verda. **469 proves** el 24/11/2026; **477** el
      25/11; **481** el 26/11.
- [x] El linter és verd, a les dues meitats.
- [x] Sonar no diu res nou. Passat el 26/11, el primer cop des de la §11.62:
      la porta va caure per un sol error de fiabilitat, `typescript:S7727` a
      `fire-spread.ts`, que passava `invalidWind` directament a `.some()`. La
      funció ja volia l'índex i la llista; ara la crida els hi dona a la vista.
      A la segona passada, **porta en verd**: 0 errors, 0 vulnerabilitats,
      0 avisos, 0 duplicació i 97,2 % de cobertura.
- [x] **El full de la revisió final**:
      [`revisio-final-e-full-per-a-la-fase-7.md`](revisio-final-e-full-per-a-la-fase-7.md).
      Tancat el 30/11/2026: tot vist menys l'1.5, el dia màxim a la mitjanit
      UTC, que només surt amb el panell obert travessant les 00:00 UTC; Pere
      el deixa com a limitació coneguda (§11.78). Eren catorze coses que existeixen a les proves i **que ningú no havia vist a la
      pantalla**: quatre estats del selector de dates, els botons de
      reintentar dels quatre passos, els estats de WebGL que les partícules es
      deixen, la geometria del 3D i dos casos del panell de combustible.

La primera cosa a jutjar d'aquell full: els avisos nous viuen **dins de
panells que s'obren clicant**. Si han de veure's des de fora, el botó de dalt
ho ha de dir, i això afegeix feina que ara mateix no està planificada.

## La passada del 25/11/2026

Feta per Claude amb Pere, al navegador de l'app (Claude in Chrome no
connectava). Portes en verd: 473 proves —336 de la web, 137 de l'API—, build,
`prettier` i lint a les dues meitats. Per fer fallar FIRMS no es va tocar ni
el codi ni el `.env`: un script fora del repositori, carregat amb
`node --import`, feia fallar les peticions a FIRMS segons un fitxer de
senyal. Les lectures de `/data/` del formulari es van fer fallar dins la
pàgina, sense reanomenar fitxers.

### Defectes

Amb les tres coses que demana el guió: com es reprodueix, què s'esperava i
què ha passat.

| #   | Com es reprodueix                                                                     | Què s'esperava                                                                   | Què ha passat                                                                                                                                                                                                   |
| --- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | API sense `FIRMS_MAP_KEY`; obrir el selector de dates                                 | «falta la clau FIRMS» i cap botó de reintentar (full, 1.1)                       | El botó de dalt ho diu bé, però el panell diu «No s'han pogut llegir les deteccions» i ensenya «Tornar-ho a provar». `top-bar/range-picker.html:24-26` no mira `missingKey()`                                   |
| 2   | Simulador a mar obert, `/simulador/ES53/ES532/ES_07061/@2.25,40.0`; obrir COMBUSTIBLE | Un avís que digui que allà no hi ha dada i que reintentar no servirà (full, 4.1) | «INCOMPLET», 84,9 % sense dades, cap avís i un botó «Torna a carregar». L'API retorna `warnings: []`: l'avís de la §11.84 només surt si el ràster no cobreix la caixa, i aquí la cobreix però el mar no té dada |
| 3   | `/simulacio/ES53/ES532/ES_99999` (o amb una província inexistent pel mig)             | Com a la regió i la província: ««…» no és cap codi de municipi»                  | «Municipi desconegut» i la invitació a marcar el centre. A `simulation/centre-step.html` li falta l'avís                                                                                                        |
| 4   | Portada a 375 px d'amplada                                                            | Es pot arribar al selector de dates i a «Crear Simulació»                        | Queden fora de la pantalla (x 420–555 i 583–710) i la pàgina no es desplaça. Al simulador la capçalera queda retallada per la dreta. El telèfon no cal (§11.89)                                                 |

### El que passa

- **Seient 1.** 15 deteccions sense tocar res; la llegenda quadra; els quatre
  presets escriuen el seu rang; Canàries 3 = API. La península en mostra
  2.899 de 4.131 perquè la caixa de FIRMS inclou el nord d'Àfrica i França
  (§2.31). El panell de detecció i el botó al simulador, bé.
- **Seient 2.** Els quatre nivells fins a Sóller; el `canvas` del mapa és el
  mateix a tots els passos. Cercador amb i sense accent, i un nom inexistent
  ho diu. Enllaç compartit i botó enrere fins a la portada.
- **Seient 3.** Ignicions (posar-ne tres, treure'n una); el foc va cap al SE
  amb vent del NO; 35,7 % de cel·les oficials a Sóller i 100 % estimat a
  Burgos, amb l'etiqueta; línia de temps; desar i carregar; «No hi arriba» i
  «T + 05:26» quan toca. Temps de càlcul: Sóller a 22 km/h ≈0,86 s; Burgos
  ≈0,25 s; **Sóller a 60 km/h amb dues contramesures ≈2,2–2,6 s**, per sobre
  del segon de la §11.36.
- **Seient 4.** Un escenari de la versió 99 es rebutja sencer; el de la 7 es
  carrega, avisa i ofereix desar-lo actualitzat. Domini de frontera amb
  Portugal: combustible complet a banda i banda.
- **Full, 1.1–1.4.** Sense resposta amb un reintentar que funciona de debò;
  dades velles amb «Llegides fa 10 min», que passa a «fa 11» en tornar a
  obrir; cobertura incompleta; i les dues alhora, amb dos avisos i un botó.
- **Full, 2.1.** Els quatre passos ensenyen el seu error i el botó el torna a
  llegir.
- **Full, 4.2.** A cavall de les vores de 0° i 42°, cap costura: la
  discontinuïtat a la vora (14,3 % i 6,7 %) és com la de les columnes i files
  veïnes (11,9 % i 7,8 %). Amb tessel·les senceres; el WorldCover retallat de
  la §11.81 no es va poder reproduir.
- **Full, §5.** a) 0–1427 m a Sóller, igual al formulari i al panell. b) «tot
  mar» als dos llocs. c) 7 m/h, NWCG 2021, l'enllaç és la taula; l'escenari de
  la versió 7 conserva els 40,2. d) El canvi de nom no ha trencat res.

Arreglats el mateix dia, tots quatre amb la seva prova (§11.87). El telèfon
no cal: és per a portàtil i ordinador (§11.89).

### Els judicis, contestats el 26/11/2026

Pere va triar les quatre recomanacions; el que es va decidir i per què és a la
§11.88. Set coses canvien la pantalla i tres es queden com són.

- [x] **El botó de dalt diu que les dades són velles o incompletes**, amb la
      marca «· velles» / «· incompletes» al costat de la xifra. Era la primera
      cosa del full de la revisió final.
- [x] **L'atribució comença plegada**: `compact: true` l'afegia oberta i
      tapava mig mapa entre 900 i 1.280 px.
- [x] **La línia de defensa i el disc es veuen**: filet fosc sota l'eix i sota
      la vora, punt al centre del disc, i el disc petit ja es pot clicar.
- [x] **Una adreça amb un rang impossible perd les dates** de la barra i el
      panell ho diu amb una línia.
- [x] **Els litres porten el punt dels milers** al total i a la capacitat de
      l'aeronau.
- [x] **L'Escape tanca el menú de capes.**
- [x] **«Tornar-ho a provar» té un sol estil** a les dues meitats.
- [x] **Els noms accessibles**: no era un defecte. El botó del selector, els
      enllaços de les regions i els tres lliscadors tenen nom, i els nou
      controls que només són icona porten `aria-label`. Prova nova que guarda
      els lliscadors.
- [x] **«Eivissa y Formentera»** es queda: és el nom oficial de NUTS.
- [x] **`/simulacio/ES99`** es queda dient que no és cap codi de regió: és
      millor que el guió, i el que es corregeix és el guió.

Comprovat el 26/11/2026: 481 proves —342 de la web, 139 de l'API— i les vuit
portes en verd.

### El que queda per a Pere

- [x] El rang impossible teclejant a mà: el 30/11/2026 els camps ja deixen
      escriure, i Pere va veure sortir els avisos del panell.
- [x] §3.1 (estats de WebGL que deixen les partícules) i §3.2 (geometria de
      les figures 3D): mirats a ull per Pere el 30/11/2026, es veuen bé.
- [x] Seient 4, passat per Claude el 30/11/2026 al navegador de l'app, sense
      tocar `api/data` ni l'API de Pere: una segona API al 3001 amb
      `FUEL_DATA_DIR` apuntant a una carpeta buida, i la web al 4201 amb
      `proxy.fuels.config.json`.
  - **Sense combustible preparat**: l'API diu «Cap conjunt de combustible
    oficial configurat: tot el mapa surt estimat a partir d'ESA WorldCover»;
    a Sóller, 0 cel·les oficials i 1.600 estimades. El panell diu ESTIMAT,
    amb l'avís, i la simulació calcula.
  - **Sense xarxa**: l'API aturada i les peticions tallades dins la pàgina
    (el navegador de l'app no té el mode offline). El que ja hi era segueix
    calculant; «En directe» diu «SENSE CONNEXIÓ» i que els valors són els
    manuals; el formulari diu «Avui · sense resposta» i «No s'ha pogut
    llegir l'elevació del domini», amb «Tornar-ho a provar».
  - **Finestra estreta**: 900 × 650 i 1.280 × 680, al simulador i a la
    portada. Cap desplaçament horitzontal ni res tallat. A 900 px el mapa del
    simulador queda estret, uns 330 px: si és prou, ho jutja Pere.
  - Tres coses vistes de passada, arreglades el mateix dia amb la seva prova
    (§11.90): l'etiqueta de dalt deia sempre «combustible cartografiat i
    estimat», fins i tot quan tot era estimat; sense xarxa, el mapa de fons
    quedava negre sense dir per què; i «Obrir la simulació» seguia actiu
    encara que l'elevació no s'hagués pogut llegir. Falta veure-les al
    navegador.
