import type { ArchiveDesignCard, ExternalToolInfo, SessionId } from '../types';

export const DEFAULT_DESIGN_CARD: ArchiveDesignCard = {
  role: '영재교육원 교사',
  siteName: '김OO의 과학영재 수업 아카이브',
  schoolLevel: '중등',
  subject: '과학 (융합 주제: 데이터, 환경)',
  themeMood: '남색과 노랑, 차분한 학술 분위기',
  adminEmail: '',
  repoName: 'my-gifted-archive',
  vercelUrl: '',
  firebaseProjectId: '',
  initialItems: '오전의 P 기획서, R 보고서, 핵심 질문',
};

export const EXTERNAL_TOOLS: ExternalToolInfo[] = [
  {
    id: 'gemini',
    name: 'Gemini',
    metaphor: '프롬프트 설계팀',
    sessionLabel: '4교시 시작',
    purpose: '코딩 AI 프롬프트 전문가 팀(Sam·Jenny·Will) 스킬 등록 및 3단계 작업 프롬프트 생성',
    preCheck: '개인 구글 계정 로그인, 활동 저장 켜짐 확인 (학교 계정 사용 금지)',
    url: 'https://gemini.google.com',
    actionLabel: 'Gemini 열기',
  },
  {
    id: 'antigravity',
    name: 'Antigravity IDE',
    metaphor: '작업실',
    sessionLabel: '4–7교시',
    purpose: '말(프롬프트 1·2·3)로 지시하면 내 컴퓨터에서 아카이브 사이트 코드를 만들고 빌드 검증',
    preCheck: '설치 및 개인 구글 계정 로그인, 영어 이름 빈 폴더(예: C:\\archive) 준비',
    url: 'https://antigravity.google',
    actionLabel: 'Antigravity 안내 열기',
  },
  {
    id: 'github',
    name: 'GitHub',
    metaphor: '원본 보관소',
    sessionLabel: '4–5교시',
    purpose: '완성한 사이트 코드를 안전하게 보관하고 Vercel과 자동 연동하는 저장소',
    preCheck: '이메일 인증 완료, 터미널 8자리 코드 로그인 또는 새 저장소 직접 업로드',
    url: 'https://github.com/new',
    actionLabel: 'GitHub 열기',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    metaphor: '전시장',
    sessionLabel: '5교시',
    purpose: 'GitHub 저장소를 연결해 누구나 휴대전화로 열어볼 수 있는 .vercel.app 주소 공개',
    preCheck: 'Continue with GitHub로 가입, 무료 요금제(Hobby) 선택',
    url: 'https://vercel.com/new',
    actionLabel: 'Vercel 열기',
  },
  {
    id: 'firebase',
    name: 'Firebase 콘솔',
    metaphor: '출입 관리 · 소장 목록',
    sessionLabel: '6교시',
    purpose: '관리자 구글 로그인(Auth) 확인, 자료·초고 영구 저장(Firestore), 보안 규칙 적용',
    preCheck: '무료 Spark 요금제 사용 (Storage·Functions 등 결제 카드 필요 메뉴 금지)',
    url: 'https://console.firebase.google.com',
    actionLabel: 'Firebase 콘솔 열기',
  },
  {
    id: 'aistudio',
    name: 'Google AI Studio',
    metaphor: 'AI 조교 열쇠 발급',
    sessionLabel: '7교시',
    purpose: '내 아카이브 사이트의 AI 조교(gemini-3.5-flash-lite)용 Gemini API 키 발급',
    preCheck: '개인 구글 계정 약관 동의, 발급 키는 코드가 아닌 내 사이트 설정 창에만 저장',
    url: 'https://aistudio.google.com/apikey',
    actionLabel: 'AI Studio 키 발급 열기',
  },
];

