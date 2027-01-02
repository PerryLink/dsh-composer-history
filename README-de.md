# dsh-composer-history

> Mit ↑ frühere Eingaben wie im Terminal zurückholen — ohne je einen angefangenen Entwurf zu verlieren.

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · **Deutsch** · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-composer-history
```

![Echter DSH Web UI Screenshot: Ctrl+R Rückwärtssuche in einer aktiven Sitzung](docs/assets/dsh-composer-history-hero-real.png)

## Überblick

`dsh-composer-history` ist eine browserseitige Eingabehistorie für den Composer der DeepSeek Harness Web GUI. Ohne den Nachrichtenversand zu verändern, bietet es randbasiertes `ArrowUp` / `ArrowDown`-Blättern, verlustfreies Zwischenspeichern von `{ draft, caret }` samt `Esc`-Wiederherstellung, `localStorage`-Persistenz, `Ctrl+R`-Rückwärtssuche, Snippet- und Vorlagenbibliotheken, Nutzungsstatistiken, Erkennung komprimierter Zusammenfassungen und versionierte JSON-Backups.

## Schnellstart

1. Plugin im Web-Profil installieren:

```sh
dsh plugin --profile web add dsh-composer-history
```

2. DSH Web GUI neu laden oder neu starten; das Plugin koppelt sich automatisch an das Eingabefeld.
3. In der ersten Zeile `↑` für frühere Eingaben drücken, mit `↓` oder `Esc` zum aktuellen Entwurf zurückkehren oder `Ctrl+R` für die Rückwärtssuche öffnen.

## Kernfunktionen

- **Randbasiertes Abrufen & verlustfreier Entwurfsschutz**: Fängt Pfeiltasten nur in der ersten bzw. letzten Zeile ab, sichert `{ draft, caret }` vor dem Blättern und stellt beides per `Esc` sofort wieder her.
- **`Ctrl+R`-Rückwärtssuche & Persistenz**: Filtert Sitzungshistorie und `localStorage`-Einträge (`dsh.composer-history.v1`, `.snippets.v1`, `.templates.v1`, `.insights.v1`) inkrementell über Neuladen hinweg.
- **Snippets & dynamische Vorlagen**: Häufige Prompts mit `/save` und `/load` verwalten, inklusive `{{workspace}}`, `{{session}}`, `{{draft}}`-Variablen und Wiederverwendungs-Einblicken.
- **Kompaktierungs-Erkennung & JSON-Backup**: Erkennt `[compacted] …`-Zusammenfassungen mit `/compact`-Hinweis und unterstützt JSON-Import/Export (`schemaVersion: 1`).

## Funktionsweise

![dsh-composer-history Ablauf](docs/assets/dsh-composer-history-flow-v5-light.svg)

Das Plugin läuft ausschließlich im Browser-Web-Client: Es beobachtet Tasten- und Befehlspräfixe im Composer, durchsucht den Sitzungsverlauf sowie `localStorage`-Indizes und schreibt Ergebnisse ausschließlich über `setDraft` ins Eingabefeld — ohne je automatisch abzusenden.

## Befehle, Werkzeuge & Oberfläche

| Einstieg | Auslöser | Wirkung |
| --- | --- | --- |
| `ArrowUp` / `ArrowDown` | Randtasten im Composer | Durchblättert die Historie und sichert/restauriert offene Entwürfe |
| `Esc` | Taste im Verlaufsmodus | Beendet den Verlauf und stellt Entwurf sowie Cursorposition sofort her |
| `Ctrl+R` | Composer-Kürzel | Öffnet die inkrementelle Rückwärtssuche für Verlauf und Snippets |
| `/save` | Slash-Befehl | Speichert den aktuellen Entwurf oder Text als wiederverwendbares Snippet |
| `/load` | Slash-Befehl | Sucht gespeicherte Snippets oder Vorlagen und fügt sie in den Entwurf ein |

## Konfiguration

Die 7 wichtigsten Konfigurationsschlüssel im Überblick; alle 25 Schlüssel, Typen und Standardwerte stehen in [docs/configuration.md](docs/configuration.md).

| Schlüssel | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `recallWithDraft` | `boolean` | `true` | Erlaubt das Abrufen per Rand-Pfeiltaste auch bei vorhandenem Entwurf |
| `restoreOnEscape` | `boolean` | `true` | Stellt beim Drücken von `Esc` im Verlaufsmodus den ursprünglichen Entwurf wieder her |
| `edgeMode` | `'line' \| 'caret'` | `'line'` | Modus zur Erkennung der Cursorgrenze für das Verlaufs-Abrufen |
| `maxHistory` | `number` | `200` | Maximale Anzahl lokal im Browser gespeicherter Verlaufseinträge |
| `historyScope` | `'session' \| 'workspace' \| 'global'` | `'workspace'` | Geltungsbereich für Speicherung und Abruf der Historie |
| `enableSearch` | `boolean` | `true` | Aktiviert das `Ctrl+R`-Such-Overlay |
| `maxSnippets` | `number` | `100` | Maximale Anzahl lokal gespeicherter Snippets |

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Deklarierte Berechtigungen**: Nutzt ausschließlich `browser:local-storage`; kein Netzwerkverkehr, kein Host-Dateizugriff, keine Kindprozesse.
- **Reine UI-Aktualisierung**: Jeder Abruf und jede Vorlagenerweiterung erfolgt ausschließlich über `setDraft` ohne automatisches Absenden.
- **Umgebungsgrenzen**: Nur für DSH Web GUI (nicht `dsh tui`); vor dem Löschen von Browser-Website-Daten per integriertem JSON-Export sichern.

## Kompatibilität

DSH `>=0.4.0-rc.1 <0.5.0-0` (kompatibel mit `0.4.1-alpha.1` Standard-PTC-Modus) · Node `^24.22.3 || >=26.13.1` · Client `web` · Protokoll `harness-profile` · Lizenz `Apache-2.0`

## Erweitert & Erweiterbarkeit

- **Vorlagenvariablen**: Kombinieren Sie `{{workspace}}`, `{{session}}` und `{{draft}}`, um den aktuellen Entwurf in Review- oder Debug-Vorlagen einzubetten.
- **Browser-Umzug**: Exportieren Sie ein `schemaVersion: 1`-JSON-Backup und importieren Sie es in einer anderen DSH Web UI-Instanz.

## FAQ

**F: Löst `↑` in mehrzeiligen Eingaben versehentlich den Verlauf aus?**  
Nein. Mit `edgeMode: 'line'` greift der Verlauf nur in der ersten bzw. letzten Zeile; normales Bewegen innerhalb mehrzeiliger Texte bleibt unverändert.

**F: Überschreibt das Blättern meinen angefangenen Text?**  
Nein. Beim ersten `↑` werden Entwurf und Cursorposition gesichert; mit `↓` bis ans Ende oder `Esc` erhalten Sie alles unverändert zurück.

## Ökosystem & Interoperabilität

`dsh-composer-history` gehört zur PerryLink-DSH-Plugin-Familie und harmoniert mit Web-Plugins wie `dsh-output-styles` und `dsh-translate`. Die vollständige Übersicht findet sich in [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```sh
pnpm install
pnpm run check
```

Veröffentlicht unter der [Apache-2.0](LICENSE)-Lizenz.
