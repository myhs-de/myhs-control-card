# Änderungen – MYHS Control Card

## 1.7.0

- Einheitliches Referenzdesign für Licht, Klima, Audio, Quellen, Beschattung und freie Steuerung in den vier MYHS-Referenz-Themes.
- Flache Kategoriefarben für aktive Kacheln, gelbe Lichtstimmungen, einheitliche Schrift, Symbolgrößen, Ecken und Abstände.
- Pop-up-Flächen folgen dem Detaildesign der MYHS Navigation Bar 1.52.0; Wallpaper-Transparenz bleibt außerhalb der Pop-ups erhalten.
- Individuelle Höhen, Spalten, eigene Oberflächen und alle bisherigen Aktionen bleiben erhalten. Optionaler Schalter `reference_style`; bisherige Themes bleiben unverändert.

## 1.6.0

- Form der Kacheln im Theme einstellbar (`myhs-tile-…`): Höhe, Symbol über oder neben dem Namen, Ausrichtung, Abstände und Größen. Ohne Angaben bleibt alles wie bisher
- Eine im Editor eingestellte Höhe hat weiter Vorrang vor dem Theme

## 1.5.0

- Beschriftung der Kacheln: 15 px Regular statt 14 px Bold (sehr schmale Kacheln 14 px)

## 1.4.0

- MYHS Eigene Steuerung: Mit `active_when` leuchtet eine Kachel nur, wenn alle Bedingungen passen, auch über andere Entitäten oder Attribute. Eine leere Liste (`[]`) = leuchtet nie
- Aktive Kacheln übernehmen Farbe und Leuchtstärke aus dem Theme „MYHS Dark 2026“ (`myhs-menu-card-active`, `myhs-menu-glow`)

## 1.3.1

- Neue Beschreibung mit Bildern, Logo und Symbol

## 1.3.0

- Neue Bezeichnungen im YAML-Code, z. B. `custom:myhs-light-control-card`. Die bisherigen (`custom:control-tiles-licht`) funktionieren weiter

## 1.2.0

- Vorschaubilder mit Beispieldaten in „Karte hinzufügen“; auf schmalen Kacheln kleineres Plus