export const CODING_PROMPT_TEAM_SKILL_TEXT = `# 코딩 AI 프롬프트 전문가 팀 (Sam, Jenny, Will)

코딩 AI(antigravity, Cursor, Claude Code 등)에게 제공할 고품질 프롬프트를 작성하는 전문가 팀 프롬프트입니다.

## 팀 구성 및 역할
- **Sam (프롬프트 아키텍트)**: 구조 설계, 컨텍스트 분석, 요구사항 명세, 모호성 제거
- **Jenny (기술 도메인 전문가)**: 코드 패턴, 기술 스택, 무료 요금제·보안·오류 처리, 베스트 프랙티스
- **Will (팀 리더 & 품질 관리)**: 최종 검토, 초보자 가독성 점검, 중복 제거, 실행 가능성 검증

## 워크플로우 프로세스
사용자가 코딩 작업을 요청하면 다음 3단계로 순차 협업하여 프롬프트를 생성합니다:

### 1단계: Sam의 구조 분석 및 설계
1. 작업 목적 및 범위 경계 정의, 예상 결과물 정의
2. 컨텍스트 요구사항 분석 및 의존성·제약사항 식별
3. 프롬프트 구조 설계 (배경/요구사항/제약/출력형식)
4. 모호성 제거 및 기본값 지정

### 2단계: Jenny의 기술적 강화
1. 기술 스택 및 호환성 명세
2. 코드 품질 가이드라인 및 에러 핸들링 전략
3. 데이터 구조 및 인터페이스 정의
4. 보안 및 무료 요금제 제약 검토

### 3단계: Will의 최종 검토 및 최적화
1. 모든 요구사항 반영 및 누락 보완
2. 코딩 입문자 기준 실행 가능성 및 쉬운 안내 문구 점검
3. 중복 제거 및 순서 최적화
4. 바로 복사해 붙여넣을 수 있는 최종 프롬프트 포맷팅`;

