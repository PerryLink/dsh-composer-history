# dsh-composer-history

> Appuyez sur ↑ pour rappeler vos prompts comme dans un terminal — sans jamais perdre le brouillon en cours.

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · **Français** · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-composer-history
```

![Capture réelle de DSH Web UI : fenêtre de recherche inversée Ctrl+R](docs/assets/dsh-composer-history-hero-real.png)

## Présentation

`dsh-composer-history` est une couche d'historique côté navigateur pour le compositeur de l'interface Web DeepSeek Harness. Sans modifier l'envoi des messages, il ajoute le rappel en bordure `ArrowUp` / `ArrowDown`, la mise en réserve sans perte de `{ draft, caret }` avec restauration par `Esc`, la persistance `localStorage`, la recherche inversée `Ctrl+R`, une bibliothèque de snippets et modèles, des statistiques de réutilisation, la détection de résumés compactés et la sauvegarde JSON versionnée.

## Démarrage rapide

1. Installez le plugin dans votre profil Web :

```sh
dsh plugin --profile web add dsh-composer-history
```

2. Rechargez ou redémarrez DSH Web GUI ; le plugin s'attache automatiquement au champ de saisie.
3. Appuyez sur `↑` sur la première ligne pour rappeler l'entrée précédente, sur `↓` ou `Esc` pour retrouver votre brouillon, ou sur `Ctrl+R` pour ouvrir la recherche inversée.

## Capacités clés

- **Rappel en bordure et brouillon préservé** : n'intercepte les flèches qu'en première ou dernière ligne, sauvegarde `{ draft, caret }` avant la navigation et le restaure instantanément avec `Esc`.
- **Recherche inversée `Ctrl+R` et persistance** : filtre en direct l'historique de session et les entrées stockées dans `localStorage` (`dsh.composer-history.v1`, `.snippets.v1`, `.templates.v1`, `.insights.v1`).
- **Snippets et modèles dynamiques** : gérez vos prompts récurrents via `/save` et `/load`, avec expansion des variables `{{workspace}}`, `{{session}}`, `{{draft}}` et indicateurs de réutilisation.
- **Sensibilité à la compaction et sauvegarde JSON** : détecte les résumés `[compacted] …` avec indice `/compact` et exporte/importe des sauvegardes JSON (`schemaVersion: 1`).

## Fonctionnement

![Flux de dsh-composer-history](docs/assets/dsh-composer-history-flow-v5-light.svg)

Le plugin s'exécute exclusivement dans le client Web du navigateur : il écoute les touches du compositeur, interroge la mémoire de session et les index `localStorage`, et n'écrit le résultat que via `setDraft` dans la zone de brouillon — jamais d'envoi automatique.

## Commandes, outils et interface

| Entrée | Déclencheur | Rôle |
| --- | --- | --- |
| `ArrowUp` / `ArrowDown` | Touches en bordure du compositeur | Parcourt l'historique en sauvegardant et restaurant le brouillon |
| `Esc` | Touche en mode historique | Quitte immédiatement l'historique et restaure le brouillon et le curseur |
| `Ctrl+R` | Raccourci du compositeur | Ouvre la recherche inversée incrémentale sur l'historique et les snippets |
| `/save` | Commande slash | Enregistre le brouillon courant ou un texte comme snippet réutilisable |
| `/load` | Commande slash | Recherche et déploie un snippet ou modèle dynamique dans le brouillon |

## Configuration

Voici les 7 clés les plus courantes ; les 25 clés complètes, types et valeurs par défaut figurent dans [docs/configuration.md](docs/configuration.md).

| Clé | Type | Défaut | Description |
| --- | --- | --- | --- |
| `recallWithDraft` | `boolean` | `true` | Autorise le rappel par flèches en bordure même lorsqu'un brouillon est présent |
| `restoreOnEscape` | `boolean` | `true` | Restaure le brouillon initial lorsqu'on appuie sur `Esc` pendant la navigation |
| `edgeMode` | `'line' \| 'caret'` | `'line'` | Mode de détection de bordure du curseur pour déclencher le rappel |
| `maxHistory` | `number` | `200` | Nombre maximal d'entrées d'historique conservées localement |
| `historyScope` | `'session' \| 'workspace' \| 'global'` | `'workspace'` | Portée de persistance et de rappel de l'historique |
| `enableSearch` | `boolean` | `true` | Active la superposition de recherche inversée `Ctrl+R` |
| `maxSnippets` | `number` | `100` | Nombre maximal de snippets enregistrés localement |

## Limites de sécurité, permissions et restrictions connues

- **Permissions déclarées** : utilise uniquement `browser:local-storage` ; aucun trafic réseau, aucune écriture sur le disque hôte, aucun sous-processus.
- **Écriture UI uniquement** : toute sélection ou expansion passe uniquement par `setDraft` et ne soumet jamais de message sans action explicite.
- **Limites d'environnement** : réservé à DSH Web GUI (non applicable à `dsh tui`) ; exportez une sauvegarde JSON avant d'effacer les données de site du navigateur.

## Compatibilité

DSH `>=0.4.0-rc.1 <0.5.0-0` (compatible `0.4.1-alpha.1` mode PTC par défaut) · Node `^24.22.3 || >=26.13.1` · Client `web` · Protocole `harness-profile` · Licence `Apache-2.0`

## Avancé et extensibilité

- **Variables de modèle** : combinez `{{workspace}}`, `{{session}}` et `{{draft}}` pour envelopper votre brouillon dans un modèle de revue ou de diagnostic.
- **Migration multi-navigateurs** : exportez un fichier JSON `schemaVersion: 1` puis réimportez-le dans une autre instance DSH Web UI.

## FAQ

**Q : Appuyer sur `↑` dans un texte multiligne déclenche-t-il l'historique par erreur ?**  
Non : le mode par défaut `edgeMode: 'line'` n'agit que lorsque le curseur est sur la première (ou dernière) ligne.

**Q : Le rappel d'historique écrase-t-il mon brouillon en cours ?**  
Non : le premier appui sur `↑` met en réserve le brouillon et la position du curseur ; revenez en bas avec `↓` ou appuyez sur `Esc` pour tout récupérer.

## Écosystème et interopérabilité

`dsh-composer-history` appartient à la famille de plugins PerryLink DSH et fonctionne aux côtés de `dsh-output-styles` ou `dsh-translate`. Consultez le catalogue complet dans [docs/family.md](docs/family.md).

## Développement et licence

```sh
pnpm install
pnpm run check
```

Distribué sous licence [Apache-2.0](LICENSE).
