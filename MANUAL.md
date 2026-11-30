# IgnisLab — Manual d'usuari

IgnisLab mostra els focs actius detectats per satèl·lit a la Península, les
Balears i les Canàries, i simula com es propagaria un incendi sobre el terreny
real d'un punt qualsevol, amb vent, combustible i mitjans d'extinció.

**És un simulador per a formació i estudi. No serveix per prendre decisions
d'emergència.**

Es fa servir en un ordinador o un portàtil, amb un navegador que tingui WebGL2
(qualsevol Chrome, Edge o Firefox recents). Per instal·lar-lo i engegar-lo,
mira el [`README.md`](README.md).

## 1. La portada: els focs actius

![La portada amb les deteccions d'avui](manual/01-portada.jpg)

Cada punt del mapa és **una detecció de satèl·lit**, no un incendi: un mateix
foc en pot donar diverses. La mida i el color diuen la **potència radiativa**
(FRP), en megawatts; la llegenda de dalt a l'esquerra en dona l'escala.

A la barra de dalt:

- **Península i Balears** / **Illes Canàries** canvia la zona del mapa.
- **El botó de les dates** diu quin període es mostra i quantes deteccions hi
  ha. Obre el selector.
- **Crear Simulació** obre el formulari per triar on simular (§2).

### Triar les dates

![El selector de dates](manual/02-dates.jpg)

- **Darrers dies**: Avui, 3, 7 o 30 dies, d'un clic.
- **Dates concretes**: escriu o tria _Des de_ i _Fins a_ i prem **Veure
  aquestes dates**. Com a molt 31 dies de cop, i cap data futura; si el rang
  no és vàlid, el selector diu per què i no l'aplica.

Si alguna cosa no ha anat bé, el botó ho marca al costat de la xifra i el
selector ho explica:

| Ho diu                  | Què vol dir                                                        |
| ----------------------- | ------------------------------------------------------------------ |
| **sense resposta**      | No s'han pogut llegir les deteccions. Hi ha **Tornar-ho a provar** |
| **falta la clau FIRMS** | El servidor no té la clau; reintentar no ho arreglaria             |
| **· velles**            | Es mostra l'última lectura bona, i se'n diu l'edat                 |
| **· incompletes**       | Alguna font no ha respost: hi pot haver focs que no es vegin       |

### Una detecció

![El panell d'una detecció](manual/03-deteccio.jpg)

Fes clic en un punt per veure'n la potència, el moment de l'observació, el
satèl·lit, la confiança, si era de dia o de nit i les coordenades.
**Crear-hi una simulació** obre el simulador en una pestanya nova, amb el
domini centrat en aquell punt i la ignició ja posada.

## 2. Crear una simulació

El formulari té tres passos i el centre, al panell de la dreta:

1. **Regió**: la comunitat autònoma d'Espanya o la regió de Portugal.
2. **Província o illa.**
3. **Municipi.** El camp **Cerca un municipi** busca per nom a qualsevol
   regió, amb accents o sense, i porta directament al municipi.
4. **Centre de la simulació**: fes clic al mapa on vulguis centrar-la.

![El pas del centre, amb el domini dibuixat](manual/04-centre.jpg)

El simulador treballa en un **quadrat de 30,7 × 30,7 km** al voltant d'aquest
centre, dividit en cel·les de 30 m. El quadrat no segueix el límit del
municipi: el foc tampoc no el segueix. El panell en dona l'altitud, el pendent
i un relleu en miniatura. Torna a fer clic al mapa per moure el centre.

**Obrir la simulació** obre el simulador en una pestanya nova. Si l'elevació
no s'ha pogut llegir, el botó queda apagat i hi ha **Tornar-ho a provar**.

L'adreça de cada pas es pot copiar i compartir: torna a obrir exactament el
mateix lloc. **← Nivell anterior** i el botó enrere del navegador tornen un pas
enrere.

## 3. El simulador

![El simulador amb un foc calculat](manual/05-simulador.jpg)

Tres columnes: a l'esquerra, **Configuració**; al mig, **el mapa** i la
línia de temps; a la dreta, **Anàlisi**. L'etiqueta de dalt diu d'on surt el
combustible del domini.

El flux de treball és:

1. Ajustar la meteorologia.
2. Posar una o més ignicions.
3. Opcionalment, activar les brases i planificar contramesures.
4. **Iniciar simulació**, i recórrer el resultat amb la línia de temps.

### 3.1 Configuració

**Àrea d'estudi.** El municipi, la mida del domini, l'altitud i els pendents.

**Meteorologia.** Dos modes:

- **Manual** (per defecte): la rosa dels vents —arrossega-la per triar d'on
  ve el vent—, la velocitat del vent (0–60 km/h), la humitat relativa
  (10–90 %) i la temperatura (10–45 °C).
- **En directe**: llegeix l'estació d'AEMET (Espanya) o de l'IPMA (Portugal)
  més propera amb dades, i en diu el nom, la distància al centre i l'hora de
  l'observació. Abans de calcular, els valors no es poden tocar;
  **Actualitzar** torna a llegir l'estació.

**Combustible.** De quin tipus de vegetació és cada cel·la (13 models
d'Anderson). L'etiqueta diu d'on surt:

| Etiqueta         | Vol dir                                                     |
| ---------------- | ----------------------------------------------------------- |
| **CARTOGRAFIAT** | Tot el domini surt d'una cartografia oficial de combustible |
| **ESTIMAT**      | Tot es dedueix de la cobertura del sòl d'ESA WorldCover     |
| **MIXT**         | Una part de cada                                            |
| **INCOMPLET**    | Hi ha cel·les sense dada; **Torna a carregar** ho reintenta |

Desplegat, mostra el percentatge de cada origen, els models presents i les
fonts amb la seva atribució.

**Escenaris.** Desa la simulació en un fitxer de text i la torna a obrir més
tard: el lloc, les ignicions, la meteorologia, els canvis de vent, les
contramesures i les brases. Posa-hi un nom, prem **Desar**, i **Carregar** per
obrir-ne un. Si el fitxer és d'una versió anterior, es carrega, s'avisa i
s'ofereix **Desar actualitzat**.

**Eines d'ignició.** Prem **Punt d'ignició** i fes clic al terreny, dins del
domini, tantes vegades com focus vulguis. Cada ignició surt a la llista amb
coordenades, altitud i pendent; la **×** la treu, i **Treure-les totes** les
buida. Les ignicions queden a l'adreça de la pàgina.

**Focus secundaris per brases.** **Activar transport de brases** fa que el
foc pugui saltar i encendre focus nous davant del front. La **llavor
aleatòria** fa el resultat repetible: amb la mateixa llavor, els mateixos
salts. Després de calcular, la llista diu quants focus secundaris hi ha, quan
i a quina distància.

**Contramesures.** Vegeu §3.2.

### 3.2 Contramesures

![Els paràmetres d'una línia de defensa](manual/06-parametres.jpg)

Tria una eina: s'obre una finestra amb els seus paràmetres, que pots canviar
o deixar com estan (**Restablir** torna als de per defecte). Prem **Aplicar**
i dibuixa-la al mapa:

- **Les línies i franges**: un clic per vèrtex (fins a 64), i **Aplicar** a la
  barra que surt sobre el mapa. El clic dret treu l'últim vèrtex.
- **Les descàrregues d'helicòpter i d'avió amfibi**: un clic on cau l'aigua.
- **Esc**, o **Cancel·lar**, deixa l'eina sense dibuixar res.

| Eina                     | Què fa                                                 | Es dibuixa |
| ------------------------ | ------------------------------------------------------ | ---------- |
| **Línia de defensa**     | Barrera sense combustible, feta per una brigada        | Línia      |
| **Tallafoc**             | Franja ampla sense combustible, feta per una brigada   | Línia      |
| **Tala i desbrossament** | Treu una part del combustible i en deixa restes        | Línia      |
| **Línia d'aigua**        | Frena la propagació mentre dura l'aigua                | Línia      |
| **Contrafoc**            | Encén la franja quan es desplega, i també crema        | Línia      |
| **Extinció de restes**   | Brigades que apaguen on les flames no passen d'1,2 m   | Línia      |
| **Helicòpter**           | Descàrregues d'un Bell 412, fins a 1.350 L per passada | Punt       |
| **Avió amfibi**          | Descàrregues d'un DHC-515, fins a 7.000 L per passada  | Punt       |
| **Retardant**            | Una franja de retardant d'un AT-802F, fins a 3.104 L   | Línia      |

Segons l'eina, els paràmetres són l'**amplada** o el **diàmetre**, els
**litres per passada**, les **passades** i el **temps entre passades**, el
**combustible restant** o, per a les brigades, l'**arribada** en minuts, els
**efectius** i el **rendiment per efectiu**. Les brigades construeixen la
línia de mica en mica des del primer vèrtex, i la llista en mostra el
progrés.

Cada contramesura surt a la llista amb el seu efecte i el seu estat, i les
descàrregues amb el total de litres. Fes clic al nom d'una per ressaltar-la
al mapa; la **×** la suprimeix.

![Un foc calculat amb una línia de defensa, en vista plana](manual/07-pla.jpg)

### 3.3 Calcular i recórrer el resultat

**Iniciar simulació** calcula dotze hores de foc. Mentre falti alguna cosa,
el botó està apagat i a sobre es diu què falta. **Reiniciar**, el botó del
costat, esborra el resultat i torna a l'inici; les ignicions i les
contramesures es queden.

Al mapa, el foc es pinta en tres colors —**front**, **flames** i
**cremat**— i, amb la capa de previsió, les bandes d'on arribarà d'aquí a
1, 3 i 6 hores.

**La línia de temps**, a sota del mapa, va de l'inici a les 12 h:

- El botó de reproduir avança el foc, a la velocitat triada (1× a 60×).
- Arrossegant el cursor, es va a qualsevol moment.

**Canviar d'idea a mig incendi.** Amb la reproducció aturada en un moment
donat:

- **El vent**: mou la rosa o la velocitat i prem **Aplicar el vent**. El canvi
  compta a partir d'aquell moment, i la llista de canvis de vent el mostra.
- **Les contramesures**: les noves comencen en aquell moment. Les que ja han
  actuat abans no es poden editar; **Suprimir les editables** treu les que
  encara no.

Després, **Tornar a calcular** refà el foc amb els canvis.

### 3.4 El mapa

| Control                    | Què fa                                               |
| -------------------------- | ---------------------------------------------------- |
| **Relleu** / **Pla**       | El terreny en 3D o en vista plana                    |
| **+** / **−**              | Acostar i allunyar; també amb la roda del ratolí     |
| **3D** / la icona del mapa | Relleu inclinat o vista des de dalt                  |
| La diana                   | Torna a enquadrar el domini                          |
| Les capes                  | El menú de capes                                     |
| La flama                   | Va al foc i a la seva previsió (amb un foc calculat) |

La brúixola de baix a la dreta indica cap on mira la vista.

![El menú de capes](manual/08-capes.jpg)

Les capes: **Relleu** (ombrejat), **Corbes de nivell**, **Topònims**,
**Pendents** (amb la seva llegenda) i **Previsió +1 / +3 / +6 h**.

En vista de relleu, les brigades i les aeronaus es veuen treballant sobre el
terreny.

### 3.5 Anàlisi

Abans de calcular, la columna diu què falta i les **condicions del càlcul**:
els models de combustible, les humitats que en surten, el vent a l'altura de
la flama i la velocitat del front en pla amb aquest vent.

Amb un foc calculat, els **indicadors** són del moment de la línia de temps:

| Indicador                         | Què diu                                                    |
| --------------------------------- | ---------------------------------------------------------- |
| **Superfície cremada**            | Hectàrees, i el ritme a què creix ara                      |
| **Perímetre**                     | La longitud de la vora del foc                             |
| **Velocitat del front**           | En m/min, dels darrers 10 minuts                           |
| **Direcció del front**            | Cap on avança                                              |
| **Intensitat del front**          | En kW/m, al cap del foc                                    |
| **Longitud de flama**             | En metres                                                  |
| **Dificultat de control**         | Quins mitjans poden atacar-lo, segons la longitud de flama |
| **Avanç màxim**                   | La distància més gran des de la ignició                    |
| **Arribada a la vora del domini** | Si el foc surt del quadrat en 12 h, i quan                 |

La dificultat de control té quatre graus: **Baixa** (atac directe amb eines
manuals, flames fins a 1,2 m), **Moderada** (cal maquinària o mitjans aeris,
fins a 2,4 m), **Alta** (l'atac al cap del foc és inefectiu, fins a 3,4 m) i
**Extrema** (fora de capacitat d'extinció).

A sota hi ha dues gràfiques de 12 h (superfície i velocitat), la
**propagació prevista** a +1, +3 i +6 h des del moment actual, i les hectàrees
cremades **per model de combustible**. Les bandes de previsió són temps
d'arribada amb les mateixes condicions, no probabilitats.

**Dades** tria quins indicadors i gràfiques es veuen; **Fet** tanca la tria.

## 4. Treballar sense xarxa

El que ja s'ha carregat segueix funcionant: es pot calcular i recórrer un foc
sense connexió. El que s'havia de llegir de fora ho diu al seu lloc: les
dates «sense resposta», la meteorologia «sense connexió», l'elevació que no
s'ha pogut llegir, i el mapa de fons, que avisa quan no pot carregar les
imatges.
