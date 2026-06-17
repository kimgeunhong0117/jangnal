# YouTube Recipe Calorie Analyzer

YouTube 요리 영상 링크를 입력하면 제목, 설명, 댓글, 공개 자막/음성 전사, OCR 텍스트를 바탕으로 재료와 양을 추출하고, 공공 영양성분 API로 칼로리를 계산하는 Next.js 기반 웹앱입니다.

이 프로젝트는 **무료 우선 구조**로 시작하고, 광고 수익화를 붙일 수 있으며, 나중에 유료 Vision API로 분석 엔진만 교체할 수 있도록 분리된 구조를 사용합니다.

## 주요 기능

- YouTube 링크 분석
- 제목/설명/댓글/공개 자막 기반 무료 재료 추출
- 음성 전사 보강
- 브라우저 OCR 분석
- 재료 표준화 및 단위 변환
- 공공 영양성분 API 검색
- 총 칼로리 및 1인분 칼로리 계산
- 광고 placeholder 및 AdSense 준비
- 관리자 환경 점검 페이지
- 데모 모드와 실제 모드 자동 전환

## 무료 제작 구조

초기 운영은 비용을 최소화하도록 설계했습니다.

- YouTube API 키가 없으면 데모 데이터로 자동 전환합니다.
- 공개 자막/음성 전사가 있으면 우선 반영하고, 없으면 제목/설명/댓글 중심으로 계속 분석합니다.
- 식품영양성분 API 키가 없으면 데모 영양 데이터로 보완합니다.
- 브라우저 OCR은 사용자가 직접 업로드한 파일만 처리합니다.
- 서버에서 YouTube 영상을 무단 다운로드하지 않습니다.
- 분석 결과는 메모리 캐시와 사용량 제한으로 비용 폭주를 막습니다.

## 광고 수익화 구조

- `components/AdSlot.tsx`에 상단, 결과 중간, 하단, 모바일 광고 자리를 미리 준비했습니다.
- `NEXT_PUBLIC_ADS_ENABLED=false`면 placeholder만 보입니다.
- `NEXT_PUBLIC_ADS_ENABLED=true`이고 `NEXT_PUBLIC_ADSENSE_CLIENT_ID`가 있으면 `app/layout.tsx`에서 AdSense 스크립트를 삽입합니다.
- 슬롯 ID가 없으면 광고 대신 안내 placeholder가 표시됩니다.

## 실제 운영 전 준비물

- YouTube Data API 키
- 식품영양성분 DB API 키
- 조리식품 레시피 DB API 키
- 선택: USDA API 키
- AdSense 승인과 광고 클라이언트 ID
- 관리자 비밀번호
- 배포 플랫폼 환경변수 설정

## 환경변수 목록

`.env.example` 기준으로 아래 값을 사용합니다.

