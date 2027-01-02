# dsh-composer-history

> Pulsa ↑ para recuperar indicaciones como en una terminal, sin perder nunca el borrador que estabas escribiendo.

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · **Español** · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![npm](https://img.shields.io/npm/v/dsh-composer-history?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-composer-history) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-composer-history/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-composer-history/actions/workflows/ci.yml) [![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm downloads](https://img.shields.io/npm/dm/dsh-composer-history?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-composer-history) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-composer-history?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-composer-history?ref=badge)

```sh
dsh plugin --profile web add dsh-composer-history
```

> Complemento comunitario, no afiliado a DeepSeek. Repositorio canónico: [PerryLink/dsh-composer-history](https://github.com/PerryLink/dsh-composer-history) ([espejo en Gitee](https://gitee.com/perrylink/dsh-composer-history)).

![DSH Web UI real screenshot: Ctrl+R reverse-search overlay opened in a live session listing 6 history entries](docs/assets/dsh-composer-history-hero-real.png)

*Captura real de DSH Web UI: superposición de búsqueda inversa `Ctrl+R` abierta en una sesión activa listando 6 entradas del historial (1440×900, DSH `dsh-v0.3.0-rc.1`, 2026-12-13).*

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **19,901** (2026-08-14 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-08-14:2026-12-21/dsh-composer-history); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Introducción

`dsh-composer-history` es una capa de historial de entrada del lado del navegador para el compositor de la interfaz Web de DeepSeek Harness. Sin alterar el envío de mensajes, añade recuperación por bordes con `ArrowUp` / `ArrowDown`, guardado sin pérdida de `{ draft, caret }` y restauración con `Esc`, persistencia en `localStorage` del navegador, búsqueda inversa `Ctrl+R`, bibliotecas de fragmentos y plantillas, estadísticas de reutilización, resúmenes conscientes de compactación y copia de seguridad JSON versionada.

## Inicio rápido

1. Instala el complemento en tu perfil Web:

```sh
dsh plugin --profile web add dsh-composer-history
```

2. Recarga o reinicia la interfaz Web de DSH; el complemento se acopla automáticamente al campo de entrada del compositor.
3. Pulsa `↑` en la primera línea para recuperar indicaciones anteriores, pulsa `↓` o `Esc` para volver a tu borrador guardado, o pulsa `Ctrl+R` para abrir la superposición de búsqueda inversa.

## Capacidades principales

- **Recuperación por bordes y guardado sin pérdida del borrador**: Intercepta las teclas de flecha solo en los bordes superior/inferior, guarda `{ draft, caret }` antes de navegar el historial y lo restaura limpiamente al volver abajo o pulsar `Esc`.
- **Búsqueda inversa `Ctrl+R` y persistencia local**: Filtra de forma incremental las indicaciones de la sesión activa y las entradas en `localStorage` (`dsh.composer-history.v1`, `.snippets.v1`, `.templates.v1`, `.insights.v1`) entre recargas.
- **Fragmentos y plantillas dinámicas**: Guarda y expande indicaciones reutilizables con `/save` y `/load`, admitiendo las variables `{{workspace}}`, `{{session}}` y `{{draft}}` junto con estadísticas de reutilización.
- **Conciencia de compactación y respaldo versionado**: Reconoce resúmenes `[compacted] …` con avisos de `/compact` y exporta/importa copias de seguridad JSON con `schemaVersion: 1`.

## Cómo funciona

![dsh-composer-history workflow: key interception, draft stashing, localStorage history/snippet/template stores, and UI-only setDraft writes](docs/assets/dsh-composer-history-flow-v5-light.svg)

El complemento se ejecuta exclusivamente en el cliente Web: observa las pulsaciones del compositor y los prefijos con barra, consulta los turnos en memoria de la sesión más los almacenes particionados de `localStorage` y escribe las selecciones únicamente mediante `setDraft`, sin enviar mensajes automáticamente en nombre del usuario.

## Comandos, herramientas e interfaz

| Entrada | Activador | Propósito |
|---|---|---|
| `ArrowUp` / `ArrowDown` | Teclas en los bordes del compositor | Navegación del historial prioritaria por bordes con guardado y restauración automática del borrador |
| `Esc` | Al navegar el historial | Salir de la navegación del historial y restaurar el borrador y el cursor guardados |
| `Ctrl+R` | Atajo del compositor | Abrir la superposición de búsqueda inversa incremental en historial y fragmentos |
| `/save` | Comando barra del compositor | Guardar el borrador actual o el texto indicado como fragmento reutilizable |
| `/load` | Comando barra del compositor | Buscar y expandir fragmentos guardados o plantillas dinámicas en el borrador |

## Configuración

A continuación se muestran las 7 claves de configuración más comunes. Para las 25 claves, tipos y valores predeterminados, consulta [docs/configuration.md](docs/configuration.md).

| Clave | Tipo | Predeterminado | Descripción |
|---|---|---|---|
| `recallWithDraft` | `boolean` | `true` | Permitir recuperación de historial con flechas en bordes incluso con un borrador sin enviar |
| `restoreOnEscape` | `boolean` | `true` | Restaurar el borrador guardado al pulsar `Esc` durante la navegación del historial |
| `edgeMode` | `'line' \| 'caret'` | `'line'` | Regla de detección de borde para activar la recuperación con flechas |
| `maxHistory` | `number` | `200` | Número máximo de entradas del historial retenidas en el almacenamiento del navegador |
| `historyScope` | `'session' \| 'workspace' \| 'global'` | `'workspace'` | Alcance utilizado para particionar el historial persistido y la recuperación |
| `enableSearch` | `boolean` | `true` | Habilitar la superposición de búsqueda inversa `Ctrl+R` |
| `maxSnippets` | `number` | `100` | Número máximo de fragmentos retenidos en el almacenamiento local |

## Límites de seguridad, permisos y limitaciones conocidas

- **Permisos declarados**: Solo `browser:local-storage`; cero llamadas de red salientes, cero escrituras en el sistema de archivos del host y cero creación de subprocesos.
- **Escrituras de borrador solo en la interfaz**: Cada recuperación, selección de búsqueda o expansión de plantilla escribe únicamente mediante `setDraft` y nunca envía mensajes automáticamente.
- **Alcance del almacenamiento del navegador**: Borrar los datos del sitio o usar sesiones privadas/incógnito descarta `localStorage`; usa la exportación integrada de respaldo JSON para copias portátiles.

## Compatibilidad

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Client `web` · Protocol `harness-profile` · License `Apache-2.0`
<!-- automd:compat -->

## Extensiones y uso avanzado

- **Envoltorio de plantillas**: Usa `{{workspace}}`, `{{session}}` y `{{draft}}` dentro de fragmentos guardados para envolver un borrador en curso en una indicación estructurada de revisión o depuración.
- **Portabilidad entre navegadores**: Exporta una copia de seguridad JSON `schemaVersion: 1` para transferir historial, fragmentos y plantillas entre equipos o perfiles de navegador.

## Preguntas frecuentes

**P: ¿Pulsar `↑` dentro de una indicación multilínea saltará accidentalmente al historial?**
No. Con el valor predeterminado `edgeMode: 'line'`, la recuperación solo se activa cuando el cursor está en la primera (o última) línea, dejando intacto el movimiento normal del cursor en múltiples líneas.

**P: ¿Navegar por el historial sobrescribe mi mensaje a medio escribir?**
No. Tu borrador y la posición del cursor se guardan en la primera pulsación de `↑` y se restauran literalmente al bajar de nuevo o pulsar `Esc`.

## Ecosistema e interoperabilidad

`dsh-composer-history` forma parte de la familia de complementos DSH de PerryLink y se combina de forma natural con complementos de UX Web como `dsh-output-styles` y `dsh-translate`. Consulta el catálogo completo de 99 complementos en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```sh
pnpm install
pnpm run check
```

Con licencia [Apache-2.0](LICENSE).

<!-- automd:footer -->