export function buildWorkOrderText(card: ArchiveDesignCard): string {
  const role = card.role.trim() || '영재교육원 교사';
  const siteName = card.siteName.trim() || '나만의 교육-연구 아카이브 및 콘텐츠 아이디어 사이트';
  const repoName = card.repoName.trim() || 'my-gifted-archive';
  const adminEmail = card.adminEmail.trim() || '본인관리자이메일@gmail.com';

  return `나는 [${role}]이며, 코딩 입문자 대상 4차시(4-7교시) 분량 수업에서 사용할 [${siteName}]를 만들려고 합니다.
입문자가 매 교시마다 눈에 보이는 결과물을 확인하며 흥미를 잃지 않도록, **Antigravity에 순서대로 복사해 붙여넣을 수 있는 3개의 단계별 프롬프트**를 작성해 주세요.

[내 아카이브 설계 카드]
- 사이트 이름: ${siteName}
- 학교급: ${card.schoolLevel || '중등'}
- 주 교과 및 융합 주제: ${card.subject || '과학'}
- 대표 색과 분위기: ${card.themeMood || '남색과 노랑, 차분한 학술 분위기'}
- 관리자 구글 계정: ${adminEmail}
- GitHub 저장소 이름: ${repoName}
- 처음 올릴 자료 3건: ${card.initialItems || '오전의 P 기획서, R 보고서, 핵심 질문'}

[사이트 최종 목표 기능]
- 내 교육-연구 자료(제목, 요약, 태그, 외부 파일/논문 링크)를 정리하고 열람하는 기능
- 새로운 콘텐츠 초고와 아이디어를 작성·관리하고, 3단계에서는 Gemini API로 AI 초고/아이디어를 생성하는 기능
- 방문자는 공개된 자료를 볼 수 있고, 글 작성·수정·삭제 및 AI 기능은 지정된 관리자 구글 계정만 사용할 수 있도록 권한 분리

[필수 기술 및 실패 방지 규칙]
1. 대상: Git, Node.js, GitHub CLI가 전혀 설치되어 있지 않은 코딩 완전 입문자
2. Vercel 배포 실패 방지 규칙 (매우 중요):
   - 기술 스택은 반드시 **Vite + React (JavaScript, TypeScript 사용 금지) + Tailwind CSS**로 고정 (빌드 에러 최소화)
   - 프로젝트 폴더를 이중으로 만들지 말고, 현재 작업 폴더 최상단(루트)에 바로 \`package.json\`이 위치하게 구성
   - 새로고침 404 방지를 위한 \`vercel.json\` 파일 자동 생성
   - GitHub에 푸시하기 전에는 반드시 \`npm run build\`를 실행하여 빌드 에러가 0건인지 확인한 뒤 푸시
3. Firebase 무료(Spark) 요금제 및 초보자 간편 연동 규칙:
   - 사용 가능: Firestore, Firebase Auth(Google 로그인)
   - 절대 사용 금지: Cloud Functions, Firebase Storage 등 결제 카드(Blaze 요금제)가 필요한 기능
   - 자료 업로드는 파일 직접 업로드 대신 Firestore 텍스트/마크다운 + 외부 URL(Google Drive 등) 링크 저장 방식 사용
   - 초보자가 어려워하는 \`.env\` 파일이나 Vercel 환경변수 설정은 절대 사용하지 말 것. 사용자가 Firebase 콘솔에서 복사해 붙여넣은 \`firebaseConfig\` 값을 \`src/firebase.js\` 파일에 직접 입력하여, 별도의 Vercel 설정 없이 GitHub 푸시만으로 바로 작동하게 구성
4. Gemini API 연동 규칙 (3단계 전용):
   - 사용 모델: \`gemini-3.5-flash-lite\`
   - 사용자가 화면의 설정 창에 본인의 Gemini API 키를 직접 입력하면, 프론트엔드에서 바로 Gemini API를 호출하는 방식 (백엔드 불필요)
   - 보안: Gemini API 키는 절대 코드나 GitHub에 저장하지 말고 브라우저 \`localStorage\`에만 저장하며, 호출 오류 시 원인을 쉬운 한국어로 안내

[출력 형식: 4차시 분량 수업에 맞춘 3개의 Antigravity용 프롬프트]
반드시 아래 3개 파트로 명확히 나누어, 각 파트마다 Antigravity에 바로 복사해 붙여넣을 수 있는 완성된 프롬프트 형태로 출력해 주세요.

---
### 프롬프트 1 (4~5교시용: 환경 세팅 + 사이트 제작 + GitHub 업로드 + Vercel 배포)
- 포함 내용:
  1) Antigravity가 사용자 OS(Windows/macOS)를 확인하고 \`Node.js\`, \`Git\`, \`GitHub CLI(gh)\` 설치 여부를 점검한 뒤, 없는 프로그램은 자동 설치
  2) \`git config\`(이름/이메일) 확인 및 \`gh auth login\` 실행 전, 터미널에 뜰 선택지와 브라우저 8자리 일회용 코드 입력 방법을 입문자 눈높이로 번호를 매겨 친절히 설명하고 로그인 완료를 기다리기
  3) Firebase나 Gemini API 없이, 샘플 데이터만으로 예쁘고 완전히 동작하는 사이트 UI(연구 자료 목록 + 아이디어/초고 작성 화면) 먼저 제작 및 로컬 확인
  4) \`npm run build\` 검증 후 GitHub에 공개(Public) 새 저장소(\`${repoName}\`) 자동 생성 및 푸시
  5) 사용자가 Vercel 웹사이트에서 GitHub 계정으로 로그인해 방금 올린 저장소를 연결·배포하는 클릭 순서를 쉬운 말로 단계별 안내

### 프롬프트 2 (6교시용: 기존 사이트에 Firebase 연동 및 자동 재배포)
- 포함 내용:
  1) 1단계에서 만든 사이트에 Firebase 연동 (Google 로그인 + Firestore 저장/불러오기 + 관리자 이메일 전용 쓰기 보안 규칙)
  2) Firebase 콘솔에서 직접 설정해야 할 항목(프로젝트 생성, Google 로그인 활성화, Firestore 생성, 웹 앱 등록 후 \`firebaseConfig\` 복사, 배포된 Vercel 주소를 승인된 도메인에 추가)을 체크리스트로 알기 쉽게 안내
  3) \`.env\` 파일이나 Vercel 환경변수 설정 없이, 사용자가 붙여넣은 \`firebaseConfig\` 값을 \`src/firebase.js\`에 직접 적용
  4) \`npm run build\` 검증 후 GitHub에 푸시하여 Vercel 자동 재배포 완료 확인

### 프롬프트 3 (7교시용: Gemini 3.5 Flash Lite API 추가 및 최종 배포)
- 포함 내용:
  1) 2단계까지 완성된 사이트의 '콘텐츠 초고 및 아이디어' 영역에 \`gemini-3.5-flash-lite\` 기반 AI 생성 기능 추가
  2) 관리자 로그인 시에만 보이는 'Gemini API 키 설정' UI 구현 (\`localStorage\`에만 저장, 소스코드·GitHub 저장 절대 금지)
  3) 연구 주제나 기존 자료를 바탕으로 AI가 아이디어·초고를 생성해 주고, 버튼 한 번으로 Firestore에 저장하는 기능 구현
  4) \`npm run build\` 검증 후 GitHub 푸시 및 Vercel 자동 재배포 최종 확인
---

각 프롬프트의 마지막에는 반드시 아래 두 문장을 포함해 주세요.
- "작업 중 내가 직접 클릭하거나 입력해야 할 단계가 나오면 어려운 개발 용어 대신 쉬운 말로 안내하고, 내가 완료했다고 답할 때까지 기다려 줘."
- "이 단계가 끝나면 내가 눈으로 확인할 체크리스트 3가지를 알려줘."`;
}

