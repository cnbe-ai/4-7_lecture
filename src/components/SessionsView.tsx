import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Circle,
  ExternalLink,
  FolderOpen,
  Globe,
  LifeBuoy,
  ShieldCheck,
} from 'lucide-react';
import {
  GITHUB_CLI_ANSWERS,
  MORNING_ARTIFACTS_MAP,
  RESCUE_SENTENCES,
  SESSION_FALLBACK_TIPS,
  SUBJECT_AI_PROMPTS,
  buildFirestoreRules,
  buildStarterPrompts,
  cleanDomainFromUrl,
} from '../data/workshopData';
import type { ArchiveDesignCard, GeneratedPrompts, NavTab, SessionId } from '../types';
import { CopyButton } from './CopyButton';

interface SessionsViewProps {
  activeSession: SessionId;
  onSelectSession: (session: SessionId) => void;
  designCard: ArchiveDesignCard;
  onUpdateCard: (patch: Partial<ArchiveDesignCard>) => void;
  generatedPrompts: GeneratedPrompts | null;
  completedStepIds: string[];
  onToggleStep: (stepId: string) => void;
  firebaseConfigRaw: string;
  onChangeFirebaseConfig: (value: string) => void;
  onNavigateTab: (tab: NavTab) => void;
}

const SESSION_META: { id: SessionId; title: string; short: string; output: string; stepIds: string[] }[] = [
  {
    id: '4',
    title: '4교시 · 아카이브 설계와 제작',
    short: '4교시 제작',
    output: '내 컴퓨터 속 사이트',
    stepIds: ['s4-folder', 's4-prompt1', 's4-gh-login', 's4-local-build'],
  },
  {
    id: '5',
    title: '5교시 · GitHub 업로드와 Vercel 배포',
    short: '5교시 배포',
    output: '인터넷 주소 (.vercel.app)',
    stepIds: ['s5-local-check', 's5-github-push', 's5-vercel-deploy', 's5-verify-mobile'],
  },
  {
    id: '6',
    title: '6교시 · Firebase 로그인과 저장',
    short: '6교시 Firebase',
    output: '오전 자료가 실린 아카이브',
    stepIds: [
      's6-prompt2',
      's6-fb-project',
      's6-fb-firestore',
      's6-fb-auth',
      's6-fb-webapp',
      's6-fb-rules',
      's6-fb-domain',
      's6-upload-morning',
    ],
  },
  {
    id: '7',
    title: '7교시 · AI 조교 추가와 공유',
    short: '7교시 AI 조교',
    output: '완성한 아카이브',
    stepIds: ['s7-prompt3', 's7-aistudio-key', 's7-register-key', 's7-first-draft'],
  },
];

const REQUIRED_FB_KEYS = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];

