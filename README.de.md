# HA Cards

> [!IMPORTANT]
> **Dieses Repository ist archiviert.** Ab v1.0.0 liegen die Karten in eigenen Repositories:
> [graphic-entity-table-card](https://github.com/jgatringer/graphic-entity-table-card) und
> [graphic-multitab-card](https://github.com/jgatringer/graphic-multitab-card).
> Zum Umstieg „HA Cards“ im Marketplace entfernen, dann die gewünschten Karten installieren. Die Kartentypen
> bleiben gleich, Dashboards müssen nicht angepasst werden.

![HA Cards – Dashboard-Karten mit grafischem Editor](docs/banner.png)

[English](README.md) | **Deutsch**

Eigene Lovelace-Karten für Home Assistant in einem Paket. Ein Repository im Marketplace (früher HACS)
einbinden, alle Karten sind da. Jede Karte lässt sich vollständig im grafischen Editor einrichten; genau das
fehlt den Vorbildern, daher der Namensteil „Graphic“. Die Editoren sprechen Deutsch und Englisch, je nach
Sprache von Home Assistant (andere Sprachen: Englisch).

| Karte | Typ | Zweck |
|---|---|---|
| Graphic Entity Table Card | `custom:graphic-entity-table-card` | Tabelle aus Entitäten, jeder Wert öffnet das Verlaufs-Popup, mit grafischem Editor |
| Graphic Multitab Card | `custom:graphic-multitab-card` | Tabs mit beliebigen Karten, verschachtelbar, mit grafischem Editor |

## Installation

Einstellungen → Marketplace → ⋮ → Benutzerdefinierte Repositories → `https://github.com/jgatringer/ha-cards`,
Typ „Dashboard“. Danach „HA Cards“ herunterladen und die Seite neu laden (Strg/Cmd + Shift + R).

### Umbenennung in v0.4.0

Bis v0.3.1 hießen die Karten `custom:entity-table-card` und `custom:multitab-card`. Ab v0.4.0 heißen sie
`custom:graphic-entity-table-card` und `custom:graphic-multitab-card`; in bestehenden Dashboards ist nur der
`type` anzupassen, die übrige Konfiguration bleibt gleich.

## Graphic Entity Table Card

Kompakte Übersichten, die sonst als Markdown-Karte mit Jinja und HTML gebaut werden, etwa Zellspannungen
mehrerer Akkupacks nebeneinander. Bearbeiten im grafischen Editor: Spalten als Liste, Zeilen als Raster, ein Klick
auf eine Zelle öffnet ihr Formular (Text, Entität, mehrere Entitäten, Faktor, Nachkommastellen, Einheit,
Farbregeln, Zustandstexte, Höchst-/Tiefstwert). In Wiederholzeilen ist die Entität ein Textfeld, weil die
Entitätsauswahl kein Muster wie `{nn}` kennt. Alles geht auch als YAML.

| Jeder Wert öffnet seinen Verlauf | Grafischer Editor mit Live-Vorschau |
|---|---|
| ![Klick auf einen Wert öffnet das Verlaufs-Popup](docs/entity-table-history.gif) | ![Wiederholzeile im grafischen Editor bearbeiten](docs/entity-table-editor.gif) |

### Beispiel

```yaml
type: custom:graphic-entity-table-card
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

### Konfiguration

| Schlüssel | Bedeutung |
|---|---|
| `title` | Überschrift der Karte (optional) |
| `columns` | Spalten: `name`, `align` (`left`/`right`/`center`), `width` (CSS). Erste Spalte standardmäßig links, die übrigen rechts. |
| `rows` | Zeilen, siehe unten |
| `defaults` | Wertoptionen, die für alle Zellen gelten (z. B. `precision: 1`) |

#### Zeilen

| Schlüssel | Bedeutung |
|---|---|
| `cells` | Liste der Zellen |
| `separator: true` | Trennlinie über die ganze Breite |
| `repeat: { from, to }` | Zeile für n = from…to wiederholen. In allen Texten wird `{n}` durch n und `{nn}` durch n zweistellig ersetzt. |

#### Zellen

Eine Zelle ist ein Text (`"SoC"`), leer (`null`) oder ein Objekt:

| Schlüssel | Bedeutung |
|---|---|
| `entity` | Entität, deren Zustand angezeigt wird |
| `entities` | Mehrere Werte in einer Zelle, jeder einzeln anklickbar. Einträge sind IDs oder Objekte mit eigenen Wertoptionen. |
| `separator` | Trenner zwischen mehreren Werten, Vorgabe `/` |
| `text` | Fester Text; mit `entity` steht er vor dem Wert |
| `align`, `colspan`, `small`, `bold` | Darstellung |
| `highlight: { max, min }` | Nur in Wiederholzeilen: höchsten und niedrigsten Wert der Spalte einfärben |

#### Wertoptionen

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

## Graphic Multitab Card

Tabs mit Text und Symbol, darin beliebige Karten, auch wieder eine Graphic Multitab Card. Alles lässt sich im
grafischen Editor einstellen: Tabs anlegen, verschieben, löschen, Name und Symbol, die Karte im Tab mit dem
normalen Karteneditor von Home Assistant, dazu Farben und Größen.

| Verschachtelte Tabs | Grafischer Editor mit Live-Vorschau |
|---|---|
| ![Wechsel zwischen verschachtelten Tabs](docs/multitab-tabs.gif) | ![Farben und Tabs im grafischen Editor ändern](docs/multitab-editor.gif) |

```yaml
type: custom:graphic-multitab-card
title: Haus-Status
icon: mdi:home-automation
remember: true
style:
  active_color: orange
  inactive_color: rgba(0, 102, 255, 0.8)
  font_size: 12px
  icon_size: 18px
  tab_height: 28px
  tab_padding: 2px
tabs:
  - label: Strom
    icon: mdi:flash-outline
    card:
      type: custom:graphic-multitab-card
      tabs:
        - label: AC
          card: { type: energy-usage-graph }
        - label: DC
          card: { type: markdown, content: Akku }
  - label: Klima
    icon: mdi:heat-pump-outline
    card: { type: vertical-stack, cards: [] }
```

| Schlüssel | Bedeutung |
|---|---|
| `tabs` | Liste mit `label`, `icon` und `card` |
| `title`, `icon` | Überschrift über den Tabs (optional) |
| `default_tab` | Index des Tabs, der beim Laden offen ist (Vorgabe 0) |
| `remember` | Zuletzt gewählten Tab im Browser merken |
| `style.active_color` | Farbe des aktiven Tabs (Vorgabe: Primärfarbe des Themes) |
| `style.inactive_color` | Farbe der übrigen Tabs |
| `style.font_size`, `style.icon_size`, `style.tab_height`, `style.tab_padding` | Größen als CSS-Werte |
| `style.compact` | Tabs nur so breit wie ihr Inhalt statt über die ganze Breite verteilt |

### Umstieg von tabbed-card

Die Karte liest das Format von `custom:tabbed-card` direkt: `attributes.label`/`icon`, `styles` mit den
`--mdc-…`-Variablen, `options.defaultTabIndex` und `minWidth`. Es reicht, `type` auf
`custom:graphic-multitab-card` zu ändern. Speichert man die Karte im grafischen Editor, schreibt er das neue Format.

Karten, die ihren Code erst nachladen (z. B. die Sankey-Karte), werden nach dem Laden neu erzeugt und
bekommen den Zustand von Home Assistant; sie bleiben also nicht leer.

Der Karteneditor im Tab nutzt Elemente des Home-Assistant-Frontends (siehe Herkunft), wie die eingebauten
Stapel-Karten. Das ist keine offizielle Schnittstelle und kann nach einem Update von Home Assistant eine
Anpassung brauchen.

## Herkunft

Beide Karten sind Neuentwicklungen. Sie übernehmen keinen Code, wohl aber Idee und Konfigurationsformat
der folgenden Vorbilder:

| Karte | Abgeleitet von | Was übernommen ist |
|---|---|---|
| Graphic Multitab Card | [kinghat/tabbed-card](https://github.com/kinghat/tabbed-card) (MIT) | Idee der Tab-Karte und ihr YAML-Format (`tabs`, `attributes.label/icon`, `styles` mit `--mdc-*`-Variablen, `options.defaultTabIndex`), damit bestehende Konfigurationen ohne Umbau laufen. Neu: grafischer Editor, eigenes kürzeres Format, Nachladen von Karten ohne Zusatzskript. |
| Graphic Entity Table Card | [Markdown-Karte](https://www.home-assistant.io/dashboards/markdown/) von Home Assistant mit HTML-Tabelle und Jinja-Vorlagen | Aufbau der Tabelle (Spalten, Zeilen, Wiederholzeilen für Zellen 1–16, Farben für Höchst- und Tiefstwert). Neu: jeder Wert öffnet das Verlaufs-Popup, grafischer Editor statt Vorlagen. |

Der Karteneditor im Tab der Graphic Multitab Card nutzt Elemente des Home-Assistant-Frontends
([home-assistant/frontend](https://github.com/home-assistant/frontend), Apache-2.0): `hui-card-element-editor`
und `hui-card-picker`. Sie werden zur Laufzeit aus Home Assistant geladen, nicht mitgeliefert.

## Übersetzungen

Die Texte der Editoren stehen in `src/i18n.ts`, ein Block je Sprache. Maßgeblich ist Englisch; ein Test prüft,
dass jede Sprache dieselben Schlüssel und Platzhalter hat. Für eine neue Sprache den Block `de` kopieren,
übersetzen und in `translations` eintragen.

## Entwicklung

```sh
npm install
npm test        # Vitest
npm run typecheck
npm run build   # dist/ha-cards.js
```

## Lizenz

MIT
