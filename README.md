# MYHS Control Card

Große Auswahlkacheln für Home Assistant im Stil der Licht-Stimmungen, mit visuellem Editor auf Deutsch.

| Karte | Typ | Tipp | Oben rechts |
|---|---|---|---|
| Licht | `custom:myhs-control-light` | nur diese Stimmung | Plus mischt dazu |
| Klima / Heizung | `custom:myhs-control-climate` | Modus wählen | – |
| Audio (Räume) | `custom:myhs-control-audio` | Musik nur in diesem Raum | Plus / Minus: Raum dazu / heraus |
| Sender / Quellen | `custom:myhs-control-source` | Sender oder Quelle wählen | – |
| Beschattung | `custom:myhs-control-cover` | Position anfahren, während der Fahrt stoppen | – |
| Frei belegbar | `custom:myhs-control-custom` | schalten, Option wählen oder eigene Aktion | – |

## Installation über HACS

1. HACS öffnen, oben rechts ⋮ → **Benutzerdefinierte Repositories**.
2. `https://github.com/myhs-de/myhs-control-card` eintragen, Typ **Dashboard**.
3. **MYHS Control Card** herunterladen und die Seite neu laden.

In Home Assistant heißen die Karten **MYHS Licht-Steuerung**, **MYHS Klima-Steuerung** usw. (Karte hinzufügen, Suche: „MYHS“).

## Neu in 1.3.0

- Neue Bezeichnungen im YAML-Code, z. B. `custom:myhs-control-light`. Die bisherigen (`custom:control-tiles-licht`) funktionieren weiter

## Neu in 1.2.0

- Vorschaubilder mit Beispieldaten in „Karte hinzufügen“; auf schmalen Kacheln kleineres Plus

## Beispiele

```yaml
type: custom:myhs-control-climate
entity: climate.heizung_badezimmer
```

```yaml
type: custom:myhs-control-audio
rooms:
  - entity: media_player.wohnzimmer
    name: Wohnzimmer
  - entity: media_player.badezimmer
    name: Badezimmer
```

```yaml
type: custom:myhs-control-source
entity: media_player.badezimmer
sources:
  - source: WDR 2
  - source: 1LIVE
```

```yaml
type: custom:myhs-control-cover
entity: cover.wohnzimmer
columns: 3
```

```yaml
type: custom:myhs-control-custom
tiles:
  - entity: input_select.modus
    option: Zuhause
    color: green
  - entity: switch.steckdose
    name: Steckdose
```

Gemeinsame Optionen: `columns` (2), `height` (104), `color`, `haptic` (true).