export function buildStarterPrompts(card: ArchiveDesignCard) {
  const siteName = card.siteName.trim() || '나만의 교육-연구 아카이브';
  const schoolLevel = card.schoolLevel || '중등';
  const subject = card.subject.trim() || '과학';
  const themeMood = card.themeMood.trim() || '남색과 노랑, 차분한 학술 분위기';
  const adminEmail = card.adminEmail.trim() || '본인관리자이메일@gmail.com';
  const repoName = card.repoName.trim() || 'my-gifted-archive';

  return {
    prompt1: `당신은 코딩 완전 입문자(${card.role || '영재교육원 교사'})를 돕는 친절한 페어 프로그래머입니다.
목표는 '${siteName}'의 1단계 버전(환경 세팅 + 샘플 데이터 기반 UI + GitHub 업로드 + Vercel 배포 안내)을 완성하는 것입니다.

[내 사이트 설계 정보]
- 사이트 이름: ${siteName}
- 대상 학교급 및 주 교과: ${schoolLevel} / ${subject}
- 대표 색과 분위기: ${themeMood}
- GitHub 저장소 이름: ${repoName} (Public 공개)

[절대 준수 규칙]
- 기술 스택은 반드시 Vite + React (JavaScript 전용, TypeScript 금지) + Tailwind CSS로 고정하세요.
- 프로젝트 폴더를 이중으로 만들지 말고, 현재 작업 폴더 최상단(루트)에 바로 package.json이 위치하게 만드세요.
- 새로고침 404 오류를 막기 위해 루트에 vercel.json 파일을 자동 생성하세요.
- GitHub에 푸시하기 전에 반드시 npm run build를 실행해 빌드 오류가 0건인지 확인하세요.

[순서대로 진행할 작업]
1. 내 컴퓨터 OS(Windows/macOS)를 확인하고 Node.js, Git, GitHub CLI(gh)가 설치되어 있는지 점검한 뒤, 없는 프로그램은 설치해 주세요.
2. git config(이름/이메일)를 확인하고 gh auth login을 실행하기 전에, 화면에 나올 선택지(GitHub.com -> HTTPS -> Yes -> Login with a web browser)와 8자리 일회용 코드 입력 방법을 번호로 친절히 안내한 뒤 내가 로그인을 끝낼 때까지 기다려 주세요.
3. Firebase나 Gemini API 없이, 샘플 교육·연구 자료(학교급·교과·유형 필터, 실시간 검색, 카드 상세 모달, 외부 Google Drive 링크 열기)와 연습용 관리자 모드(자료 추가, 아이디어·초고 탭)가 완전히 동작하는 UI를 만들고 로컬 주소(http://localhost)를 알려주세요.
4. 내가 화면을 확인하고 "좋아, 올려 줘"라고 답하면 npm run build 검증 후 GitHub에 '${repoName}' 공개 저장소를 만들고 푸시해 주세요.
5. 푸시가 끝나면 Vercel 웹사이트에서 Continue with GitHub 로그인 -> Add New -> Import -> Deploy 클릭 순서를 쉬운 말로 안내해 주세요.

작업 중 내가 직접 클릭하거나 입력해야 할 단계가 나오면 어려운 개발 용어 대신 쉬운 말로 안내하고, 내가 완료했다고 답할 때까지 기다려 줘.
이 단계가 끝나면 내가 눈으로 확인할 체크리스트 3가지를 알려줘.`,

    prompt2: `당신은 1단계에서 만든 '${siteName}'에 Firebase(무료 Spark 요금제)를 연동하는 친절한 페어 프로그래머입니다.

[절대 준수 규칙]
- 사용 가능: Firestore Database, Firebase Authentication(Google 로그인)만 사용하세요.
- 절대 사용 금지: Cloud Functions, Firebase Storage 등 결제 카드(Blaze 요금제)가 필요한 기능은 넣지 마세요.
- 파일 업로드는 직접 업로드 대신 Firestore 텍스트/마크다운과 외부 URL(Google Drive 뷰어 링크) 저장 방식을 유지하세요.
- .env 파일이나 Vercel 환경변수 설정은 절대 사용하지 마세요. 내가 복사해 주는 firebaseConfig 값과 관리자 이메일(${adminEmail})을 src/firebase.js 파일에 직접 넣어 GitHub 푸시만으로 바로 작동하게 해 주세요.

[순서대로 진행할 작업]
1. firebase 패키지를 설치하고 src/firebase.js를 만든 뒤, 공개 자료 컬렉션(archives 또는 resources)과 관리자 전용 초고 컬렉션(drafts)을 Firestore에 연결하세요.
2. 누구나 로그인 없이 공개 자료를 검색·열람할 수 있고, 관리자 계정(${adminEmail})으로 Google 로그인한 경우에만 자료 등록·수정·삭제, 예시 자료 모두 지우기, 초고 탭 접근이 가능하도록 권한을 분리하세요.
3. 내가 Firebase 콘솔에서 클릭해야 할 6단계(프로젝트 만들기, Firestore 서울 asia-northeast3 만들기, Google 로그인 켜기, 웹 앱 등록 후 firebaseConfig 복사, 보안 규칙 게시, Authentication 설정에 내 vercel.app 승인된 도메인 추가)와 Firestore 보안 규칙 코드를 알기 쉽게 안내해 주세요.
4. 내가 firebaseConfig와 관리자 이메일을 채팅에 붙여넣으면 src/firebase.js에 반영하고, npm run build로 오류 0건을 확인한 뒤 GitHub에 푸시하여 Vercel 자동 재배포를 확인해 주세요.

작업 중 내가 직접 클릭하거나 입력해야 할 단계가 나오면 어려운 개발 용어 대신 쉬운 말로 안내하고, 내가 완료했다고 답할 때까지 기다려 줘.
이 단계가 끝나면 내가 눈으로 확인할 체크리스트 3가지를 알려줘.`,

    prompt3: `당신은 2단계까지 완성된 '${siteName}'의 '콘텐츠 아이디어 · 초고' 영역에 AI 조교 기능을 추가하는 친절한 페어 프로그래머입니다.

[절대 준수 규칙]
- 사용 모델은 반드시 'gemini-3.5-flash-lite'로 고정하세요.
- 백엔드 서버 없이, 관리자가 사이트 화면의 [Gemini API 키 설정] 창에 본인 키를 입력하면 브라우저에서 직접 Gemini API를 호출하도록 구현하세요.
- Gemini API 키는 절대 코드 파일이나 GitHub에 저장하지 말고, 브라우저 localStorage에만 저장하세요. 키 보기·삭제 버튼도 함께 넣어 주세요.
- 호출 오류(400/401 키 오류, 429 무료 사용량 초과 등)가 발생하면 초보자가 이해할 수 있는 쉬운 한국어로 원인과 해결 방법을 보여 주세요.

[순서대로 진행할 작업]
1. 관리자(${adminEmail})로 로그인했을 때만 보이는 'AI 초고 · 아이디어 생성기' 영역을 추가하세요.
2. 교사가 먼저 아이디어나 핵심 질문을 2문장 이상 직접 입력해야 생성 버튼이 작동하도록 만들고, 연구 주제·콘텐츠 형식·기존 자료 참고 옵션을 고르면 탐구 질문, 활동 초안, 평가 관점을 구조화해 생성해 주세요.
3. AI가 만든 글에는 "AI 초안" 표시를 남기고, 교사가 내용을 검토·수정한 뒤 확인란에 체크해야 공개 자료(archives)로 저장하거나 초고(drafts)로 저장할 수 있게 구성하세요.
4. "학생 이름·학교·성적 등 개인정보는 입력하지 마세요" 안내 문구를 입력창 근처에 배치하세요.
5. npm run build 검증 후 GitHub에 푸시하여 Vercel 자동 재배포를 완료해 주세요.

작업 중 내가 직접 클릭하거나 입력해야 할 단계가 나오면 어려운 개발 용어 대신 쉬운 말로 안내하고, 내가 완료했다고 답할 때까지 기다려 줘.
이 단계가 끝나면 내가 눈으로 확인할 체크리스트 3가지를 알려줘.`,
  };
}

