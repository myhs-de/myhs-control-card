![MYHS Control Card](images/banner.png)

# MYHS Control Card

Große Auswahlkacheln für Home Assistant: Lichtstimmungen, Klima-Modi, Musik in mehreren Räumen, Sender und Rollladen-Positionen. Ideal für Pop-ups und komplett im visuellen Editor auf Deutsch einstellbar.

- **Dazumischen:** Das Plus nimmt eine Stimmung oder einen Raum dazu, mehrere Kacheln leuchten gleichzeitig
- **Adaptive Lighting:** eigene Kachel „Adaptiv“, die leuchtet, solange das Tageslicht steuert
- **Musik in Räumen:** Tipp = nur hier, Plus = Raum dazu, Minus = Raum heraus
- **Farben je Kategorie**, passend zu hellen und dunklen Themes


### Visueller Editor im neuen MYHS-Design

Das Kartendesign folgt automatisch dem Theme. Die Auswahl der Layoutvariante wird nur im neuen Design angezeigt. Leere Kachelhöhen verwenden die zum Layout passende automatische Größe (statt der früher im Editor angezeigten 104 px). Vorhandene Konfigurationen und registrierte Icons wie `local:add-1` bleiben erhalten.


## Alle Karten

![Alle Karten, heller Modus](images/karten-hell.png)

<details><summary>Dunkler Modus</summary>

![Alle Karten, dunkler Modus](images/karten-dunkel.png)

</details>

| Karte | Typ | Tipp | Oben rechts |
|---|---|---|---|
| Licht | `custom:myhs-light-control-card` | nur diese Stimmung | Plus mischt dazu |
| Klima / Heizung | `custom:myhs-climate-control-card` | Modus wählen | – |
| Audio (Räume) | `custom:myhs-audio-control-card` | Musik nur in diesem Raum | Plus / Minus: Raum dazu / heraus |
| Sender / Quellen | `custom:myhs-source-control-card` | Sender oder Quelle wählen | – |
| Beschattung | `custom:myhs-cover-control-card` | Position anfahren, während der Fahrt stoppen | – |
| Frei belegbar | `custom:myhs-custom-control-card` | schalten, Option wählen oder eigene Aktion | – |
| Logik | `custom:myhs-logic-card` | Raum oder Ansicht wählen | – |

## MYHS Referenzdesign (ab 1.8.0)

Alle sechs Steuerungstypen übernehmen automatisch das gemeinsame MYHS-Referenzdesign, wenn das gewählte Light-, System-, Dark- oder Wallpaper-Theme `myhs-loxone-reference: "1"` setzt. Dazu muss keine bestehende Steuerung ersetzt oder neu konfiguriert werden.

- Einheitliche Auswahlkacheln: im Pop-up 20 px Eckenradius, 12 px Abstand, dieselbe responsive Standardhöhe wie die Raum-/Gewerke-Navigationskacheln (110–124 px, auch bei drei Spalten), 16 px Semibold (schmal: 14 px). Außerhalb von Pop-ups bleiben reguläre Steuerkacheln bei 104 px; Navigationen für Räume und Gewerke nutzen das größere Referenzraster.
- Flache aktive Fläche mit der jeweiligen Kategoriefarbe statt des bisherigen Glanzverlaufs. Lichtstimmungen verwenden weiterhin Gelb aus der Theme-Palette.
- MYHS-Pop-ups (Navigation Bar ab 1.53.0): passende Detailfläche für den hellen und dunklen Modus. Außerhalb von Pop-ups übernehmen Kacheln die Theme-Fläche, bei Wallpaper auch die Transparenz.
- Die gemeinsame automatische Höhe wird über `myhs-overview-tile-height` gesteuert (statt separater früherer Popup-Szenenhöhen). Eigene Höhen, Spalten, Bild-Hintergründe und konfigurierte Aktionen werden beibehalten; niedrige Kacheln erhalten ein kompaktes Layout. Bei reinen Navigationsrastern ersetzt der Referenzstil die frühere 104-px-Standardhöhe durch die responsive Übersichtshöhe. Mit `reference_layout: overview` wird das Übersichtsraster gewählt; `reference_layout: selection` schaltet die automatische Erkennung aus.

