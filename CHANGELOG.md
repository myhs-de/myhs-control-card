# Änderungen – MYHS Control Card

## 1.20.0

- **MYHS Logik** ohne YAML: Karte auswählen, Räume, Heizung und Licht findet sie selbst.
- Eigene Räume lassen sich im visuellen Editor anlegen. Vorhandener YAML-Code funktioniert weiter.

## 1.19.0

- Neue Karte **MYHS Logik** (`custom:myhs-logic-card`): zeigt je Raum live, welche Regel Heizung und Licht gerade bestimmt, mit Restzeit und Knopf „Zurück zur Automatik“.
- Alle bestehenden Karten bleiben unverändert.

## 1.18.1

- Aktive Licht- und Szenensymbole wieder gefüllt: die lokale Outline-Zuordnung hebt den gefüllten Standard nicht mehr auf. Bestehende optionale Referenz-Symbole bleiben nutzbar; gefülltes MDI als Fallback.

## 1.18.0

- Vereinfachte visuelle Editoren ohne separate Kartendesign-Auswahl; bestehende YAML-Überschreibungen bleiben erhalten.
- Registrierte lokale Icons als Standard, individuelle Icons bleiben erhalten. Wo kein passendes lokales Symbol verfügbar ist, bleibt der bisherige Fallback.
- Optionale MYHS-Zusatzicons werden nur verwendet, wenn der Iconprovider sie bereitstellt.

## 1.17.0

- Dreispaltige und schmalere vertikale Popup-Steuerkacheln: 75–88 px statt 78–92 px Höhe, 30 px Symbole, 15 px Beschriftung und kompakterer Zwischenraum. Zweispaltige Szenen und individuelle Höhen bleiben unverändert.

## 1.16.0

- Dreispaltige und schmalere Popup-Steuerkacheln erhalten automatisch 78–92 px Höhe, kompaktere Abstände und zweizeilige Beschriftungen. Zweispaltige Szenenkacheln und individuell konfigurierte Höhen bleiben unverändert.

## 1.15.0

- Die automatische gemeinsame Höhe der oberen Raum-/Kategorie-Kacheln und vertikalen Popup-Szenen ist über alle Bildschirmbreiten um 2 px reduziert (110–124 px). Individuelle Höhen und alle anderen Karten bleiben unverändert.

## 1.14.0

- Vertikale Popup-Steuerkacheln und Szenen übernehmen die automatische Höhe der Kategorie-/Raumübersicht, auch bei drei oder mehr Spalten. Explizite individuelle Höhen, kompakte horizontale Kacheln, Schrift, Icons und Popup-Farben bleiben unverändert.

## 1.13.0

- Visuelle Editoren: Aktivierungsbedingungen pro eigener Steuerkachel, Layout-Auswahl nur bei eigenen Steuerkacheln, versteckte Einstellungen und explizite leere Listen bleiben erhalten.

## 1.12.0

- Shared MYHS color palette and theme-driven overview typography; selection actions and individual sizes retained.

## 1.11.0

- Designabhängiger Editor mit optionaler automatischer Höhe, sichtbaren passenden Einstellungen und Erhaltung bestehender YAML-Felder.

## 1.10.0

- Auswahlkacheln: 16 px Semibold im Popup, 18 px Regular für Raum-/Gewerke-Navigationskacheln; normalbreite Kacheln werden nicht von der schmalen Container-Regel verkleinert.

## 1.9.0

- Übergreifende Referenzmaße für Raum- und Gewerke-Navigationsraster, reguläre 17 px Labels und größere Abstände.
- Einheitliche Popup-Auswahlflächen; Plus-/Minus-Symbole bleiben mittig.

## 1.8.0

- Detail-Auswahlkacheln nach den neuen Licht-Pop-up-Maßen: bis 136 px Höhe, 20 px Radius, 15 px Semibold, mittige Symbole und 32 px Plus-/Minus-Felder.
- Größere responsive Raum- und Gewerke-Navigationsraster. Die bisherige Standardhöhe 104 px wird in diesen Rastern automatisch angepasst; Bildflächen und Aktionen bleiben erhalten.
- Aktive Lichtstimmungen mit gelbem Akzent, optional lokal bereitgestelltes Glühlampensymbol, HA-Symbol als Fallback.
- Gemeinsame Gestaltung für alle sechs Steuerungstypen, ohne Funktionsänderungen.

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

