# 3D Pool Billard

8 Ball und 9 Ball im Browser: gegen den Computer in drei Stufen, zu zweit an einem Gerät oder allein im Training.

## Spielen

**Online:** https://mgrunig.github.io/PoolBillard/

**Ohne Internet:** `Pool Billard.html` herunterladen und doppelklicken. Die Datei enthält das ganze Spiel und läuft ohne Installation und ohne Internet, auch direkt ab USB Stick. Empfohlen ist ein aktueller Browser wie Edge oder Chrome.

## Bedienung

| Aktion | Maus oder Finger | Tastatur |
|---|---|---|
| Zielen | Über den Tisch ziehen | Pfeil links und rechts, mit Umschalt feiner |
| Stossen | Queue rechts nach unten ziehen und loslassen | Pfeil hoch und runter für die Kraft, dann Leertaste |
| Effet | Roten Punkt auf der weissen Kugel verschieben | |
| Weisse frei legen | Kugel mit dem weissen Ring verschieben | |

Stossvorschlag und Zielhilfe lassen sich im Menü einzeln ausschalten. Die Regeln stehen im Spiel unter «Anleitung».

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Quelle des Spiels. Lädt three.js und die Schriften aus dem Internet. |
| `Pool Billard.html` | Fertige Einzeldatei zum Weitergeben. Wird erzeugt, bitte nicht von Hand ändern. |
| `build.js` | Erzeugt die Einzeldatei aus `index.html` und `lib`. |
| `lib` | three.js, Schriften und deren Lizenzen. |

Nach einer Änderung an `index.html` die Einzeldatei neu erzeugen (benötigt [Node.js](https://nodejs.org)):

```
node build.js
```

## Rechte Dritter

three.js r128 steht unter der MIT Lizenz, die Schriften Alfa Slab One und Barlow unter der SIL Open Font License 1.1. Das Logo auf dem Tisch gehört der Grünig SignTronic AG.
