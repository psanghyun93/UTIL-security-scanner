# OnlyItems 엔터프라이즈 보안 체크리스트 (Security Checklist)

본 문서는 OnlyItems 백엔드 프로젝트의 보안 품질을 보장하기 위한 종합 체크리스트입니다. `security-scanner` 프로그램을 통해 코드 레벨에서 자동 검증하거나, 육안 심사를 통해 관리합니다.

| 대분류 | 중분류 | 세부 검증 항목 (Checklist Item) | 발생 가능한 취약점 | 대응 가이드라인 (Best Practice) |
| :--- | :--- | :--- | :--- | :--- |
| **인증 & 인가** | 세션 및 토큰 | - JWT Secret Key 복잡성 및 알고리즘 검증<br>- 토큰 만료 정책(Access/Refresh) 분리<br>- 로그아웃 시 서버 측 블랙리스트 처리 | Broken Authentication (CWE-287) | - RS256(비대칭키) 권장<br>- Refresh Token Rotation(RTR) 도입<br>- Redis 기반 블랙리스트 구현 |
| | 권한 검증 | - 수평적/수직적 권한 상승 방지<br>- 파라미터 조작(ID 변조) 접근 통제 | IDOR / BOLA (CWE-639) | - 백엔드 미들웨어 권한 교차 검증<br>- UUIDv4 또는 Hash ID 사용 권장 |
| **데이터 보호** | 암호화 알고리즘 | - 솔트(Salt) 및 키 스트레칭 적용<br>- 양방향 암호화 알고리즘 적절성 | Cryptographic Failures (CWE-327) | - MD5, SHA-1 금지 (Bcrypt/Argon2 필수)<br>- AES-256-GCM 채택<br>- KMS 연동 관리 |
| | 민감 정보 마스킹 | - 개인정보 전송 시 마스킹 처리<br>- 로그 내 평문 노출 여부 | Sensitive Data Exposure (CWE-200) | - 마스킹 필터 레이어 구성<br>- Pattern Layout 정규식 마스킹 |
| **입력값 검증** | 쿼리 및 명령 | - 화이트리스트 기반 유효성 검증<br>- 변수 결합 패턴 검증 | SQLi / RCE (CWE-89, CWE-78) | - Parameterized Query 필수<br>- SAST 도구 활용 차단 |
| | 파일 업로드 | - 확장자 및 MIME Type 검증<br>- 업로드를 통한 DDoS 방어 | Unrestricted File Upload (CWE-434) | - 화이트리스트 방식 확장자 체크<br>- 저장소 실행 권한 박탈 및 서버 분리 |
| **인프라 & 설정** | 안전하지 않은 설정 | - 개발용 엔드포인트(Swagger 등) 노출<br>- HTTP 헤더 내 기술 스택 정보 노출 | Security Misconfiguration (CWE-16) | - 운영 환경 Swagger 제외<br>- X-Powered-By 등 헤더 삭제 |
| | 의존성 | - 오픈소스 취약점 포함 여부<br>- Typo-squatting 방어 | Vulnerable Components (CWE-1395) | - SCA 도구 탑재<br>- 검증된 Private 레포지토리 사용 |
| **보안 관제** | 추적 및 로깅 | - 감사 로그(Audit Log) 생성<br>- Trace-ID 기반 추적성 확보 | Insufficient Logging (CWE-778) | - 변조 불가능한 중앙 저장소 전송<br>- 모든 요청에 고유 ID 부여 |

---
*마지막 업데이트: 2026-06-16*
