# Bitàcola — índex

Les decisions del projecte, **una per fitxer**. El fitxer d'una decisió és
`<fase>/<número>-*.md`: la 11.43 és `fase-2/11.43-*.md`, i un glob hi arriba
sense haver de mirar el nom sencer. Per a respondre una pregunta, obre només
el fitxer que toca; cap d'aquests fitxers no passa de 150 línies.

**Els números no es renumeren mai**: el codi els cita als comentaris (§2.29,
§3.4) i la fase 2 comença al §10 perquè cap referència no sigui ambigua.

Si hi afegeixes una decisió: fitxer nou amb el número següent i una línia aquí.

## Fase 1 — el mapa i el formulari · `fase-1/`

Tancada el 5 de novembre de 2026. La portada de focus actius, el formulari de
quatre nivells fins al punt d'ignició, el domini i l'elevació llegida al
navegador. Context: `0-portada.md` i `1-abast.md`.

- **2.1** Arquitectura
- **2.2** Visor cartogràfic
- **2.3** Framework del frontend
- **2.4** Relació entre Angular i MapLibre
- **2.5** Domini de simulació
- **2.6** Cartografia base i relleu
- **2.7** Límits administratius
- **2.8** Enquadraments
- **2.9** La portada és el mapa de focus actius, i és fixa
- **2.10** L'altre camí és un botó de simulació nova
- **2.11** Navegació per rutes
- **2.12** Llenguatge i marc del backend
- **2.13** Com es demanen les deteccions
- **2.14** Finestra temporal d'un dia
- **2.15** Memòria cau de deu minuts, i dades velles abans que un mapa buit
- **2.16** Una marca per detecció, i el FRP mana
- **2.17** La potència es presenta per trams, i no es diu què crema
- **2.18** La jerarquia és única i la donen els NUTS
- **2.19** La jerarquia viatja a la URL, i amb codis
- **2.20** El mapa viu per sobre de les rutes
- **2.21** Durant el formulari, els focus s'apaguen
- **2.22** La regió es ressalta en assenyalar-la, i no parpelleja
- **2.23** Les províncies arriben quan calen, no amb la portada
- **2.24** La marca ve d'un conjunt d'icones publicat
- **2.25** Els municipis: un fitxer per província, i a Portugal freguesies
- **2.26** El punt d'ignició viu a la URL
- **2.27** El domini es dibuixa, i són tres números lligats
- **2.28** L'elevació es llegeix al navegador
- **2.29** Un sol nivell de vores a la vegada, en baixar i en pujar
- **2.30** Un cercador de municipis, i per nom i no per codi postal
- **2.31** Les deteccions tenen dates, i la portada les deixa triar
- **2.32** La caixa que es demana a FIRMS no és l'àmbit d'estudi
- **2.33** La portada porta llegenda, i la detecció oberta es marca
- **2.34** Amb moltes deteccions, les marques s'encongeixen
- **2.35** Amb més d'un dia a la pantalla, el color diu la data

Pendents obertes, a `3-decisions-pendents.md` (tres van passar a la fase 2):

- **3.2** Model digital d'elevacions
- **3.3** Polígons sense model de combustible
- **3.4** Com anomenar la jerarquia a Portugal
- **3.6** Terreny 3D a la vista de simulació
- **3.7** Què és «un focus» en clicar
- **3.11** La llengua dels noms de regió

I, al costat: `4-troballes-tecniques.md` —el que es va trobar provant—,
`5-fonts-de-dades.md`, `6-recursos-de-tercers-i-llicencies.md` i
`7-canvis-de-rumb.md`.

## Fase 2 — el simulador i la vista 3D · `fase-2/`

Oberta. El sandbox 3D, el model de propagació, les contramesures, les brigades
i els mitjans aeris, i la qualitat del codi. Context: `0-portada.md` i
`10-abast.md`.