export function cleanDomainFromUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  return trimmed
    .replace(/^https?:\/\//i, '')
    .replace(/\/.*$/, '')
    .trim();
}

export function buildFirestoreRules(adminEmail: string): string {
  const email = adminEmail.trim() || '본인관리자이메일@gmail.com';
  return `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 관리자 이메일 확인 함수
    function isAdmin() {
      return request.auth != null
        && request.auth.token.email == "${email}";
    }

    // 열람실 (공개 자료): 누구나 읽기 가능, 관리자만 쓰기/수정/삭제 가능
    match /archives/{docId} {
      allow read: if true;
      allow write, update, delete: if isAdmin();
    }

    match /resources/{docId} {
      allow read: if true;
      allow write, update, delete: if isAdmin();
    }

    // 연구실 (초고 · 아이디어): 관리자 본인만 읽고 쓰기 가능
    match /drafts/{docId} {
      allow read, write: if isAdmin();
    }

    match /ideas/{docId} {
      allow read, write: if isAdmin();
    }
  }
}`;
}

export const GITHUB_CLI_ANSWERS = [
  { question: 'Where do you use GitHub?', answer: 'GitHub.com' },
  { question: 'What is your preferred protocol for Git operations?', answer: 'HTTPS' },
  { question: 'Authenticate Git with your GitHub credentials?', answer: 'Yes' },
  { question: 'How would you like to authenticate GitHub CLI?', answer: 'Login with a web browser' },
];