- `YOUTUBE_API_KEY`
- `FOOD_NUTRITION_API_KEY`
- `COOK_RECIPE_API_KEY`
- `USDA_API_KEY`
- `NUTRITION_DEMO_MODE`
- `YOUTUBE_DEMO_MODE`
- `ANALYZER_MODE`
- `PAID_VISION_ENABLED`
- `PAID_DAILY_COST_LIMIT`
- `NEXT_PUBLIC_ADS_ENABLED`
- `NEXT_PUBLIC_ADSENSE_CLIENT_ID`
- `NEXT_PUBLIC_ADS_SLOT_TOP`
- `NEXT_PUBLIC_ADS_SLOT_RESULT`
- `NEXT_PUBLIC_ADS_SLOT_BOTTOM`
- `ADMIN_PASSWORD`
- `DAILY_FREE_LIMIT`
- `NEXT_PUBLIC_SITE_URL`
- `CONTACT_EMAIL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `TEST_YOUTUBE_VIDEO_ID` 옵션

## 설치 방법

```bash
npm install
```

## 실행 방법

개발 서버:

```bash
npm run dev
```

정적 검사:

```bash
npm run lint
npm run typecheck
npm run build
```

샘플 점검:

```bash
npm run test:env
npm run test:nutrition
npm run test:youtube
```

## YouTube Data API 키 설정 방법

1. Google Cloud Console에서 프로젝트를 만듭니다.
2. YouTube Data API v3를 활성화합니다.
3. API 키를 생성합니다.
4. `.env.local` 또는 배포 플랫폼 환경변수에 `YOUTUBE_API_KEY`를 넣습니다.
5. 서버를 재시작합니다.

관련 파일:

- [`app/api/youtube/analyze/route.ts`](./app/api/youtube/analyze/route.ts)
- [`lib/youtube.ts`](./lib/youtube.ts)

## 식품영양성분 DB API 키 설정 방법

1. 공공데이터포털에서 식품영양성분 DB API를 신청합니다.
2. 발급받은 키를 `FOOD_NUTRITION_API_KEY`에 넣습니다.
3. 조리식품 레시피 DB를 함께 쓸 경우 `COOK_RECIPE_API_KEY`도 설정합니다.
4. 선택적으로 `USDA_API_KEY`를 추가합니다.

관련 파일:

- [`lib/nutritionSearch.ts`](./lib/nutritionSearch.ts)
- [`app/api/nutrition/search/route.ts`](./app/api/nutrition/search/route.ts)
- [`app/api/health/nutrition/route.ts`](./app/api/health/nutrition/route.ts)

## 조리식품 레시피 DB API 키 설정 방법

1. 공공데이터포털에서 조리식품 레시피 DB를 신청합니다.
2. 발급받은 키를 `COOK_RECIPE_API_KEY`에 넣습니다.
3. 재료별 계산이 애매할 때 완성 요리 기준 보조값으로 사용됩니다.

관련 파일:

- [`lib/nutritionSearch.ts`](./lib/nutritionSearch.ts)
- [`app/api/health/recipe/route.ts`](./app/api/health/recipe/route.ts)

## USDA API 키 설정 방법

1. USDA FoodData Central API 키를 발급합니다.
2. `USDA_API_KEY`를 설정합니다.
3. 한국 DB에서 결과가 약할 때 보조 검색으로 사용합니다.

관련 파일:

- [`lib/nutritionSearch.ts`](./lib/nutritionSearch.ts)
- [`app/api/health/usda/route.ts`](./app/api/health/usda/route.ts)

## `.env.local` 작성 예시

```bash
YOUTUBE_API_KEY=...
FOOD_NUTRITION_API_KEY=...
COOK_RECIPE_API_KEY=...
USDA_API_KEY=...
NUTRITION_DEMO_MODE=true
YOUTUBE_DEMO_MODE=true
ANALYZER_MODE=free
PAID_VISION_ENABLED=false
PAID_DAILY_COST_LIMIT=0
NEXT_PUBLIC_ADS_ENABLED=false
NEXT_PUBLIC_ADSENSE_CLIENT_ID=
NEXT_PUBLIC_ADS_SLOT_TOP=
NEXT_PUBLIC_ADS_SLOT_RESULT=
NEXT_PUBLIC_ADS_SLOT_BOTTOM=
ADMIN_PASSWORD=
DAILY_FREE_LIMIT=5
NEXT_PUBLIC_SITE_URL=https://your-domain.example
CONTACT_EMAIL=contact@your-domain.example
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## API 키 보안 주의사항

- `YOUTUBE_API_KEY`, `FOOD_NUTRITION_API_KEY`, `COOK_RECIPE_API_KEY`, `USDA_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`는 절대 클라이언트에 넣지 마세요.
- 서버 API Route에서만 사용해야 합니다.
- 로그와 화면에 키 값을 출력하지 마세요.
- 배포 후에도 키는 코드에 하드코딩하지 마세요.

## `NEXT_PUBLIC_` 사용 주의사항

- `NEXT_PUBLIC_`는 공개되어도 되는 값에만 사용합니다.
- 광고 ON/OFF, AdSense 클라이언트 ID, 광고 슬롯 ID, 사이트 URL 정도만 허용합니다.
- 비밀값은 `NEXT_PUBLIC_` 접두사를 붙이지 않습니다.

## 데모 모드와 실제 모드 차이