Mit `reference_style: true` bzw. `false` lässt sich der Stil pro Karte erzwingen bzw. abschalten. Ohne Referenz-Theme bleibt das bisherige Design bestehen. Optionale lokale Referenzschriften werden wie bei MYHS Entity Card verwendet; andernfalls gilt die Theme-/Systemschrift. Es werden keine Schriften oder Wallpaper mitgeliefert.

## So funktioniert das Plus

![Stimmungen dazumischen](images/mischen-hell.png)

Ein normaler Tipp startet nur diese Stimmung und schaltet die übrigen Räume aus. Das Plus erscheint, sobald in einem anderen Raum schon eine Stimmung läuft.

## MYHS Logik (ab 1.19.0)

Zeigt je Raum, warum Heizung und Licht gerade so eingestellt sind. Die Regeln stehen untereinander, die gerade gültige leuchtet, darunter steht das Ergebnis.

**Ohne YAML (ab 1.20.0):** „Karte hinzufügen“ → **MYHS Logik** → Speichern. Die Karte findet die Räume über `sensor.logik_heizung_…` und `switch.adaptives_licht_…` selbst. Eigene Räume lassen sich im visuellen Editor anlegen.

Damit Fenster, Präsenz und Zeiten automatisch erscheinen, liefert der Sensor zusätzlich `heizung`, `fenster`, `praesenz_quellen`, `komfort_von` und `komfort_bis`.

Oder alles von Hand:

```yaml
type: custom:myhs-logic-card
title: Was gilt gerade?
central: input_select.heizmodus_zentral
rooms:
  - name: Wohnzimmer
    id: wohnzimmer
    heating:
      climate: climate.heizung_wohnzimmer
      status: sensor.logik_heizung_wohnzimmer
      window: binary_sensor.fenster_wohnzimmer
      presence: binary_sensor.praesenz_wohnzimmer
      comfort_from: "06:00"
      comfort_to: "22:00"
    light:
      entity: light.wohnzimmer
      adaptive: switch.adaptives_licht_wohnzimmer
      scene: sensor.aktive_szene_wohnzimmer
      pause_automation: szene_pausiert_adaptiv_wohnzimmer
```

- `status`: Sensor mit dem Betriebsmodus (Komfort, Eco, Gebäudeschutz, Aus) und den Attributen `grund`, `solltemperatur` und `uebersteuert`. Er kommt aus der eigenen Raumregelung, z. B. Node-RED.
- `scene`: Sensor, dessen Zustand die aktive Szene ist (`scene.…`).
- `pause_automation`: `id` der Automation, die das adaptive Licht nach einer Szene pausiert. Dauer über `pause_minutes` (Standard 120).
- `reset_script`: Skript für „Zurück zur Automatik“ bei der Heizung (Standard `script.zurueck_zur_automatik`), bekommt den Raum als `raum`.
- `heating` oder `light` kann je Raum fehlen.

## Installation

