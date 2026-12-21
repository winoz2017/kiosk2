# 이미지에서 HTML 페이지까지

[실행 계약](.codex/pipeline.toml)의 기본 모드인 `full`에서는 네 단계를 순서대로 실행한다. 요청에 이미지 경로가 없으면 [전체보기.png](img/전체보기.png)를 사용한다.

```mermaid
flowchart TD
    Start(["이미지 경로 확인"]) --> S01["S01 · 이미지 확인<br/>원본 크기와 해시 기록<br/>화면 영역과 고유 ID 지정"]
    S01 --> ImageOK{"모든 이미지가 열리고<br/>화면 경계와 ID가 유효한가?"}
    ImageOK -->|예| S02["S02 · 화면 분석<br/>배치와 시각적 특징 파악<br/>상태와 사용자 동작 연결"]
    S02 --> FlowOK{"원본과 화면 목록이 일치하고<br/>전환 대상이 유효한가?"}
    FlowOK -->|예| S03["S03 · 요구분석서 작성<br/>화면별 요구사항과 인수 기준 기록"]
    S03 --> ReqOK{"모든 화면과 전환에 근거가 있고<br/>기대 결과를 확인할 수 있는가?"}
    ReqOK -->|예| S04["S04 · HTML 페이지 생성<br/>HTML 구성과 CSS 배치 구현<br/>JS로 화면 전환과 모의 동작 연결"]
    S04 --> Browser["브라우저에서 확인<br/>키오스크 · 데스크톱 · 모바일"]
    Browser --> PageOK{"요구사항별 인수 기준을 충족하고<br/>콘솔 오류가 없는가?"}
    PageOK -->|예| Done(["완료 · sample/index.html"])
    ImageOK -->|아니요| Stop
    FlowOK -->|아니요| Stop
    ReqOK -->|아니요| Stop
    PageOK -->|아니요| Stop
    Stop["실패 또는 차단 상태 기록"] --> Report(["중단 사유와 재개 방법 안내"])

    classDef stage fill:#eaf2ff,stroke:#3461ab,color:#142d54
    classDef success fill:#dcfce7,stroke:#15803d,color:#14532d
    classDef issue fill:#fff1e6,stroke:#c2410c,color:#7c2d12
    class S01,S02,S03,S04 stage
    class Done success
    class Stop,Report issue
```

## 단계별 결과물

| 단계 | 스킬 | 생성 파일 |
|---|---|---|
| S01 | [collect-design-reference](.agents/skills/collect-design-reference/SKILL.md) | `docs/research/evidence.json` · `docs/research/screen-inventory.json` |
| S02 | [analyze-user-flow](.agents/skills/analyze-user-flow/SKILL.md) | `docs/research/reference-analysis.md` · `docs/ux/user-flow.md` · `docs/ux/screen-flow.json` |
| S03 | [create-requirements](.agents/skills/create-requirements/SKILL.md) | [docs/requirements.md](docs/requirements.md) |
| S04 | [create-html-sample](.agents/skills/create-html-sample/SKILL.md) | [sample/index.html](sample/index.html) · `sample/styles.css` · `sample/app.js` |

## 실행과 재개

`design_agent`는 단계별 검증 결과를 [state.json](docs/pipeline/state.json)에 기록한다. 필수 입력이나 도구가 없으면 `blocked`, 검증에 실패하면 `failed`로 기록하고 후속 단계를 중단한다.

- `dry-run`은 파일 변경 없이 입력, 스킬, 의존성과 예상 출력을 점검한다.
- `resume`은 검증을 통과하고 계약·스킬·입력·출력 해시가 모두 일치하는 단계만 재사용한다.
- `single`은 선행 결과가 유효할 때 지정한 단계만 실행한다.