- **11.1** Els tallafocs construïts no entren, i el motiu és la cobertura
- **11.2** La vista 3D és el terreny de MapLibre, i no un segon motor
- **11.3** Al relleu es gira, i només es gira
- **11.4** El simulador és una pantalla, amb ruta pròpia i pestanya pròpia
- **11.5** El terreny porta noms, i els noms surten d'un fitxer per província
- **11.6** Corbes de nivell, tretes del relleu que ja hi és
- **11.7** El simulador és una consola, i la referència és el prototip FireCast
- **11.8** El mapa del simulador és només el domini
- **11.9** El relleu del sandbox s'il·lumina, i la muntanya no s'infla
- **11.10** Al sandbox es desplaça i s'hi fa zoom, fins a la paret
- **11.11** El darrer pas del formulari tria el centre, no on comença el foc
- **11.12** El sandbox diu el terreny que ensenya
- **11.13** La pendent és una capa, en cinc trams i en violeta
- **11.14** Repàs del sandbox: l'agulla del vent i els botons de zoom
- **11.15** L'eina d'ignició posa focus, i el focus és una marca dreta
- **11.16** Les ignicions viatgen a la URL, en un paràmetre
- **11.17** La columna de configuració, sencera: què hi haurà i què no es tria
- **11.18** La meteorologia en directe: l'estació més propera, i prou
- **11.19** El primer simulacre: Rothermel sobre combustible suposat
- **11.20** El foc es veu com un foc: brasa a terra, flames i fum a l'aire
- **11.21** El combustible és de cada cel·la: cartografia oficial on n'hi ha, coberta del sòl on no
- **11.22** El terra del foc es pinta a la GPU, i porta la previsió a +1, +3 i +6 hores
- **11.23** La direcció del vent és una brúixola que es gira
- **11.24** Les seccions de la configuració es pleguen
- **11.25** La columna d'anàlisi es plega, es tria, i diu com es comporta el front
- **11.26** Els escenaris són fitxers de text, i la reproducció va més a poc a poc
- **11.27** Les contramesures canvien la velocitat, no el combustible
- **11.28** Les contramesures es despleguen amb el foc en marxa
- **11.29** El vent pot canviar durant la simulació
- **11.30** Focus secundaris per brases, opcionals i reproduïbles
- **11.31** Les contramesures es tornen físiques: litres i combustible retirat
- **11.32** Un escenari és una entrada de fora, i es llegeix com a tal
- **11.33** Un escenari antic s'actualitza, no es perd
- **11.34** La pantalla no explica: ho farà el manual d'usuari
- **11.35** Les flames fan la mida de la intensitat, i un front aturat no en té
- **11.36** Cada contramesura costa el que fa, i no tota la graella
- **11.37** Una brúixola que només indica
- **11.38** Decidir al passat esborra les mesures posteriors, amb avís
- **11.39** Una contramesura es configura en un modal i es posa amb el ratolí
- **11.40** Les descàrregues fetes s'aparten, i les brigades apaguen les restes
- **11.41** Parcs, punts d'aigua i aeròdroms al mapa, de la font oficial on n'hi ha
- **11.42** Les brigades arriben, són tantes i fan tants metres per hora
- **11.43** Qui treballa es veu: la brigada al cap de la línia, l'aeronau anant i tornant
- **11.44** L'interval entre passades surt d'on carrega l'aeronau
- **11.45** Els punts d'aigua oficials, preparats i servits per la nostra API
- **11.46** Llacs i embassaments de tot Espanya, de l'IGN, per la nostra API
- **11.47** Els parcs de bombers d'OpenStreetMap, també per la nostra API
- **11.48** Els llacs es veuen al mapa
- **11.49** Més simple: fora les marques i la tria del lloc de càrrega
- **11.50** Els agents són figures 3D, i les aeronaus fan la passada de veritat
- **11.51** Les figures es veien negres i a trossos
- **11.52** L'escaquer groc i negre de les figures: precisió, no llum
- **11.53** Una detecció obre el simulador
- **11.54** La cobertura de les proves es mesura
- **11.55** SonarQube Cloud llegeix el que les proves mesuren
- **11.56** La bitàcola és un fitxer per decisió
- **11.57** Els avisos de Sonar, a zero
- **11.58** L'API es prova, i la cobertura es mesura sobre el TypeScript
- **11.59** El combustible es prova amb un ràster de mentida
- **11.60** El servidor es parteix en dos per a poder preguntar-li
- **11.61** Un dia que no existeix i una hora que no era
- **11.62** La interfície també es prova, i la porta es posa verda
- **11.63** El linter entra, i el que no deixa passar
- **11.64** El combustible oficial surt de Balears
- **11.65** El codi mort es retira amb prudència
- **11.66** Fora el punt de càrrega antic i els pintors que no es feien servir
- **11.67** Les dades de municipis es publiquen amb precisió útil
- **11.69** El benchmark de `spreadRun` i el split de `simulator-view`
- **11.70** El codi es queda sense comentaris
- **11.71** L'API entra al full d'estil: linter, Prettier i `JsonValue`
- **11.72** Cau l'última excepció del linter; els comentaris, revisats
  fitxer per fitxer

- **11.73** Les cinc funcions es divideixen i la meteorologia es valida
- **11.74** La revisió de qualitat es reparteix i es corregeix
- **11.75** La segona revisió arriba a 91 i es commiteja
- **11.76** El canal amb Codex passa a ser una carpeta
- **11.77** L'avaluació es reparteix i la meitat de Claude s'arregla
- **11.78** Els sis defectes de l'avaluació es reparteixen i cauen
- **11.79** La cobertura incompleta i les dades velles es diuen
- **11.80** La fase 0 es tanca amb cinc regles més
- **11.81** La revisió creuada troba el que cadascú no veia
- **11.82** La repetició cau en dues tandes
- **11.83** El testimoni i la deduplicació tenen nom
- **11.84** L'últim defecte cau i el projecte s'explica
- **11.85** La tira d'`if`s dels dos parsers
- **11.86** Les setze pendents no eren setze decisions
- **11.87** La prova global troba quatre defectes, i cauen
- **11.88** Els judicis de la fase 7 es resolen, i set canvien la pantalla
- **11.89** IgnisLab és per a portàtil i ordinador
- **11.90** El seient 4, i tres coses que callaven
- **11.91** El manual d'instal·lació és el README
- **11.92** Què s'entrega
- **11.93** El manual d'usuari és un manual d'ús
- **11.94** El web a Vercel i l'API a Render
- **11.95** L'últim escàner de Sonar

El **12 es va tancar el 24/11/2026** (§11.86): de les setze que semblaven
obertes, tretze es van resoldre i tres no ho eren del tot. A
`12-decisions-pendents.md`, amb les resoltes ratllades i el que es plantejava
intacte. **Les que queden:**

- **12.1** Model digital d'elevacions — esperant la mesura A/B del GLO-30
- **12.18** El manual d'usuari — és l'entrega de la fase 8
- **12.25** (c) i (d) — el contrafoc amb arribada, i les passades cancel·lades:
  canvien el foc calculat i tenen el contracte per acordar

I, al costat: `13-troballes-tecniques.md` —set coses que només es veuen
provant: què drapeja MapLibre, per què el foc sortia tallat, per què les
proves del model no corren amb el _builder_ d'Angular— i `14-fonts-de-dades.md`.
