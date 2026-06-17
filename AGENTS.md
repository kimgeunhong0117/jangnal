# AGENTS.md

- 이 프로젝트는 요리 유튜브 칼로리 분석 사이트다.
- API 키는 절대 클라이언트에 노출하면 안 된다.
- 서버 API Route에서만 비공개 키를 사용한다.
- `NEXT_PUBLIC_` 접두사는 공개 가능한 값에만 사용한다.
- 유료 Vision API는 기본 비활성화다.
- 광고는 placeholder 우선이다.
- API 키가 없으면 데모 모드로 동작해야 한다.
- 모든 사용자 표시 메시지는 한국어로 작성한다.
- API 오류가 나도 앱 전체가 죽지 않게 처리한다.
- 코드를 수정한 뒤 `npm run lint`, `npm run typecheck`, `npm run build`를 실행한다.