- `YOUTUBE_API_KEY`가 없거나 `YOUTUBE_DEMO_MODE=true`면 YouTube 분석은 데모 모드로 동작합니다.
- `FOOD_NUTRITION_API_KEY`가 없으면 식품영양성분 검색은 데모값으로 보완됩니다.
- `COOK_RECIPE_API_KEY`가 없으면 조리식품 레시피 검색은 데모값으로 보완됩니다.
- `USDA_API_KEY`는 보조 API라서 없으면 건너뜁니다.
- API 키를 넣고 서버를 재시작하면 실제 모드로 자동 전환됩니다.

## AdSense 신청 전 필요한 페이지

AdSense 승인을 위해 아래 페이지를 준비했습니다.

- `/privacy`
- `/terms`
- `/contact`
- `/calorie-dictionary`
- `/unit-converter`
- `/recipe-calories`

## AdSense 코드를 켜는 방법

1. `NEXT_PUBLIC_ADS_ENABLED=true`로 바꿉니다.
2. `NEXT_PUBLIC_ADSENSE_CLIENT_ID`를 넣습니다.
3. `NEXT_PUBLIC_ADS_SLOT_TOP`, `NEXT_PUBLIC_ADS_SLOT_RESULT`, `NEXT_PUBLIC_ADS_SLOT_BOTTOM`를 넣습니다.
4. 서버를 재시작합니다.
5. `components/AdSlot.tsx`의 자리 표시자가 실제 광고 슬롯으로 바뀝니다.

관련 파일:

- [`app/layout.tsx`](./app/layout.tsx)
- [`components/AdSlot.tsx`](./components/AdSlot.tsx)

## 관리자 페이지 사용법

### `/admin`

- 무료 분석 제한, 광고 ON/OFF, 유료 Vision 모드 전환, 캐시 삭제를 관리합니다.
- `ADMIN_PASSWORD`가 설정되어 있으면 인증이 필요합니다.

### `/admin/env-check`

- 각 환경변수의 설정 여부를 확인합니다.
- API 키 값은 절대 표시하지 않습니다.
- YouTube, 식품영양성분, 조리식품 레시피, USDA, 광고 설정을 각각 테스트할 수 있습니다.

관련 파일:

- [`app/admin/page.tsx`](./app/admin/page.tsx)
- [`app/admin/env-check/page.tsx`](./app/admin/env-check/page.tsx)
- [`app/api/admin/env-check/route.ts`](./app/api/admin/env-check/route.ts)

## Vercel 환경변수 설정 방법

1. Vercel 프로젝트 설정으로 이동합니다.
2. Environment Variables에 `.env.local`의 값을 그대로 넣습니다.
3. Production / Preview / Development 값을 각각 확인합니다.
4. 배포 후 서버 재시작 또는 재배포를 수행합니다.

## Cloudflare Pages로 옮길 때 확인할 점

- `Next.js App Router`와 `API Routes`가 모두 필요한지 확인합니다.
- 서버 전용 API 키는 서버 런타임에서만 읽도록 유지합니다.
- 브라우저 OCR은 클라이언트 번들에서 처리되므로 빌드 설정을 다시 확인합니다.
- 캐시와 rate limit은 메모리 기반이라 서버리스 환경에서는 별도 저장소로 바꾸는 것을 권장합니다.

## Vercel Hobby 주의사항

광고가 붙고 트래픽이 늘어날 수 있으면 Vercel Hobby 플랜은 부족할 수 있습니다.

- 함수 실행 제한
- 빌드 제한
- 캐시 유지 불안정
- 트래픽 급증 시 비용/제한 이슈

운영 단계에서는 플랜과 호출량을 같이 보세요.

## 정확도 한계

- 유튜브 설명란이 짧으면 재료 추출 정확도가 떨어질 수 있습니다.
- 댓글만 근거인 경우 신뢰도가 내려갑니다.
- OCR은 영상 품질과 프레임에 크게 영향을 받습니다.
- 공공 영양성분 API는 같은 재료라도 레코드가 여러 개일 수 있습니다.
- 조리법은 집/업로더마다 양이 달라질 수 있습니다.

## 법적 / 정책 주의사항

- YouTube 영상 파일을 서버에서 무단 다운로드하지 않습니다.
- 사용자가 직접 업로드한 파일만 브라우저에서 분석합니다.
- 공공 API 약관과 YouTube 정책을 확인하세요.
- 광고 정책과 개인정보처리방침을 실제 운영 전에 다시 점검하세요.

