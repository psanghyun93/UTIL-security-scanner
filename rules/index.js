/**
 * 보안 스캔 규칙 정의 모듈
 */
module.exports = [
  {
    id: 'AUTH-1-JWT-CONFIG',
    category: '인증 & 인가',
    name: 'JWT 보안 설정 누락',
    description: '토큰 만료 정책 또는 Secret Key 설정을 검사합니다.',
    pattern: /expiresIn\s*:\s*['"](?!([1-9][0-9]*[mh]))[^'"]+['"]/gi,
    bestPractice: 'Access: 15m~1h, Refresh: 7d~30d 권장'
  },
  {
    id: 'DATA-1-WEAK-CRYPTO',
    category: '데이터 보호',
    name: '취약한 암호화 알고리즘',
    description: 'MD5, SHA-1 등 취약한 해시 알고리즘 사용을 검사합니다.',
    pattern: /(md5|sha1)\s*\(/gi,
    bestPractice: 'Bcrypt 또는 Argon2 사용 필수'
  },
  {
    id: 'DATA-2-HARDCODED-SECRET',
    category: '데이터 보호',
    name: '하드코딩된 민감 정보',
    description: 'API Key, Password 등 민감 정보가 소스코드에 노출되었는지 검사합니다.',
    pattern: /(password|secret|api_key|access_key|token|aitest123)\s*[:=]\s*['"][^'"]{8,}['"]/gi,
    excludeFiles: ['.env', 'package.json', 'swagger.json', 'CHECKLIST.md', 'RESPONSE.html', 'README.md'],
    bestPractice: 'KMS 연동 또는 환경변수(.env) 관리 필수'
  },
  {
    id: 'INJECT-1-SQLI',
    category: '입력값 검증',
    name: 'SQL Injection 취약점',
    description: '문자열 결합 방식의 쿼리 작성을 탐지합니다.',
    pattern: /query\s*\(\s*`[^`]*\$\{.*\}[^`]*`|query\s*\(\s*['"].*\+.*['"]\s*\)/gi,
    bestPractice: 'Parameterized Query ($1, $2) 사용 필수'
  },
  {
    id: 'INJECT-2-CMD-INJECT',
    category: '입력값 검증',
    name: '명령어 인젝션(RCE)',
    description: '외부 데이터가 시스템 커맨드로 직접 결합되는지 검사합니다.',
    pattern: /(exec|spawn|system)\s*\(\s*[^)]*\$\{.*\}[^)]*\)/gi,
    bestPractice: '입력값 화이트리스트 필터링 또는 execFile 사용'
  },
  {
    id: 'CONFIG-1-DEBUG-API',
    category: '인프라 & 설정',
    name: '개발용 엔드포인트 노출',
    description: '운영 환경에서 제외되어야 할 테스트 API를 검사합니다.',
    pattern: /\/token\/test\//gi,
    bestPractice: '운영 배포 시 해당 라우트 소스 제외 또는 NODE_ENV 가드 필수'
  },
  {
    id: 'LOG-1-SENSITIVE-LOG',
    category: '보안 관제',
    name: '로그 내 민감정보 노출',
    description: '로그 출력 시 토큰이나 비밀번호가 포함되는지 검사합니다.',
    pattern: /console\.(log|error|warn|info)\s*\([^)]*(token|password|secret|key)[^)]*\)/gi,
    bestPractice: '로깅 시 Masking 레이어 적용 또는 특정 필드 제외'
  }
];