[![In HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=myhs-de&repository=myhs-control-card&category=plugin)

Oder von Hand:

1. In HACS oben rechts ⋮ → **Benutzerdefinierte Repositories** öffnen.
2. `https://github.com/myhs-de/myhs-control-card` eintragen, Typ **Dashboard**.
3. **MYHS Control Card** herunterladen und Home Assistant neu laden.

Danach „Karte hinzufügen“ öffnen und nach **MYHS** suchen.

## Beispiele

Stimmungen für einen Bereich mit mehreren Räumen. Ein Schalter von Adaptive Lighting wird zur Kachel „Adaptiv“:

```yaml
type: custom:myhs-light-control-card
entity: light.erdgeschoss
scenes:
  - entity: switch.adaptives_licht_wohnbereich
    name: Adaptiv
    icon: mdi:weather-sunset-up
    rooms:
      - light.kuche
      - light.esszimmer
  - entity: scene.erdgeschoss_hell
    name: Hell
    icon: mdi:white-balance-sunny
    rooms:
      - light.kuche
      - light.esszimmer
  - entity: script.szene_kuche_kochen
    name: Kochen
    icon: mdi:chef-hat
    rooms:
      - light.kuche
  - entity: scene.esszimmer_hell
    name: Essen
    icon: mdi:silverware-fork-knife
    rooms:
      - light.esszimmer
```

Klima oder Heizung (die Modi findet die Karte selbst):

```yaml
type: custom:myhs-climate-control-card
entity: climate.heizung_badezimmer
```

```yaml
type: custom:myhs-audio-control-card
rooms:
  - entity: media_player.wohnzimmer
    name: Wohnzimmer
  - entity: media_player.badezimmer
    name: Badezimmer
```

```yaml
type: custom:myhs-source-control-card
entity: media_player.badezimmer
sources:
  - source: WDR 2
  - source: 1LIVE
```

```yaml
type: custom:myhs-cover-control-card
entity: cover.wohnzimmer
columns: 3
```

```yaml
type: custom:myhs-custom-control-card
tiles:
  - entity: input_select.modus
    option: Zuhause
    color: green
  - entity: switch.steckdose
    name: Steckdose
```

Leuchten nach eigenen Bedingungen (alle müssen passen):

```yaml
type: custom:myhs-custom-control-card
tiles:
  - entity: script.klima_eco
    name: Eco
    active_when:
      - entity: input_select.klima_modus
        state: Eco
      - entity: climate.klima
        not: "off"
```

Je Bedingung: `entity` (leer = die Kachel), `attribute`, `state` und `not` (Text oder Liste, `*text*` = kommt darin vor), `above`, `below`, `missing: true` (Attribut darf fehlen). `active_when: []` = leuchtet nie.

Gemeinsame Optionen: `columns` (2), `height` (104), `color`, `haptic` (true).

## Form der Kacheln im Theme

Ohne Angaben: Symbol über dem Namen, beides mittig, 104 px hoch. Beispiel für flache Kacheln mit dem Symbol links:

```yaml
myhs-tile-height: "60px"
myhs-tile-direction: "row"
myhs-tile-justify: "flex-start"
myhs-tile-padding: "0 12px 0 16px"
```

Möglich sind `myhs-tile-` + `height`, `direction`, `align`, `justify`, `gap`, `padding`, `icon-size`, `icon-box`, `font-size`, `wrap`, `plus-top`, `plus-space`. Für 3 oder 4 Kacheln pro Reihe gibt es `myhs-tile-narrow-` + `height`, `direction`, `align`, `justify`, `gap`, `padding`, `icon-size`, `icon-box`.

## Weitere MYHS-Karten

- [MYHS Entity Card](https://github.com/myhs-de/myhs-entity-card): Kacheln für einzelne Geräte
- [MYHS Navigation Bar](https://github.com/myhs-de/myhs-navigation-bar): Navigationsleiste und Kopfleiste

Ältere Bezeichnungen wie `custom:control-tiles-licht` funktionieren weiter. Alle Änderungen stehen im [Änderungsprotokoll](CHANGELOG.md).


### 1.9.0

- Übergreifende Referenzmaße für Raum- und Gewerke-Navigationsraster, reguläre 17 px Labels und größere Abstände.
- Einheitliche Popup-Auswahlflächen; Plus-/Minus-Symbole bleiben mittig.


### 1.10.0

- Auswahlkacheln: 16 px Semibold im Popup, 18 px Regular für Raum-/Gewerke-Navigationskacheln; normalbreite Kacheln werden nicht von der schmalen Container-Regel verkleinert.

### 1.12.0

Shared MYHS color palette and theme-driven overview typography; selection actions and individual sizes retained.

### Kompakte Popup-Steuerkacheln (1.17.0)

Bei drei oder mehr Spalten beträgt die automatische Höhe 75–88 px statt der zweispaltigen Szenenhöhe von 110–124 px. Symbole sind 30 px groß, Beschriftungen standardmäßig 15 px mit bis zu zwei Zeilen. Individuelle Höhe hat weiterhin Vorrang; Theme-Variablen: `myhs-popup-narrow-control-height` und `myhs-popup-narrow-control-font-size`.

### Standard-Icons und Kartendesign

Der visuelle Editor benötigt keine separate Kartendesign-Auswahl. Bestehende explizite YAML-Optionen (z. B. `reference_style`) bleiben erhalten. Registrierte `local:`-Icons werden als Standard bevorzugt; individuell eingestellte Icons werden nicht überschrieben. Ohne passende lokale Zuordnung bleibt der bestehende Fallback erhalten.
