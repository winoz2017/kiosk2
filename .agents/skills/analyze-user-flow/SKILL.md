---
name: analyze-user-flow
description: 이미지에서 확인한 화면의 구성, 시각적 특징, 상태와 사용자 흐름을 분석한다.
---

# 입력
`docs/research/evidence.json`, `docs/research/screen-inventory.json`과 해당 원본 이미지를 확인한다.

# 실행
1. 화면별 정보 순서, 배치와 정렬, 반복 UI, 색상·글자 크기·간격의 상대적 차이를 분석한다.
2. 같은 화면의 상태 변화와 독립 화면을 구분한다. 시작, 주요 행동, 전환, 취소와 완료가 보이면 화면 ID에 연결한다.
3. 관찰 근거와 추정한 동작, 반응형 배치 등 구현 제안을 구분한다. 정적 화면은 전환을 비워 둔다.

# 출력과 검증
- `docs/research/reference-analysis.md`에 화면별 구성과 스타일 구현 기준을 작성한다.
- `docs/ux/user-flow.md`에 주요 동작과 제약을 정리한다.
- `docs/ux/screen-flow.json`에 screens, start, end, transitions를 기록한다. 전환마다 source, target, event, status를 포함한다.
- 화면 목록을 원본과 대조하고 시작·종료·전환 대상이 모두 유효한지 검증한다.
