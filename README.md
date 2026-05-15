# 연 YouTube 분석기

YouTube 영상 자막을 AI(Claude / ChatGPT / Gemini)로 자동 분석하는 웹 앱.

## 특징

- 단일 HTML 파일 — 의존성 없음, 어떤 브라우저에서도 즉시 작동
- YUV3.1 통합 규격 준수 (권한 4계층 · 학생 본인 확인 · 자동 업데이트 등)
- 7개 탭 — AI Analysis / Transcript / Obsidian / HTML 보기 / 타임라인 / 챕터 / 책자
- 9가지 export — 마크다운·텍스트·Obsidian·Notion·Google Docs·HTML·MD·인쇄·책자
- 모바일·태블릿·PC 반응형

## 권한 계층 (yuv3.1 §2)

| 계층 | 인증 | 접근 |
|------|------|------|
| 서버 관리자 (연소사님) | 본인 ID/PW | API 키 관리, 모든 기능 |
| 학원(지점) 관리자 | 6자리 코드 `123400` | 학생·선생님 관리 |
| 선생님 | 6자리 코드 `123450` | 학생 본인 확인, 수업 도우미 |
| 학생 | 6자리 코드 `100001`~ | 학습 기능만 (10일 유예 본인 확인) |
| 일반 회원 | ID/PW 회원가입 | 분석 기능 (서버 호출) |

## 배포

Cloudflare Pages + (선택) Cloudflare Workers + Firebase

```
push to GitHub → Cloudflare Pages 자동 빌드 → 전세계 CDN
```

## 자동 업데이트 (yuv3.1 §18)

`version.json`을 갱신하면 5분 안에 모든 사용자 앱이 자동으로 새 버전.

## 로컬 개발

`index.html`을 브라우저로 직접 열면 됨 (file:// 가능).
호스팅 시에만 활성화되는 기능:
- 구글 OAuth 로그인
- Service Worker 자동 업데이트
- y_accounts 서버 SSO
- 6자리 코드 서버 검증
