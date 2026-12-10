# Entity Table Card

Lovelace-Karte für Home Assistant: eine Tabelle aus Entitäten. Jeder Wert ist anklickbar und öffnet das
normale Popup der Entität mit Verlauf, wie bei einer Kachel.

Gedacht für kompakte Übersichten, die bisher als Markdown-Karte mit Jinja und HTML gebaut wurden, etwa
Zellspannungen mehrerer Akkupacks nebeneinander.

## Installation

HACS → ⋮ → Benutzerdefinierte Repositories → `https://github.com/jgatringer/entity-table-card`, Typ
„Dashboard“. Danach „Entity Table Card“ herunterladen und die Seite neu laden.

## Beispiel

```yaml
type: custom:entity-table-card
title: Akku
columns:
  - name: JK BMS
    width: 32%
  - name: Pack 1
    align: right
  - name: Pack 2
    align: right
rows:
  - cells:
      - SoC
      - entity: sensor.pack_1_soc
        precision: 0
      - entity: sensor.pack_2_soc
        precision: 0
  - cells:
      - Laden
      - entity: binary_sensor.pack_1_laden
        state_map: { "on": ein, "off": { text: aus, color: red } }
      - entity: binary_sensor.pack_2_laden
        state_map: { "on": ein, "off": { text: aus, color: red } }
  - separator: true
  - repeat: { from: 1, to: 16 }
    cells:
      - Zelle {n}
      - entity: sensor.pack_1_zelle_{nn}
        factor: 1000
        precision: 0
        unit: mV
        highlight: { max: red, min: "#3399ff" }
      - entity: sensor.pack_2_zelle_{nn}
        factor: 1000
        precision: 0
        unit: mV
        highlight: { max: red, min: "#3399ff" }
```

## Konfiguration

| Schlüssel | Bedeutung |
|---|---|
| `title` | Überschrift der Karte (optional) |
| `columns` | Spalten: `name`, `align` (`left`/`right`/`center`), `width` (CSS). Erste Spalte standardmäßig links, die übrigen rechts. |
| `rows` | Zeilen, siehe unten |
| `defaults` | Wertoptionen, die für alle Zellen gelten (z. B. `precision: 1`) |

### Zeilen

| Schlüssel | Bedeutung |
|---|---|
| `cells` | Liste der Zellen |
| `separator: true` | Trennlinie über die ganze Breite |
| `repeat: { from, to }` | Zeile für n = from…to wiederholen. In allen Texten wird `{n}` durch n und `{nn}` durch n zweistellig ersetzt. |

### Zellen

Eine Zelle ist ein Text (`"SoC"`), leer (`null`) oder ein Objekt:

| Schlüssel | Bedeutung |
|---|---|
| `entity` | Entität, deren Zustand angezeigt wird |
| `entities` | Mehrere Werte in einer Zelle, jeder einzeln anklickbar. Einträge sind IDs oder Objekte mit eigenen Wertoptionen. |
| `separator` | Trenner zwischen mehreren Werten, Vorgabe `/` |
| `text` | Fester Text; mit `entity` steht er vor dem Wert |
| `align`, `colspan`, `small`, `bold` | Darstellung |
| `highlight: { max, min }` | Nur in Wiederholzeilen: höchsten und niedrigsten Wert der Spalte einfärben |

### Wertoptionen

Gelten in einer Zelle, in `entities`-Einträgen und in `defaults`.

| Schlüssel | Bedeutung |
|---|---|
| `attribute` | Attribut statt Zustand anzeigen |
| `factor` | Wert multiplizieren, z. B. `1000` für V → mV |
| `precision` | Nachkommastellen |
| `unit` | Einheit; `null` blendet sie aus. Ohne Angabe die Einheit der Entität, solange kein `factor` gesetzt ist. |
| `color` | Feste Farbe |
| `colors` | Farbregeln, erste passende gilt: `{ from: 300, color: red }` (Bereich `from` ≤ Wert < `to`, nach `factor`) oder `{ state: "off", color: red }` |
| `state_map` | Zustände übersetzen: `{ "on": ein, "": { text: keine, color: null } }`. `color: null` hebt eine Zellfarbe auf. |

Nicht verfügbare Werte erscheinen als `–`. Die Zahlen werden in der Sprache der Oberfläche formatiert.

## Entwicklung

```sh
npm install
npm test        # Vitest
npm run typecheck
npm run build   # dist/entity-table-card.js
```

## Lizenz

MIT
