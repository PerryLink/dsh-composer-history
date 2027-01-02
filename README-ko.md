# dsh-composer-history

> 터미널처럼 ↑ 키로 이전 프롬프트를 불러오세요 — 작성 중이던 초안은 한 글자도 잃지 않습니다.

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · **한국어** · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-composer-history
```

![DSH Web UI 실제 스크린샷: 실시간 세션에서 열린 Ctrl+R 역방향 검색 오버레이](docs/assets/dsh-composer-history-hero-real.png)

## 소개

`dsh-composer-history`는 DeepSeek Harness Web GUI 컴포저용 브라우저 측 입력 기록 플러그인입니다. 메시지 전송 방식을 바꾸지 않고 경계 우선 `ArrowUp` / `ArrowDown` 기록 호출, 미전송 초안 임시 보관 및 `Esc` 복원, 브라우저 `localStorage` 영구 저장, `Ctrl+R` 역방향 검색, 스니펫/템플릿 라이브러리, 재사용 인사이트, 압축 요약 인식 및 버전 관리 JSON 백업을 제공합니다.

## 빠른 시작

1. Web 프로필에 플러그인을 설치합니다:

```sh
dsh plugin --profile web add dsh-composer-history
```

2. DSH Web GUI를 새로고침하거나 재시작하면 컴포저 입력창에 자동으로 연결됩니다.
3. 입력창 첫 줄에서 `↑`로 이전 기록을 불러오고, `↓`나 `Esc`로 작성 중이던 초안으로 돌아가거나 `Ctrl+R`로 역방향 검색 오버레이를 여세요.

## 핵심 기능

- **경계 우선 호출과 무손실 초안 보관**: 커서가 첫 줄 또는 마지막 줄 경계에 있을 때만 방향키를 가로채며, 탐색 전에 `{ draft, caret }`를 저장하고 `Esc` 또는 맨 아래 복귀 시 즉시 복원합니다.
- **`Ctrl+R` 역방향 검색과 영구 저장**: 세션 기록과 브라우저 `localStorage` 영구 항목(`dsh.composer-history.v1`, `.snippets.v1`, `.templates.v1`, `.insights.v1`)을 증분 필터링합니다.
- **스니펫 라이브러리와 동적 템플릿**: `/save`와 `/load`로 자주 쓰는 프롬프트를 관리하고 `{{workspace}}`, `{{session}}`, `{{draft}}` 변수 확장과 재사용 통계를 지원합니다.
- **압축 인식 및 버전화 백업**: 세션 압축 후의 `[compacted] …` 요약을 인식해 `/compact` 힌트를 제공하고, `schemaVersion: 1` JSON 가져오기/내보내기를 지원합니다.

## 동작 방식

![dsh-composer-history 워크플로](docs/assets/dsh-composer-history-flow-v5-light.svg)

이 플러그인은 브라우저 Web 클라이언트 내부에서만 실행됩니다. 컴포저 키 입력과 슬래시 접두사를 감지해 메모리 기록과 `localStorage` 인덱스를 조회하며, 모든 선택 및 템플릿 확장은 오직 `setDraft`로 입력창 초안만 갱신하고 메시지를 자동 전송하지 않습니다.

## 명령어, 도구 및 UI

| 진입점 | 트리거 | 설명 |
| --- | --- | --- |
| `ArrowUp` / `ArrowDown` | 컴포저 경계 키 | 경계 우선으로 입력 기록을 탐색하며 미전송 초안을 자동 보관 및 복원 |
| `Esc` | 기록 탐색 중 키 | 기록 탐색을 즉시 종료하고 이전 초안과 커서 위치를 복원 |
| `Ctrl+R` | 컴포저 단축키 | 증분 역방향 검색 오버레이를 열어 기록과 스니펫을 필터링 |
| `/save` | 슬래시 명령어 | 현재 초안이나 지정 텍스트를 재사용 스니펫으로 저장 |
| `/load` | 슬래시 명령어 | 저장된 스니펫이나 동적 템플릿을 검색해 초안에 전개 |

## 설정

가장 자주 쓰는 핵심 설정 키 7개입니다. 전체 25개 키와 타입·기본값은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

| 설정 키 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `recallWithDraft` | `boolean` | `true` | 미전송 초안이 있을 때도 경계 방향키로 기록을 불러올지 여부 |
| `restoreOnEscape` | `boolean` | `true` | 기록 탐색 상태에서 `Esc`를 누르면 원래 초안을 복원할지 여부 |
| `edgeMode` | `'line' \| 'caret'` | `'line'` | 기록 호출을 트리거하는 커서 경계 판정 모드 |
| `maxHistory` | `number` | `200` | 브라우저 로컬에 유지할 최대 기록 개수 |
| `historyScope` | `'session' \| 'workspace' \| 'global'` | `'workspace'` | 기록 영구 저장 및 호출 범위 |
| `enableSearch` | `boolean` | `true` | `Ctrl+R` 역방향 검색 오버레이 활성화 여부 |
| `maxSnippets` | `number` | `100` | 로컬 스니펫 라이브러리에 저장할 최대 항목 수 |

## 보안 경계, 권한 및 알려진 제한 사항

- **선언된 권한**: `browser:local-storage`만 사용하며 외부 네트워크 전송, 호스트 파일 쓰기, 하위 프로세스 실행이 전혀 없습니다.
- **순수 UI 쓰기**: 모든 기록 호출·검색 선택·템플릿 전개는 `setDraft`로 초안만 채우며 사용자 확인 없이 자동 전송하지 않습니다.
- **환경 제한**: DSH Web GUI 전용(`dsh tui` 미지원)이며 브라우저 사이트 데이터를 지우기 전에 내장 JSON 내보내기로 백업해야 합니다.

## 호환성

DSH `>=0.4.0-rc.1 <0.5.0-0`(`0.4.1-alpha.1` 기본 PTC 모드 호환) · Node `^24.22.3 || >=26.13.1` · 클라이언트 `web` · 프로토콜 `harness-profile` · 라이선스 `Apache-2.0`

## 확장 및 고급 활용

- **템플릿 변수 조합**: 스니펫에 `{{workspace}}`, `{{session}}`, `{{draft}}`를 넣어 현재 초안을 정형화된 리뷰/디버깅 템플릿으로 감쌀 수 있습니다.
- **기기 간 마이그레이션**: `schemaVersion: 1` JSON 백업을 내보내 다른 브라우저의 DSH Web UI에서 한 번에 복원할 수 있습니다.

## FAQ

**Q: 여러 줄을 입력할 때 `↑`를 누르면 실수로 기록이 불러와지나요?**  
기본 `edgeMode: 'line'`은 커서가 첫 번째 줄(또는 마지막 줄)에 있을 때만 작동하므로 여러 줄 중간에서 커서를 이동하는 데 지장이 없습니다.

**Q: 기록을 불러오면 작성 중이던 내용이 덮어씌워지나요?**  
아니요. 처음 `↑`를 누를 때 초안과 커서 위치가 자동 보관되며, `↓`로 맨 아래로 돌아오거나 `Esc`를 누르면 그대로 복원됩니다.

## 생태계 및 상호운용성

`dsh-composer-history`는 PerryLink DSH 플러그인 패밀리의 구성원으로 `dsh-output-styles`, `dsh-translate` 등 Web UI 플러그인과 자연스럽게 함께 동작합니다. 전체 목록은 [docs/family.md](docs/family.md)에서 확인할 수 있습니다.

## 개발 및 라이선스

```sh
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다.