export const RESCUE_SENTENCES = [
  {
    situation: '빨간 오류가 나왔다',
    prompt: '이 오류가 무슨 뜻인지 쉬운 말로 설명하고 고쳐 줘: [오류 붙여넣기]',
  },
  {
    situation: '멈춘 것 같다',
    prompt: '지금 어디까지 했는지, 내가 할 일이 남았는지 알려 줘.',
  },
  {
    situation: '고쳤더니 더 이상해졌다',
    prompt: '방금 바꾼 것을 되돌리고, 마지막으로 잘 되던 상태에서 다시 시작해 줘.',
  },
  {
    situation: '같은 오류가 세 번째다',
    prompt: '같은 방법을 반복하지 말고, 원인 세 가지를 정리한 뒤 가장 간단한 방법을 제안해 줘.',
  },
];

export const ERROR_DICTIONARY = [
  {
    id: 'vercel-fail',
    stage: '5교시 배포',
    symptom: 'Vercel 배포 실패',
    cause: 'package.json이 하위 폴더 안에 이중으로 들어가 있음',
    fixPrompt: '폴더가 이중으로 만들어졌어. package.json이 저장소 맨 위(루트)에 오도록 파일들을 옮기고 npm run build 확인 후 GitHub에 다시 올려 줘.',
    actionNote: 'GitHub 저장소 첫 화면에 package.json이 바로 보여야 성공입니다.',
  },
  {
    id: 'refresh-404',
    stage: '5교시 배포',
    symptom: '새로고침하면 404 오류',
    cause: '프로젝트 최상단에 vercel.json 설정 파일이 없음',
    fixPrompt: '새로고침하면 404가 나와. 프로젝트 루트에 SPA 라우팅용 vercel.json을 추가하고 빌드 확인 뒤 GitHub에 올려 줘.',
    actionNote: '푸시 후 1~2분 뒤 Vercel 주소를 새로고침합니다.',
  },
  {
    id: 'not-updated',
    stage: '5교시 배포',
    symptom: '고쳤는데 인터넷 사이트가 그대로임',
    cause: '로컬에서만 고치고 GitHub에 푸시(올리기)하지 않음',
    fixPrompt: '방금 바꾼 변경 내용을 npm run build로 확인한 뒤 GitHub에 올려 줘.',
    actionNote: 'GitHub에 올라가면 Vercel이 1~2분 내 자동으로 다시 배포합니다.',
  },
  {
    id: 'login-fail',
    stage: '6교시 Firebase',
    symptom: '인터넷 주소(.vercel.app)에서만 로그인 실패',
    cause: 'Firebase Authentication 승인된 도메인에 내 Vercel 주소 누락',
    fixPrompt: '',
    actionNote: 'Firebase 콘솔 → Authentication → 설정 → 승인된 도메인 → 도메인 추가에서 https:// 를 뺀 내 .vercel.app 주소를 추가하세요.',
  },
  {
    id: 'write-denied',
    stage: '6교시 Firebase',
    symptom: '자료 저장이 거부됨 (Permission Denied)',
    cause: 'Firestore 보안 규칙의 관리자 이메일 오타, 또는 [게시(Publish)] 미클릭',
    fixPrompt: '',
    actionNote: 'Firebase 콘솔 → Firestore → 규칙 탭에서 관리자 이메일 철자를 확인하고 상단 [게시] 버튼을 꼭 누르세요.',
  },
  {
    id: 'ai-400-401',
    stage: '7교시 AI 조교',
    symptom: 'AI 조교 400 · 401 오류',
    cause: 'Gemini API 키를 잘못 복사했거나 앞뒤 공백 포함, 또는 오래된 키 사용',
    fixPrompt: '',
    actionNote: 'Google AI Studio에서 새 API 키를 발급받아 앞뒤 공백 없이 내 사이트 설정 창에 다시 저장하세요.',
  },
  {
    id: 'ai-429',
    stage: '7교시 AI 조교',
    symptom: 'AI 조교 429 오류',
    cause: '무료 등급 분당 또는 일일 사용량 초과',
    fixPrompt: '',
    actionNote: '1분 정도 잠시 기다렸다가 다시 요청하거나, 일일 한도 초과 시 다음 날 시도하세요.',
  },
];