export function SessionsView({
  activeSession,
  onSelectSession,
  designCard,
  onUpdateCard,
  generatedPrompts,
  completedStepIds,
  onToggleStep,
  firebaseConfigRaw,
  onChangeFirebaseConfig,
  onNavigateTab,
}: SessionsViewProps) {
  const [showManualUpload, setShowManualUpload] = useState(false);
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>('전체');

  const starter = useMemo(() => buildStarterPrompts(designCard), [designCard]);
  const prompt1 = generatedPrompts?.prompt1 || starter.prompt1;
  const prompt2 = generatedPrompts?.prompt2 || starter.prompt2;
  const prompt3 = generatedPrompts?.prompt3 || starter.prompt3;

  const cleanDomain = cleanDomainFromUrl(designCard.vercelUrl);
  const liveSiteUrl = cleanDomain ? `https://${cleanDomain}` : '';
  const firestoreRules = useMemo(() => buildFirestoreRules(designCard.adminEmail), [designCard.adminEmail]);
  const repoName = designCard.repoName.trim() || 'my-gifted-archive';

  const fbKeyStatus = useMemo(() => {
    const raw = firebaseConfigRaw.trim();
    if (!raw) return null;
    const found = REQUIRED_FB_KEYS.filter((key) => new RegExp(`["']?${key}["']?\\s*:`).test(raw));
    const missing = REQUIRED_FB_KEYS.filter((key) => !found.includes(key));
    return { foundCount: found.length, missing };
  }, [firebaseConfigRaw]);

  const antigravityFirebasePasteText = useMemo(() => {
    const email = designCard.adminEmail.trim() || '본인관리자이메일@gmail.com';
    const configBlock = firebaseConfigRaw.trim() || '// 여기에 Firebase 콘솔에서 복사한 const firebaseConfig = { ... }; 를 붙여넣으세요';
    return `${configBlock}\n\n관리자 이메일: ${email}\n위 설정값과 관리자 이메일을 src/firebase.js에 반영하고, npm run build 검증 후 GitHub에 푸시해 줘.`;
  }, [firebaseConfigRaw, designCard.adminEmail]);

  const isDone = (id: string) => completedStepIds.includes(id);

  const currentMeta = SESSION_META.find((s) => s.id === activeSession)!;
  const currentDoneCount = currentMeta.stepIds.filter((id) => completedStepIds.includes(id)).length;
  const fallbackTip = SESSION_FALLBACK_TIPS[activeSession];

  const renderCheckRow = (
    stepId: string,
    stepNum: string,
    actorText: string,
    title: string,
    children: React.ReactNode
  ) => {
    const checked = isDone(stepId);
    return (
      <div
        key={stepId}
        className={`rounded-xl border transition-colors ${
          checked ? 'border-emerald-200 bg-emerald-50/25' : 'border-slate-200 bg-white'
        }`}
      >
        <div className="p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <button
              type="button"
              onClick={() => onToggleStep(stepId)}
              className="flex items-start gap-3 text-left group cursor-pointer"
            >
              <span className="mt-0.5 shrink-0">
                {checked ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Circle className="h-5 w-5 text-slate-300 group-hover:text-blue-600 transition-colors" aria-hidden="true" />
                )}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-blue-700 tabular-nums">{stepNum}</span>
                  <span aria-hidden="true">·</span>
                  <span className={actorText.includes('직접') ? 'font-semibold text-amber-700' : 'text-slate-600'}>
                    {actorText}
                  </span>
                  {checked && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-emerald-700">완료됨</span>
                    </>
                  )}
                </div>
                <h3
                  className={`mt-1 text-base font-bold ${
                    checked ? 'text-slate-500 line-through' : 'text-slate-900'
                  }`}
                >
                  {title}
                </h3>
              </div>
            </button>
          </div>
          <div className="mt-4 pl-8 space-y-4">{children}</div>
        </div>
      </div>
    );
  };

  const filteredSubjects =
    selectedSubjectFilter === '전체'
      ? SUBJECT_AI_PROMPTS
      : SUBJECT_AI_PROMPTS.filter((item) => item.subject === selectedSubjectFilter);

  return (
    <div className="space-y-6">
      {/* Session Selector Bar */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 sm:grid-cols-4">
            {SESSION_META.map((s) => {
              const done = s.stepIds.filter((id) => completedStepIds.includes(id)).length;
              const active = activeSession === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectSession(s.id)}
                  className={`flex items-center justify-center gap-2 rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{s.short}</span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    {done}/{s.stepIds.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-600">
            <span>끝나면 내 손에:</span>
            <strong className="font-bold text-slate-900">{currentMeta.output}</strong>
            <span aria-hidden="true">·</span>
            <span className="font-mono font-semibold text-blue-700 tabular-nums">
              {currentDoneCount} / {currentMeta.stepIds.length} 완료
            </span>
          </div>
        </div>
      </section>

      {/* Two-Zone Workshop Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Main Step Stage */}
        <div className="lg:col-span-8 space-y-4">
          {activeSession === '4' && (
            <>
              {renderCheckRow(
                's4-folder',
                '4-1',
                '내가 직접 할 일',
                '영어 이름 빈 폴더 만들고 Antigravity IDE에서 열기',
                <>
                  <p className="text-xs leading-relaxed text-slate-600">
                    내 컴퓨터 드라이브 최상단에 한글·공백·OneDrive가 없는 빈 폴더(예: <code className="font-mono font-semibold text-slate-900">C:\archive</code>)를 만들고, Antigravity IDE에서 <strong>Open Folder (폴더 열기)</strong>로 엽니다.
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href="https://antigravity.google"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
                    >
                      <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Antigravity IDE 안내 열기</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <CopyButton text="C:\archive" label="폴더 경로 복사" />
                  </div>
                </>
              )}

              {renderCheckRow(
                's4-prompt1',
                '4-2',
                '내가 직접 할 일',
                '프롬프트 1을 복사해 Antigravity 에이전트 창에 붙여넣기',
                <>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {generatedPrompts
                      ? '프롬프트 팀 탭에서 다듬어 저장한 맞춤형 프롬프트 1이 준비되어 있습니다.'
                      : '아카이브 설계 카드가 자동 반영된 프롬프트 1입니다. (프롬프트 팀 탭에서 수정하거나 Gemini 웹용 파일로 내려받을 수 있습니다.)'}
                  </p>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-mono text-[11px] leading-relaxed text-slate-700 max-h-44 overflow-y-auto whitespace-pre-wrap">
                    {prompt1}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <CopyButton text={prompt1} label="프롬프트 1 전체 복사" variant="primary" />
                    <button
                      type="button"
                      onClick={() => onNavigateTab('prompt-team')}
                      className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      프롬프트 팀에서 수정하기
                    </button>
                  </div>
                </>
              )}

              {renderCheckRow(
                's4-gh-login',
                '4-3',
                '내가 직접 할 일 · GitHub 로그인',
                'GitHub CLI 질문 4가지 선택 후 8자리 일회용 코드 입력하기',
                <>
                  <p className="text-xs leading-relaxed text-slate-600">
                    AI가 <code className="font-mono font-semibold text-slate-900">gh auth login</code>을 실행하면 터미널에 나오는 질문에 아래 표대로 고르세요. 8자리 코드(예: <code className="font-mono">1234-5678</code>)가 뜨면 복사해 브라우저에 붙여넣고 승인한 뒤 채팅창에 <strong>완료</strong>라고 답합니다.
                  </p>
                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-3.5 py-2.5 font-semibold">화면에 나오는 질문</th>
                          <th className="px-3.5 py-2.5 font-semibold">고를 답</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {GITHUB_CLI_ANSWERS.map((row) => (
                          <tr key={row.question}>
                            <td className="px-3.5 py-2.5 font-mono text-[11px] text-slate-700">{row.question}</td>
                            <td className="px-3.5 py-2.5 font-mono text-xs font-bold text-blue-700">{row.answer}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href="https://github.com/login/device"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      <span>GitHub 8자리 코드 입력창 열기</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <CopyButton text="완료" label='"완료" 복사' />
                  </div>
                </>
              )}

              {renderCheckRow(
                's4-local-build',
                '4-4',
                'AI가 하는 일 · 승인 및 대기',
                '설치·실행 승인 후 사이트가 완성될 때까지 기다리기',
                <>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Antigravity가 설치나 터미널 실행 허용을 물으면 내용을 읽고 <strong>허용(Allow)</strong>을 누르세요. 작업이 끝날 때까지 창을 닫지 말고 기다리면 <code className="font-mono font-semibold text-slate-900">http://localhost:5173</code> 주소를 알려줍니다.
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectSession('5')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
                  >
                    <span>5교시 배포 단계로 이동</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </>
              )}
            </>
          )}

          {activeSession === '5' && (
            <>
              {renderCheckRow(
                's5-local-check',
                '5-1',
                '내가 직접 할 일 · 배포 전 눈으로 확인',
                '내 컴퓨터(localhost)에서 아카이브 동작 4가지 확인하기',
                <>
                  <ol className="space-y-1.5 text-xs leading-relaxed text-slate-700 list-decimal pl-4">
                    <li><strong>주소 열기:</strong> AI가 알려 준 <code className="font-mono font-semibold">http://localhost</code> 주소를 브라우저에서 엽니다.</li>
                    <li><strong>찾기 확인:</strong> 학교급과 교과 필터를 바꾸면 목록과 건수가 함께 바뀌는지 봅니다.</li>
                    <li><strong>상세 확인:</strong> 자료 카드를 눌러 상세 창이 정상적으로 열리고 닫히는지 확인합니다.</li>
                    <li><strong>관리자 연습:</strong> 연습용 관리자 모드를 켜고 자료를 1건 추가해 봅니다.</li>
                  </ol>
                  <div className="flex flex-wrap items-center gap-2">
                    <CopyButton text="좋아, 빌드 오류 없는지 확인하고 GitHub에 올려 줘." label='"좋아, 올려 줘" 복사' variant="primary" />
                  </div>
                </>
              )}

              {renderCheckRow(
                's5-github-push',
                '5-2',
                'AI가 업로드 · 막히면 직접 업로드',
                `GitHub 저장소(${repoName})에 코드 업로드 확인하기`,
                <>
                  <p className="text-xs leading-relaxed text-slate-600">
                    AI가 <code className="font-mono font-semibold">npm run build</code> 오류 0건을 통과한 뒤 공개(Public) 저장소 <code className="font-mono font-semibold text-blue-700">{repoName}</code>에 올립니다. 저장소 첫 화면에 <strong>package.json이 바로 보여야</strong> Vercel 배포가 성공합니다.
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href="https://github.com/new"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
                    >
                      <span>GitHub 새 저장소 열기</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setShowManualUpload((v) => !v)}
                      className="rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      {showManualUpload ? '직접 업로드 방법 접기' : '학교 보안망에 막혔을 때 (직접 끌어다 놓기)'}
                    </button>
                  </div>
                  {showManualUpload && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-4 text-xs leading-relaxed text-amber-950 space-y-1.5">
                      <div className="font-semibold">GitHub 직접 끌어다 놓기 순서</div>
                      <ol className="list-decimal pl-4 space-y-1">
                        <li><code className="font-mono">github.com</code> 오른쪽 위 <code className="font-mono">+</code> → 새 저장소(<code className="font-mono">{repoName}</code>, Public)를 만듭니다.</li>
                        <li>화면의 <strong>uploading an existing file</strong> 링크를 누릅니다.</li>
                        <li>내 폴더 안의 파일들을 끌어다 놓고 <strong>Commit changes</strong>를 누릅니다. (<strong>node_modules</strong>와 <strong>dist</strong> 폴더는 반드시 제외!)</li>
                      </ol>
                    </div>
                  )}
                </>
              )}

              {renderCheckRow(
                's5-vercel-deploy',
                '5-3',
                '내가 직접 할 일 · Vercel 4번 클릭',
                'Vercel에서 GitHub 저장소를 연결해 인터넷 주소 만들기',
                <>
                  <ol className="space-y-1.5 text-xs leading-relaxed text-slate-700 list-decimal pl-4">
                    <li><strong>로그인:</strong> Vercel에서 <strong>Continue with GitHub</strong> 버튼을 누릅니다.</li>
                    <li><strong>새 프로젝트:</strong> 오른쪽 위 <strong>Add New → Project</strong>를 누릅니다.</li>
                    <li><strong>가져오기:</strong> <code className="font-mono font-semibold text-blue-700">{repoName}</code> 옆의 <strong>Import</strong>를 누릅니다. (안 보이면 GitHub 접근 권한 추가)</li>
                    <li><strong>배포:</strong> 설정은 그대로 두고 <strong>Deploy</strong> 버튼을 누르고 1~2분 기다립니다.</li>
                  </ol>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href="https://vercel.com/new"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      <span>Vercel 새 프로젝트 배포 열기</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Save Vercel URL inline */}
                  <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-4">
                    <label htmlFor="s5-vercel-input" className="block text-xs font-semibold text-blue-950">
                      배포 완료된 내 Vercel 주소를 여기에 적어 두세요 (6교시 Firebase 승인 도메인에 자동 연동됩니다)
                    </label>
                    <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                      <input
                        id="s5-vercel-input"
                        type="text"
                        value={designCard.vercelUrl}
                        onChange={(e) => onUpdateCard({ vercelUrl: e.target.value })}
                        placeholder="https://my-gifted-archive.vercel.app"
                        className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                      />
                      {liveSiteUrl && (
                        <a
                          href={liveSiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
                        >
                          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>내 사이트 열기</span>
                        </a>
                      )}
                    </div>
                  </div>
                </>
              )}

              {renderCheckRow(
                's5-verify-mobile',
                '5-4',
                '5교시 확인 · 다음 교시로 넘어가기 전',
                '휴대전화 접속 · 필터 작동 · 말로 디자인 1가지 고쳐 반영하기',
                <>
                  <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                    <li>휴대전화에서 내 <code className="font-mono">.vercel.app</code> 주소가 열린다.</li>
                    <li>검색과 필터를 바꾸면 자료 목록이 즉시 바뀐다.</li>
                    <li>디자인 한 가지를 말로 고쳐 GitHub에 올린 뒤 1~2분 후 인터넷 주소에서 확인했다.</li>
                  </ul>
                  <p className="text-xs text-slate-500">
                    지금은 자료를 추가해도 새로고침하면 사라집니다. 다음 6교시에서 진짜 클라우드 저장 기능(Firebase)을 붙입니다.
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigateTab('troubleshoot')}
                      className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      말로 디자인 고치기 도우미 열기
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectSession('6')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
                    >
                      <span>6교시 Firebase 연동으로</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </>
              )}
            </>
          )}

          {activeSession === '6' && (
            <>
              {/* Permission Architecture Table (Slide 74) */}
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-slate-500">6교시 핵심 원리 · 화면 버튼 숨기기가 아니라 보안 규칙이 진짜 자물쇠</p>
                    <h2 className="mt-0.5 text-base font-bold text-slate-900">아무나 읽고, 나만 쓰는 저장소 구조</h2>
                  </div>
                  <a
                    href="https://console.firebase.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
                  >
                    <span>Firebase 콘솔 열기</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                      <tr>
                        <th className="px-3.5 py-2 font-semibold">사용자 구분</th>
                        <th className="px-3.5 py-2 font-semibold">공개 자료 읽기</th>
                        <th className="px-3.5 py-2 font-semibold">쓰기 · 고치기</th>
                        <th className="px-3.5 py-2 font-semibold">아이디어 · 초고</th>
                        <th className="px-3.5 py-2 font-semibold">AI 조교</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      <tr>
                        <td className="px-3.5 py-2 font-medium text-slate-700">방문자 (로그인 안 함)</td>
                        <td className="px-3.5 py-2 font-semibold text-emerald-700">가능</td>
                        <td className="px-3.5 py-2 text-slate-400">차단</td>
                        <td className="px-3.5 py-2 text-slate-400">차단</td>
                        <td className="px-3.5 py-2 text-slate-400">차단</td>
                      </tr>
                      <tr>
                        <td className="px-3.5 py-2 font-medium text-slate-700">다른 구글 계정</td>
                        <td className="px-3.5 py-2 font-semibold text-emerald-700">가능</td>
                        <td className="px-3.5 py-2 text-slate-400">차단</td>
                        <td className="px-3.5 py-2 text-slate-400">차단</td>
                        <td className="px-3.5 py-2 text-slate-400">차단</td>
                      </tr>
                      <tr className="bg-blue-50/40">
                        <td className="px-3.5 py-2 font-bold text-blue-900">
                          관리자 ({designCard.adminEmail || '내 구글 계정'})
                        </td>
                        <td className="px-3.5 py-2 font-bold text-emerald-700">가능</td>
                        <td className="px-3.5 py-2 font-bold text-emerald-700">가능</td>
                        <td className="px-3.5 py-2 font-bold text-emerald-700">가능</td>
                        <td className="px-3.5 py-2 font-bold text-emerald-700">가능</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {renderCheckRow(
                's6-prompt2',
                '6-0',
                '내가 직접 할 일 · Antigravity',
                '프롬프트 2를 복사해 Antigravity 에이전트 창에 붙여넣기',
                <>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-mono text-[11px] leading-relaxed text-slate-700 max-h-40 overflow-y-auto whitespace-pre-wrap">
                    {prompt2}
                  </div>
                  <CopyButton text={prompt2} label="프롬프트 2 전체 복사" variant="primary" />
                </>
              )}

              {renderCheckRow(
                's6-fb-project',
                '6-1',
                'Firebase 콘솔 1단계',
                'Firebase 프로젝트 만들기 (애널리틱스 끄기 · 무료 Spark 확인)',
                <>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Firebase 콘솔에서 <strong>+ 새 Firebase 프로젝트 만들기</strong> → 프로젝트 이름 입력(예: <code className="font-mono font-semibold">edu-research-archive</code>) → Google 애널리틱스는 <strong>끄고</strong> → 무료 Spark 요금제 확인 후 프로젝트 만들기 클릭.
                  </p>
                  <a
                    href="https://console.firebase.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
                  >
                    <span>Firebase 콘솔 바로가기</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </>
              )}

              {renderCheckRow(
                's6-fb-firestore',
                '6-2',
                'Firebase 콘솔 2단계',
                'Firestore Database 만들기 (Standard · 서울 asia-northeast3)',
                <>
                  <p className="text-xs leading-relaxed text-slate-600">
                    왼쪽 메뉴 <strong>빌드 → Firestore Database → 데이터베이스 만들기</strong> → <strong>Standard 버전</strong> → 위치: <strong className="font-mono text-blue-700">asia-northeast3 (Seoul)</strong> → 테스트 모드 또는 프로덕션 모드 선택 → 만들기 클릭.
                  </p>
                  <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50/70 px-3.5 py-2.5 text-xs text-red-900">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                    <span>
                      <strong>Realtime Database</strong>가 아닙니다. 또한 <strong>Storage(스토리지)</strong>와 <strong>Functions</strong> 메뉴는 결제 카드(Blaze)가 필요하므로 누르지 마세요.
                    </span>
                  </div>
                </>
              )}

              {renderCheckRow(
                's6-fb-auth',
                '6-3',
                'Firebase 콘솔 3단계',
                'Authentication에서 Google 로그인 켜기',
                <p className="text-xs leading-relaxed text-slate-600">
                  왼쪽 메뉴 <strong>빌드 → Authentication → 시작하기</strong> → <strong>로그인 방법(Sign-in method)</strong> 탭 → <strong>Google</strong> 클릭 → 사용 설정 토글 <strong>켜기(ON)</strong> → 프로젝트 지원 이메일({designCard.adminEmail || '본인 Gmail'}) 선택 → <strong>저장</strong> 클릭.
                </p>
              )}

              {renderCheckRow(
                's6-fb-webapp',
                '6-4',
                'Firebase 콘솔 4단계 · 자동 검증기',
                '웹 앱(</>) 등록 후 firebaseConfig 복사해 Antigravity 채팅에 전달하기',
                <>
                  <p className="text-xs leading-relaxed text-slate-600">
                    프로젝트 개요 또는 왼쪽 위 톱니바퀴(프로젝트 설정) → 일반 탭 → 내 앱에서 <strong>&lt;/&gt; (웹)</strong> 아이콘 클릭 → 앱 닉네임 입력 → Firebase Hosting 체크는 <strong>끄고</strong> 앱 등록 → 화면의 <code className="font-mono font-semibold">const firebaseConfig = &#123; ... &#125;;</code> 블록을 복사해 아래 검증 칸에 붙여넣어 보세요.
                  </p>

                  <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label htmlFor="fb-config-paste" className="text-xs font-semibold text-slate-800">
                        복사한 firebaseConfig 검증 · 채팅 전달 문구 만들기
                      </label>
                      {fbKeyStatus && (
                        <span
                          className={`text-xs font-semibold tabular-nums ${
                            fbKeyStatus.missing.length === 0 ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {fbKeyStatus.missing.length === 0
                            ? '필수 6개 항목 모두 확인됨'
                            : `${fbKeyStatus.foundCount}/6 확인됨 (누락: ${fbKeyStatus.missing.join(', ')})`}
                        </span>
                      )}
                    </div>
                    <textarea
                      id="fb-config-paste"
                      value={firebaseConfigRaw}
                      onChange={(e) => onChangeFirebaseConfig(e.target.value)}
                      rows={5}
                      placeholder={'const firebaseConfig = {\n  apiKey: "...",\n  authDomain: "...",\n  projectId: "...",\n  ...\n};'}
                      className="w-full rounded-lg border border-slate-300 bg-white p-3 font-mono text-[11px] text-slate-800 focus:border-blue-600 focus:outline-none"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-500">
                        관리자 이메일({designCard.adminEmail || '설계 카드에서 입력'})을 자동으로 합쳐 드립니다.
                      </span>
                      <CopyButton
                        text={antigravityFirebasePasteText}
                        label="Antigravity 채팅용 설정 문구 복사"
                        variant="primary"
                      />
                    </div>
                  </div>
                </>
              )}

              {renderCheckRow(
                's6-fb-rules',
                '6-5',
                'Firebase 콘솔 5단계 · 자동 맞춤 생성',
                'Firestore 보안 규칙 붙여넣고 [게시(Publish)] 누르기',
                <>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Firebase 콘솔 → <strong>Firestore Database → 규칙(Rules)</strong> 탭에서 기존 내용을 지우고 아래 규칙을 붙여넣은 뒤 상단 <strong>[게시(Publish)]</strong> 버튼을 꼭 누르세요.
                    {!designCard.adminEmail.trim() && (
                      <span className="ml-1 font-semibold text-amber-700">
                        (전체 흐름 탭에서 내 구글 계정을 입력하면 이메일이 자동으로 채워집니다!)
                      </span>
                    )}
                  </p>
                  <pre className="rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-100 overflow-x-auto">
                    {firestoreRules}
                  </pre>
                  <div className="flex flex-wrap items-center gap-2">
                    <CopyButton text={firestoreRules} label="내 이메일이 들어간 보안 규칙 복사" variant="primary" />
                  </div>
                </>
              )}

              {renderCheckRow(
                's6-fb-domain',
                '6-6',
                'Firebase 콘솔 6단계 · 로그인 필수',
                'Authentication 승인된 도메인에 내 Vercel 주소 추가하기',
                <>
                  <p className="text-xs leading-relaxed text-slate-600">
                    왼쪽 메뉴 <strong>Authentication → 설정(Settings) → 승인된 도메인(Authorized domains) → 도메인 추가</strong> 클릭 후 앞의 <code className="font-mono font-semibold text-red-700">https://</code>를 뺀 순수 도메인 주소만 입력하고 추가하세요.
                  </p>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] text-slate-500">승인된 도메인 입력값 (https:// 자동 제거)</div>
                      {cleanDomain ? (
                        <div className="mt-0.5 truncate font-mono text-sm font-bold text-blue-700">{cleanDomain}</div>
                      ) : (
                        <input
                          type="text"
                          value={designCard.vercelUrl}
                          onChange={(e) => onUpdateCard({ vercelUrl: e.target.value })}
                          placeholder="여기에 내 vercel.app 주소를 붙여넣으세요"
                          className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                        />
                      )}
                    </div>
                    {cleanDomain && <CopyButton text={cleanDomain} label="순수 도메인 복사" variant="primary" />}
                  </div>
                </>
              )}

              {renderCheckRow(
                's6-upload-morning',
                '6-7',
                '내가 직접 할 일 · 오전 산출물 등록',
                '내 아카이브에 관리자 로그인해 오전 산출물 올리고 새로고침 확인하기',
                <>
                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-3 py-2 font-semibold">오전 산출물</th>
                          <th className="px-3 py-2 font-semibold">자료 유형</th>
                          <th className="px-3 py-2 font-semibold">제목</th>
                          <th className="px-3 py-2 font-semibold">요약</th>
                          <th className="px-3 py-2 font-semibold">외부 링크</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {MORNING_ARTIFACTS_MAP.map((row) => (
                          <tr key={row.artifact}>
                            <td className="px-3 py-2 font-bold text-slate-900 whitespace-nowrap">{row.artifact}</td>
                            <td className="px-3 py-2 text-blue-700 font-medium whitespace-nowrap">{row.category}</td>
                            <td className="px-3 py-2 text-slate-700">{row.titleGuide}</td>
                            <td className="px-3 py-2 text-slate-600">{row.summaryGuide}</td>
                            <td className="px-3 py-2 text-slate-600 whitespace-nowrap">{row.linkGuide}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs text-slate-600">
                    등록 후 새로고침해도 남아 있는지, 시크릿 창(비로그인)에서는 읽기만 되고 쓰기 버튼·초고 메뉴가 숨겨지는지 확인하세요. 등록이 끝나면 <strong>[예시 자료 모두 지우기]</strong>를 눌러 내 자료만 남깁니다.
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {liveSiteUrl && (
                      <a
                        href={liveSiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
                      >
                        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>내 아카이브에서 등록하기</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectSession('7')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
                    >
                      <span>7교시 AI 조교 추가로</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </>
              )}
            </>
          )}

          {activeSession === '7' && (
            <>
              {renderCheckRow(
                's7-prompt3',
                '7-1',
                '내가 직접 할 일 · Antigravity',
                '프롬프트 3을 복사해 AI 조교(gemini-3.5-flash-lite) 기능 추가하기',
                <>
                  <p className="text-xs leading-relaxed text-slate-600">
                    프롬프트 3을 Antigravity 채팅창에 붙여넣어 실행합니다. AI가 코드를 만들고 GitHub에 푸시하는 동안 바로 다음 단계(API 키 발급)를 진행하면 시간을 아낄 수 있습니다.
                  </p>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-mono text-[11px] leading-relaxed text-slate-700 max-h-40 overflow-y-auto whitespace-pre-wrap">
                    {prompt3}
                  </div>
                  <CopyButton text={prompt3} label="프롬프트 3 전체 복사" variant="primary" />
                </>
              )}

              {renderCheckRow(
                's7-aistudio-key',
                '7-2',
                '내가 직접 할 일 · Google AI Studio',
                'Google AI Studio에서 Gemini API 키 발급 및 복사 (4단계)',
                <>
                  <ol className="space-y-1.5 text-xs leading-relaxed text-slate-700 list-decimal pl-4">
                    <li>아래 버튼으로 <strong>Google AI Studio API 키</strong> 화면을 엽니다.</li>
                    <li>오른쪽 위 <strong>[+ API 키 만들기]</strong> 버튼을 누릅니다.</li>
                    <li>프로젝트 선택 창에서 <strong>[+ 프로젝트 만들기]</strong>로 새 이름을 입력하고 <strong>[키 만들기]</strong>를 누릅니다.</li>
                    <li>발급된 키(보통 <code className="font-mono font-semibold">AQ.</code> 또는 <code className="font-mono font-semibold">AIza</code>로 시작)의 <strong>[키 복사]</strong> 버튼을 누릅니다.</li>
                  </ol>
                  <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-950">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <span>
                      발급받은 API 키는 절대 Antigravity 채팅창, 코드 파일, GitHub에 붙여넣지 마세요. 오직 <strong>내 배포된 사이트의 설정 창</strong>에만 입력합니다.
                    </span>
                  </div>
                  <a
                    href="https://aistudio.google.com/apikey"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    <span>Google AI Studio API 키 발급 열기</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </>
              )}

              {renderCheckRow(
                's7-register-key',
                '7-3',
                '내가 직접 할 일 · 내 배포 사이트',
                '내 아카이브 사이트에 관리자 로그인 후 API 키 등록하기',
                <>
                  <ol className="space-y-1.5 text-xs leading-relaxed text-slate-700 list-decimal pl-4">
                    <li>Vercel 재배포가 끝나면 내 사이트를 새로고침합니다.</li>
                    <li>오른쪽 위 <strong>[Google 관리자 로그인]</strong>을 눌러 <code className="font-mono font-semibold">{designCard.adminEmail || '본인 구글 계정'}</code>으로 로그인합니다.</li>
                    <li><strong>[콘텐츠 아이디어 · 초고]</strong> 탭으로 이동해 <strong>[Gemini API 키 설정]</strong>을 열고 복사한 키를 붙여넣어 <strong>[브라우저에 저장]</strong>을 누릅니다.</li>
                  </ol>
                  {liveSiteUrl ? (
                    <a
                      href={liveSiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                    >
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>내 아카이브 ({cleanDomain}) 열기</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="text-xs text-slate-500">
                      5교시에서 배포된 Vercel 주소를 입력해 두시면 여기서 바로 내 사이트를 열 수 있습니다.
                    </p>
                  )}
                </>
              )}

              {renderCheckRow(
                's7-first-draft',
                '7-4',
                '내가 직접 할 일 · 내 생각이 먼저',
                '교과별 AI 조교 요청 예시 참고해 첫 활동 초안 만들고 초고 저장하기',
                <>
                  <p className="text-xs leading-relaxed text-slate-600">
                    <strong>교사가 먼저 아이디어 두 문장</strong>을 쓰고 AI 초안을 만든 뒤, 성취기준 번호·논문·통계는 반드시 원문을 확인한 다음 저장합니다. 학생 이름·학교·성적 등 개인정보는 절대 입력하지 마세요.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {['전체', ...SUBJECT_AI_PROMPTS.map((s) => s.subject)].map((subj) => (
                      <button
                        key={subj}
                        type="button"
                        onClick={() => setSelectedSubjectFilter(subj)}
                        className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          selectedSubjectFilter === subj
                            ? 'bg-blue-700 text-white'
                            : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {subj}
                      </button>
                    ))}
                  </div>
                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-3 py-2 font-semibold">교과</th>
                          <th className="px-3 py-2 font-semibold">AI에게 맡길 일</th>
                          <th className="px-3 py-2 font-semibold">내가 확인할 일</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {filteredSubjects.map((item) => (
                          <tr key={item.subject}>
                            <td className="px-3 py-2.5 font-bold text-slate-900 whitespace-nowrap">{item.subject}</td>
                            <td className="px-3 py-2.5 text-slate-700">{item.aiTask}</td>
                            <td className="px-3 py-2.5 text-slate-600">{item.teacherCheck}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('checklist')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
                  >
                    <span>공개 전 최종 점검 8가지로 이동</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </>
              )}
            </>
          )}
        </div>

        {/* Sticky Contextual Right Rail */}
        <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
          {/* Fallback Tip (Slide 57) */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-700">
              <LifeBuoy className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{fallbackTip.title}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">{fallbackTip.advice}</p>
          </div>

          {/* 4 Rescue Sentences (Slide 66) */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-bold text-slate-900">막혔을 때 바로 복사하는 네 문장</h3>
            <p className="mt-1 text-xs text-slate-500">Antigravity 채팅창에 그대로 붙여넣으세요.</p>
            <div className="mt-4 divide-y divide-slate-100">
              {RESCUE_SENTENCES.map((item) => (
                <div key={item.situation} className="py-3 first:pt-0 last:pb-0 space-y-2">
                  <div className="text-xs font-semibold text-slate-800">{item.situation}</div>
                  <p className="text-xs leading-relaxed text-slate-600">“{item.prompt}”</p>
                  <CopyButton text={item.prompt} label="문장 복사" className="py-1.5 px-3" />
                </div>
              ))}
            </div>

            <div className="mt-4 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => onNavigateTab('troubleshoot')}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                빨간 오류 메시지 진단 · 해결 문장 만들기 →
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
