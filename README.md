# MYHS Control Card

Große Auswahlkacheln für Home Assistant im Stil der Licht-Stimmungen, mit visuellem Editor auf Deutsch.

| Karte | Typ | Tipp | Oben rechts |
|---|---|---|---|
| Licht | `custom:myhs-light-control-card` | nur diese Stimmung | Plus mischt dazu |
| Klima / Heizung | `custom:myhs-climate-control-card` | Modus wählen | – |
| Audio (Räume) | `custom:myhs-audio-control-card` | Musik nur in diesem Raum | Plus / Minus: Raum dazu / heraus |
| Sender / Quellen | `custom:myhs-source-control-card` | Sender oder Quelle wählen | – |
| Beschattung | `custom:myhs-cover-control-card` | Position anfahren, während der Fahrt stoppen | – |
| Frei belegbar | `custom:myhs-custom-control-card` | schalten, Option wählen oder eigene Aktion | – |

## Installation über HACS

1. HACS öffnen, oben rechts ⋮ → **Benutzerdefinierte Repositories**.
2. `https://github.com/myhs-de/myhs-control-card` eintragen, Typ **Dashboard**.
3. **MYHS Control Card** herunterladen und die Seite neu laden.

In Home Assistant heißen die Karten **MYHS Licht-Steuerung**, **MYHS Klima-Steuerung** usw. (Karte hinzufügen, Suche: „MYHS“).

## Neu in 1.3.0

- Neue Bezeichnungen im YAML-Code, z. B. `custom:myhs-light-control-card`. Die bisherigen (`custom:control-tiles-licht`) funktionieren weiter

## Neu in 1.2.0

- Vorschaubilder mit Beispieldaten in „Karte hinzufügen“; auf schmalen Kacheln kleineres Plus

## Beispiele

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

Gemeinsame Optionen: `columns` (2), `height` (104), `color`, `haptic` (true).