## 개인정보처리 관련 주의사항

- 문의 이메일, 관리자 비밀번호, 서비스 로그는 민감하게 다루세요.
- IP 기반 사용량 제한이 들어가므로 개인정보처리방침에 반영하는 것이 좋습니다.
- 실제 운영 전에는 쿠키, 로그, 트래킹 범위를 명확히 적어 두세요.

## 배포 후 체크리스트

- [ ] 사이트 접속 확인
- [ ] `/admin/env-check` 접속 확인
- [ ] `ADMIN_PASSWORD` 인증 확인
- [ ] `YOUTUBE_API_KEY` 설정 여부 확인
- [ ] YouTube API 테스트 성공 확인
- [ ] `FOOD_NUTRITION_API_KEY` 설정 여부 확인
- [ ] 식품영양성분 API 테스트 성공 확인
- [ ] `COOK_RECIPE_API_KEY` 설정 여부 확인
- [ ] 조리식품 레시피 API 테스트 성공 확인
- [ ] `USDA_API_KEY` 선택 설정 확인
- [ ] 광고 설정 상태 확인
- [ ] 데모 모드 off 확인
- [ ] 실제 유튜브 링크 분석 확인
- [ ] 계란/쌀밥/김치/식용유 칼로리 검색 확인
- [ ] 잘못된 유튜브 링크 오류 메시지 확인
- [ ] API quota 초과 시 메시지 확인
- [ ] 모바일 화면 확인
- [ ] 개인정보처리방침 확인
- [ ] 이용약관 확인
- [ ] 문의 페이지 확인
- [ ] AdSense 신청 전 콘텐츠 페이지 확인

## API 키만 넣고 작동 확인하는 순서

1. `.env.local` 또는 배포 환경변수에 API 키를 넣습니다.
2. 서버를 재시작합니다.
3. `/admin/env-check`에서 설정 여부를 확인합니다.
4. YouTube, 영양성분, 레시피, USDA 테스트 버튼을 눌러봅니다.
5. 홈 페이지에 실제 요리 영상 링크를 넣고 분석합니다.
6. 광고는 `NEXT_PUBLIC_ADS_ENABLED=true`일 때만 켭니다.

## 실제 API 연결 위치

- YouTube 분석: [`lib/youtube.ts`](./lib/youtube.ts), [`app/api/youtube/analyze/route.ts`](./app/api/youtube/analyze/route.ts)
- 영양성분 검색: [`lib/nutritionSearch.ts`](./lib/nutritionSearch.ts), [`app/api/nutrition/search/route.ts`](./app/api/nutrition/search/route.ts)
- 관리자 점검: [`app/api/admin/env-check/route.ts`](./app/api/admin/env-check/route.ts)
- 광고 렌더링: [`app/layout.tsx`](./app/layout.tsx), [`components/AdSlot.tsx`](./components/AdSlot.tsx)
- 무료/유료 전환: [`lib/analyzers/analyzerFactory.ts`](./lib/analyzers/analyzerFactory.ts), [`lib/analyzers/PaidVisionAnalyzer.ts`](./lib/analyzers/PaidVisionAnalyzer.ts)

## 나중에 유료 Vision API를 붙일 위치

- [`lib/analyzers/PaidVisionAnalyzer.ts`](./lib/analyzers/PaidVisionAnalyzer.ts)
- [`lib/analyzers/analyzerFactory.ts`](./lib/analyzers/analyzerFactory.ts)
- 필요 시 [`app/api/youtube/analyze/route.ts`](./app/api/youtube/analyze/route.ts)에서 선택 로직을 보강합니다.

## 현재 상태 요약

- 현재 구현된 기능: YouTube 분석, 공개 자막/음성 전사 보강, 영양 검색, 단위 변환, 칼로리 계산, 광고 placeholder, 관리자 페이지, 환경 점검 페이지
- 아직 mock/데모로 남아 있는 부분: 유료 Vision API 호출, 일부 공공 API의 결과가 없을 때의 데모 보완
- 나중에 확장할 기능: Supabase 캐시, 고도화된 OCR, 유료 Vision API, 사용자 계정 기능