export const DESIGN_EXAMPLES = [
  {
    weak: '예쁘게 해 줘',
    strong: '맨 위 소개 영역을 남색 바탕에 흰 글씨로 바꾸고, 핵심 버튼만 노랑으로 강조해 줘.',
  },
  {
    weak: '글씨가 이상해',
    strong: '카드 제목은 지금보다 한 단계 크게, 요약은 세 줄까지만 보이게 줄여 줘.',
  },
  {
    weak: '초등 느낌으로',
    strong: '카드 모서리를 둥글게 하고 교과마다 다른 색 이름표를 붙여 줘. 글자 색 대비는 잘 보이게 유지해 줘.',
  },
  {
    weak: '예술 자료에 맞게',
    strong: '카드 위쪽에 대표 이미지 자리를 만들어 줘. 이미지는 직접 업로드 말고 링크 주소로만 넣을 거야.',
  },
  {
    weak: '휴대전화에서 불편해',
    strong: '휴대전화 화면에서는 필터를 접어 두고, 필터 버튼을 누르면 펼쳐지게 해 줘.',
  },
];

export const SUBJECT_AI_PROMPTS = [
  {
    subject: '국어·인문',
    aiTask: '한 작품에 대한 상반된 해석 두 가지와 토론 발문 초안 작성',
    teacherCheck: '작품 원문에 실제 근거가 있는지 대조',
  },
  {
    subject: '영어·사회',
    aiTask: '같은 사건을 다르게 쓴 두 기사를 비교하는 비판적 읽기 활동 설계',
    teacherCheck: '사실 관계와 출처 링크가 실제와 맞는지 검증',
  },
  {
    subject: '수학',
    aiTask: '생활 문제를 수학적으로 모델링하는 핵심 질문과 단계별 힌트 사다리 구성',
    teacherCheck: '직접 풀어 보며 답과 조건에 오류가 없는지 확인',
  },
  {
    subject: '과학',
    aiTask: '학생이 변인을 스스로 정하고 통제하는 탐구 활동 초안 작성',
    teacherCheck: '실험이 안전하고 학교 교실에서 실제로 가능한지 점검',
  },
  {
    subject: '정보',
    aiTask: '공공 데이터로 답할 수 있는 지역 사회 문제와 설계 과제 제안',
    teacherCheck: '해당 데이터를 학생이 실제로 구할 수 있는지 확인',
  },
  {
    subject: '예술·발명',
    aiTask: '창작 의도서 양식과 동료끼리 서로 비평하는 질문 목록 생성',
    teacherCheck: '저작권 침해 요소와 선행 발명 여부를 살폈는지 확인',
  },
];

