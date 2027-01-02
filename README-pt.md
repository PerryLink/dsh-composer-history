# dsh-composer-history

> Pressione ↑ para recuperar prompts como em um terminal — sem nunca perder o rascunho que você estava digitando.

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · **Português** · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![npm](https://img.shields.io/npm/v/dsh-composer-history?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-composer-history) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-composer-history/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-composer-history/actions/workflows/ci.yml) [![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm downloads](https://img.shields.io/npm/dm/dsh-composer-history?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-composer-history) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-composer-history?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-composer-history?ref=badge)

```sh
dsh plugin --profile web add dsh-composer-history
```

> Plugin comunitário, sem afiliação à DeepSeek. Repositório canônico: [PerryLink/dsh-composer-history](https://github.com/PerryLink/dsh-composer-history) ([espelho Gitee](https://gitee.com/perrylink/dsh-composer-history)).

![DSH Web UI real screenshot: Ctrl+R reverse-search overlay opened in a live session listing 6 history entries](docs/assets/dsh-composer-history-hero-real.png)

*Captura real da DSH Web UI: sobreposição de busca reversa `Ctrl+R` aberta em uma sessão ativa listando 6 entradas do histórico (1440×900, DSH `dsh-v0.3.0-rc.1`, 2026-12-13).*

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **19,901** (2026-08-14 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-08-14:2026-12-21/dsh-composer-history); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Introdução

`dsh-composer-history` é uma camada de histórico de entrada no navegador para o compositor da interface Web do DeepSeek Harness. Sem alterar o envio de mensagens, adiciona navegação nas bordas com `ArrowUp` / `ArrowDown`, preservação sem perdas de `{ draft, caret }` e restauração com `Esc`, persistência em `localStorage`, busca reversa `Ctrl+R`, bibliotecas de snippets e templates, métricas de reutilização, resumos cientes de compactação e backup JSON versionado.

## Início rápido

1. Instale o plugin no seu perfil Web:

```sh
dsh plugin --profile web add dsh-composer-history
```

2. Recarregue ou reinicie a DSH Web GUI; o plugin se acopla automaticamente ao campo do compositor.
3. Pressione `↑` na primeira linha para recuperar prompts anteriores, pressione `↓` ou `Esc` para voltar ao rascunho guardado, ou pressione `Ctrl+R` para abrir a sobreposição de busca reversa.

## Recursos principais

- **Recuperação nas bordas e preservação sem perdas do rascunho**: Intercepta setas apenas nas bordas superior/inferior, guarda `{ draft, caret }` antes de navegar no histórico e restaura tudo ao voltar para baixo ou pressionar `Esc`.
- **Busca reversa `Ctrl+R` e persistência local**: Filtra incrementalmente prompts da sessão ativa e entradas no `localStorage` (`dsh.composer-history.v1`, `.snippets.v1`, `.templates.v1`, `.insights.v1`) entre recarregamentos.
- **Snippets e templates dinâmicos**: Salve e expanda prompts reutilizáveis via `/save` e `/load`, com suporte às variáveis `{{workspace}}`, `{{session}}` e `{{draft}}` além de estatísticas de reuso.
- **Ciência de compactação e backup versionado**: Reconhece resumos `[compacted] …` com avisos de `/compact` e exporta/importa backups JSON com `schemaVersion: 1`.

## Como funciona

![dsh-composer-history workflow: key interception, draft stashing, localStorage history/snippet/template stores, and UI-only setDraft writes](docs/assets/dsh-composer-history-flow-v5-light.svg)

O plugin executa exclusivamente no cliente Web: observa teclas e prefixos de barra no compositor, consulta os turnos em memória da sessão mais os armazenamentos particionados em `localStorage`, e grava seleções apenas via `setDraft` — nunca enviando mensagens automaticamente pelo usuário.

## Comandos, ferramentas e interface

| Entrada | Gatilho | Finalidade |
|---|---|---|
| `ArrowUp` / `ArrowDown` | Teclas nas bordas do compositor | Navegação de histórico nas bordas com preservação e restauração automática do rascunho |
| `Esc` | Durante navegação no histórico | Sair da navegação e restaurar o rascunho e cursor preservados |
| `Ctrl+R` | Atalho do compositor | Abrir a sobreposição de busca reversa incremental no histórico e snippets |
| `/save` | Comando barra no compositor | Salvar o rascunho atual ou texto informado como snippet reutilizável |
| `/load` | Comando barra no compositor | Buscar e expandir snippets salvos ou templates dinâmicos no rascunho |

## Configuração

As 7 chaves de configuração mais comuns estão listadas abaixo. Para todas as 25 chaves, tipos e padrões, veja [docs/configuration.md](docs/configuration.md).

| Chave | Tipo | Padrão | Descrição |
|---|---|---|---|
| `recallWithDraft` | `boolean` | `true` | Permitir recuperação de histórico nas bordas mesmo com rascunho não enviado |
| `restoreOnEscape` | `boolean` | `true` | Restaurar o rascunho guardado ao pressionar `Esc` durante a navegação |
| `edgeMode` | `'line' \| 'caret'` | `'line'` | Regra de detecção de borda para acionar a recuperação com setas |
| `maxHistory` | `number` | `200` | Número máximo de entradas de histórico mantidas no armazenamento do navegador |
| `historyScope` | `'session' \| 'workspace' \| 'global'` | `'workspace'` | Escopo usado para particionar o histórico persistido e a recuperação |
| `enableSearch` | `boolean` | `true` | Habilitar a sobreposição de busca reversa `Ctrl+R` |
| `maxSnippets` | `number` | `100` | Número máximo de snippets mantidos no armazenamento local |

## Limites de segurança, permissões e limitações conhecidas

- **Permissões declaradas**: Apenas `browser:local-storage`; zero chamadas de rede externas, zero gravações no sistema de arquivos do host e zero criação de subprocessos.
- **Gravação de rascunho apenas na UI**: Toda recuperação, seleção de busca ou expansão de template grava apenas via `setDraft` e nunca envia mensagens automaticamente.
- **Escopo do armazenamento do navegador**: Limpar dados do site ou usar janelas privadas/anônimas descarta o `localStorage`; use a exportação integrada de backup JSON para cópias portáteis.

## Compatibilidade

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Client `web` · Protocol `harness-profile` · License `Apache-2.0`
<!-- automd:compat -->

## Extensões e uso avançado

- **Envolvimento com templates**: Use `{{workspace}}`, `{{session}}` e `{{draft}}` dentro de snippets salvos para envolver um rascunho em andamento em um prompt estruturado de revisão ou depuração.
- **Portabilidade entre navegadores**: Exporte um backup JSON `schemaVersion: 1` para transferir histórico, snippets e templates entre máquinas ou perfis de navegador.

## Perguntas frequentes

**P: Pressionar `↑` dentro de um prompt de várias linhas pulará acidentalmente para o histórico?**
Não. Com o padrão `edgeMode: 'line'`, a recuperação só dispara quando o cursor está na primeira (ou última) linha, preservando o movimento normal do cursor em textos multilinha.

**P: Navegar pelo histórico sobrescreve minha mensagem escrita pela metade?**
Não. Seu rascunho e a posição do cursor são guardados no primeiro `↑` e restaurados exatamente ao retornar para baixo ou pressionar `Esc`.

## Ecossistema e interoperabilidade

`dsh-composer-history` faz parte da família de plugins DSH da PerryLink e combina naturalmente com plugins de UX Web como `dsh-output-styles` e `dsh-translate`. Veja o catálogo completo de 99 plugins em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```sh
pnpm install
pnpm run check
```

Licenciado sob [Apache-2.0](LICENSE).

<!-- automd:footer -->
