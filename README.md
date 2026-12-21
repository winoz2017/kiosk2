# 이미지 → 화면 분석 → 요구분석서 → HTML

프로젝트 루트에서 Codex에 다음과 같이 요청한다.

```text
design_agent로 img/전체보기.png를 확인하고 화면을 분석하고 요구분석서를 작성한 다음 HTML 페이지를 만들어줘.
```

다른 이미지는 요청에 경로를 지정하거나 [pipeline.toml](.codex/pipeline.toml)의 `source_images`를 변경한다. 기본 실행은 기존 분석 및 샘플 파일을 갱신한다.

| 단계 | 스킬 | 결과 |
|---|---|---|
| S01 이미지 확인 | collect-design-reference | 원본 정보와 화면 목록을 docs/research/에 저장 |
| S02 화면 분석 | analyze-user-flow | 화면 배치 및 스타일 분석과 docs/ux/의 사용자 흐름 |
| S03 요구분석서 작성 | create-requirements | [요구분석서](docs/requirements.md)에 화면별 요구사항과 인수 기준 기록 |
| S04 HTML 생성 | create-html-sample | [HTML 페이지](sample/index.html), CSS, JS 및 브라우저 검증 |

브라우저에서 `sample/index.html`을 직접 열 수 있다. 실행 기록은 [state.json](docs/pipeline/state.json)에 저장한다. 기록이 없으면 `full`로 시작한다.

- `design_agent로 mode: dry-run 점검해줘` — 파일을 변경하지 않고 준비 상태 확인
- `design_agent로 mode: resume 실행해줘` — 변경되거나 미완료인 단계부터 실행
- `design_agent로 mode: single, step: S03 실행해줘` — 검증된 화면 분석으로 요구분석서만 갱신
- `design_agent로 mode: single, step: S04 실행해줘` — 검증된 요구분석서로 HTML만 재생성

[실행 순서도](flow.md)에서 단계별 검증과 중단 조건을 확인할 수 있다. 모드는 [프로젝트 지침](AGENTS.md)에서 정한 요청 방식이다.