export const MORNING_ARTIFACTS_MAP = [
  {
    artifact: '핵심 질문',
    category: '탐구 주제',
    titleGuide: '핵심 질문 그대로 입력',
    summaryGuide: '왜 이 질문이 중요한지 두 문장',
    linkGuide: '없어도 됨',
  },
  {
    artifact: 'P 기획서',
    category: '수업 지도안',
    titleGuide: '프로그램 이름',
    summaryGuide: '대상, 차시, 핵심 활동 요약',
    linkGuide: '구글 드라이브 뷰어 링크',
  },
  {
    artifact: 'R 보고서',
    category: '연구 논문 요약',
    titleGuide: '[영역] 영재 프로그램 사례 조사',
    summaryGuide: '검증한 시사점 세 문장',
    linkGuide: '구글 드라이브 뷰어 링크',
  },
];

export const SESSION_FALLBACK_TIPS: Record<SessionId, { title: string; advice: string }> = {
  '4': {
    title: '4교시를 놓쳤다면?',
    advice: '설치나 로그인이 막히면 옆 선생님과 한 컴퓨터로 짝 활동으로 진행하세요. 만든 파일은 내 폴더에 그대로 남습니다.',
  },
  '5': {
    title: '5교시 GitHub 업로드가 막혔다면?',
    advice: '학교 보안망에서 터미널 푸시가 막히면 github.com에서 새 저장소를 만들고, node_modules와 dist를 뺀 나머지 파일만 직접 끌어다 놓으세요.',
  },
  '6': {
    title: '6교시 Firebase 연동이 안 풀린다면?',
    advice: '예시 자료가 들어 있는 1단계 배포 사이트 주소로 다음 단계 흐름을 먼저 익히고, 연수 후 개인 네트워크에서 Firebase를 연결해도 됩니다.',
  },
  '7': {
    title: '7교시 AI 조교 키 발급이 어렵다면?',
    advice: 'AI 조교는 선택형 더하기 기능입니다. 6교시까지 완료했다면 이미 쓸 수 있는 나만의 아카이브이므로, 직접 쓴 글로 아카이브를 채워 보세요.',
  },
};

export const SAFETY_CHECKLIST_ITEMS = [
  { id: 'safe-1', group: 'data', label: '학생 이름, 얼굴 사진, 학교명 등 개인정보가 들어 있지 않다.' },
  { id: 'safe-2', group: 'data', label: '다른 사람의 자료를 인용할 때 허락을 받았거나 출처를 적었다.' },
  { id: 'safe-3', group: 'data', label: 'AI의 도움을 받아 만든 글에는 "AI 초안" 표시가 남아 있다.' },
  { id: 'safe-4', group: 'data', label: '1단계에서 들어 있던 예시 자료를 지우고 내 자료만 남겼다.' },
  { id: 'pc-1', group: 'pc', label: '내 사이트 설정 창에서 [API 키 삭제] 버튼을 눌렀다.' },
  { id: 'pc-2', group: 'pc', label: 'Antigravity 채팅창에 "GitHub 로그아웃해 줘"라고 입력해 실행했다.' },
  { id: 'pc-3', group: 'pc', label: '웹 브라우저(Chrome 등)와 Antigravity에서 내 구글 계정을 로그아웃했다.' },
  { id: 'pc-4', group: 'pc', label: '최신 코드가 내 GitHub 저장소에 정상적으로 올라가 있는지 확인했다.' },
] as const;

export const ALL_STEP_IDS = [
  's4-folder',
  's4-prompt1',
  's4-gh-login',
  's4-local-build',
  's5-local-check',
  's5-github-push',
  's5-vercel-deploy',
  's5-verify-mobile',
  's6-prompt2',
  's6-fb-project',
  's6-fb-firestore',
  's6-fb-auth',
  's6-fb-webapp',
  's6-fb-rules',
  's6-fb-domain',
  's6-upload-morning',
  's7-prompt3',
  's7-aistudio-key',
  's7-register-key',
  's7-first-draft',
  'safe-1',
  'safe-2',
  'safe-3',
  'safe-4',
  'pc-1',
  'pc-2',
  'pc-3',
  'pc-4',
];
