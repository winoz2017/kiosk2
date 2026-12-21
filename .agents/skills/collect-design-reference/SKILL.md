---
name: collect-design-reference
description: 지정한 로컬 이미지를 직접 열어 화면 경계와 보이는 요소를 기록한다.
---

# 입력
.codex/pipeline.toml의 `$source_images` 목록을 사용한다.

# 실행
1. 각 원본을 읽기 전용으로 열어 실제 표시 여부, 경로, 픽셀 크기, SHA-256을 확인한다. 누락되거나 판독할 수 없는 파일은 경로와 사유를 보고한다.
2. 이미지를 직접 보고 단일 화면 또는 여러 화면의 경계를 확인한다. 화면마다 고유 ID를 부여하고 출처 이미지, 대략적인 좌상단 좌표와 폭·높이를 기록한다.
3. 보이는 문구와 선택 상태, 반복 요소를 기록한다. 읽히지 않는 문구는 미확인으로 표시한다. 실제 CSS와 서체는 이미지로 확정하지 않는다.

# 출력과 검증
- `docs/research/evidence.json`에 원본별 경로·크기·해시와 관찰 근거를 기록한다.
- `docs/research/screen-inventory.json`에 화면별 id, observed, boundsXYWH를 기록한다. 여러 이미지라면 각 화면에 source도 기록한다.
- 모든 이미지가 포함되고 화면 ID가 중복되지 않으며 경계가 이미지 안에 있는지 확인한다.
