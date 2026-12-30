import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { FinalChecklistView } from './components/FinalChecklistView';
import { OverviewView } from './components/OverviewView';
import { PromptTeamView } from './components/PromptTeamView';
import { SessionsView } from './components/SessionsView';
import { ToolLauncherDrawer } from './components/ToolLauncherDrawer';
import { TroubleshootView } from './components/TroubleshootView';
import {
  ALL_STEP_IDS,
  DEFAULT_DESIGN_CARD,
  buildWorkOrderText,
  cleanDomainFromUrl,
} from './data/workshopData';
import type {
  ArchiveDesignCard,
  GeneratedPrompts,
  NavTab,
  ReflectionNotes,
  SessionId,
  WorkshopState,
} from './types';

const STORAGE_KEY = 'gifted-archive-workshop-v1';

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'overview', label: '전체 흐름' },
  { id: 'prompt-team', label: '프롬프트 팀' },
  { id: 'sessions', label: '단계별 실습' },
  { id: 'troubleshoot', label: '오류 해결' },
  { id: 'checklist', label: '최종 점검' },
];

const SIDEBAR_SESSIONS: { id: SessionId; label: string; subtitle: string; stepIds: string[] }[] = [
  {
    id: '4',
    label: '4교시 제작 시작',
    subtitle: '폴더 · 프롬프트 1 · GitHub 로그인',
    stepIds: ['s4-folder', 's4-prompt1', 's4-gh-login', 's4-local-build'],
  },
  {
    id: '5',
    label: '5교시 업로드·배포',
    subtitle: '로컬 확인 · GitHub · Vercel 주소',
    stepIds: ['s5-local-check', 's5-github-push', 's5-vercel-deploy', 's5-verify-mobile'],
  },
  {
    id: '6',
    label: '6교시 Firebase 연동',
    subtitle: '콘솔 6단계 · 보안 규칙 · 오전 자료',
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
    label: '7교시 AI 조교 추가',
    subtitle: '프롬프트 3 · AI Studio 키 · 첫 초안',
    stepIds: ['s7-prompt3', 's7-aistudio-key', 's7-register-key', 's7-first-draft'],
  },
];

function createInitialState(): WorkshopState {
  return {
    designCard: { ...DEFAULT_DESIGN_CARD },
    workOrderText: buildWorkOrderText(DEFAULT_DESIGN_CARD),
    generatedPrompts: null,
    completedStepIds: [],
    firebaseConfigRaw: '',
    reflection: {
      biggestShift: '',
      nextSemesterAction: '',
      startDate: '',
    },
  };
}

function loadState(): WorkshopState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<WorkshopState>;
    const card: ArchiveDesignCard = {
      ...DEFAULT_DESIGN_CARD,
      ...(parsed.designCard ?? {}),
    };
    return {
      designCard: card,
      workOrderText:
        typeof parsed.workOrderText === 'string' && parsed.workOrderText.trim().length > 0
          ? parsed.workOrderText
          : buildWorkOrderText(card),
      generatedPrompts: parsed.generatedPrompts ?? null,
      completedStepIds: Array.isArray(parsed.completedStepIds) ? parsed.completedStepIds : [],
      firebaseConfigRaw: typeof parsed.firebaseConfigRaw === 'string' ? parsed.firebaseConfigRaw : '',
      reflection: {
        biggestShift: parsed.reflection?.biggestShift ?? '',
        nextSemesterAction: parsed.reflection?.nextSemesterAction ?? '',
        startDate: parsed.reflection?.startDate ?? '',
      },
    };
  } catch {
    return createInitialState();
  }
}

export default function App() {
  const [state, setState] = useState<WorkshopState>(() => loadState());
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [activeSession, setActiveSession] = useState<SessionId>('4');
  const [launcherOpen, setLauncherOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const handleUpdateCard = (patch: Partial<ArchiveDesignCard>) => {
    setState((prev) => {
      const nextCard = { ...prev.designCard, ...patch };
      const wasDefaultWorkOrder = prev.workOrderText === buildWorkOrderText(prev.designCard);
      return {
        ...prev,
        designCard: nextCard,
        workOrderText: wasDefaultWorkOrder ? buildWorkOrderText(nextCard) : prev.workOrderText,
      };
    });
  };

  const handleToggleStep = (stepId: string) => {
    setState((prev) => {
      const exists = prev.completedStepIds.includes(stepId);
      const next = exists
        ? prev.completedStepIds.filter((id) => id !== stepId)
        : [...prev.completedStepIds, stepId];
      return { ...prev, completedStepIds: next };
    });
  };

  const handleSaveGeneratedPrompts = (generatedPrompts: GeneratedPrompts) => {
    setState((prev) => ({ ...prev, generatedPrompts }));
  };

  const handleUpdateReflection = (patch: Partial<ReflectionNotes>) => {
    setState((prev) => ({
      ...prev,
      reflection: { ...prev.reflection, ...patch },
    }));
  };

  const handleJumpSession = (session: SessionId) => {
    setActiveSession(session);
    setActiveTab('sessions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTab = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetAll = () => {
    const fresh = createInitialState();
    setState(fresh);
    setConfirmReset(false);
    setActiveTab('overview');
  };

  const totalCompleted = state.completedStepIds.filter((id) => ALL_STEP_IDS.includes(id)).length;
  const totalSteps = ALL_STEP_IDS.length;
  const progressPercent = Math.round((totalCompleted / totalSteps) * 100);
  const cleanVercel = cleanDomainFromUrl(state.designCard.vercelUrl);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigateTab('overview')}
            className="text-base font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            아카이브 제작 워크숍
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6" aria-label="주요 메뉴">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigateTab(item.id)}
                  className={`relative py-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-blue-700 font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-700" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action button */}
          <button
            type="button"
            onClick={() => setLauncherOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>외부 도구 열기</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Compact Mobile Nav Bar */}
        <nav
          className="flex md:hidden items-center gap-1 overflow-x-auto border-t border-slate-100 px-3 py-1.5"
          aria-label="모바일 메뉴"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateTab(item.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'bg-blue-50 text-blue-700' : 'text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Workbench Frame */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Left Navigation & Progress Sidebar (Desktop) */}
        <aside className="hidden xl:flex w-64 shrink-0 flex-col gap-5">
          {/* Progress Panel */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">전체 실습 진행률</span>
              <span className="font-mono font-bold text-blue-700 tabular-nums">
                {totalCompleted}/{totalSteps} ({progressPercent}%)
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-700 transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="mt-5 space-y-1.5">
              {SIDEBAR_SESSIONS.map((s) => {
                const done = s.stepIds.filter((id) => state.completedStepIds.includes(id)).length;
                const isComplete = done === s.stepIds.length;
                const isSelected = activeTab === 'sessions' && activeSession === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleJumpSession(s.id)}
                    className={`w-full rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/50'
                        : 'border-transparent hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-bold ${isSelected ? 'text-blue-800' : 'text-slate-900'}`}>
                        {s.label}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-[11px] text-slate-500 tabular-nums">
                        {isComplete && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />}
                        {done}/{s.stepIds.length}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-slate-500">{s.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Design Summary */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-slate-900">내 설계 요약</h2>
              <button
                type="button"
                onClick={() => handleNavigateTab('overview')}
                className="text-[11px] font-semibold text-blue-700 hover:underline cursor-pointer"
              >
                수정
              </button>
            </div>
            <dl className="space-y-2 text-xs">
              <div>
                <dt className="text-[11px] text-slate-500">사이트 이름</dt>
                <dd className="mt-0.5 truncate font-medium text-slate-900">{state.designCard.siteName || '미입력'}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-slate-500">관리자 계정</dt>
                <dd className="mt-0.5 truncate font-mono text-[11px] text-slate-800">
                  {state.designCard.adminEmail || '미입력'}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-slate-500">배포 주소</dt>
                <dd className="mt-0.5 truncate font-mono text-[11px] text-blue-700">
                  {cleanVercel ? (
                    <a href={`https://${cleanVercel}`} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {cleanVercel}
                    </a>
                  ) : (
                    <span className="text-slate-400">5교시 후 입력</span>
                  )}
                </dd>
              </div>
            </dl>

            <div className="border-t border-slate-100 pt-3">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 hover:text-red-600 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>실습 기록 초기화</span>
                </button>
              ) : (
                <div className="space-y-2">
                  <p className="text-[11px] font-medium text-red-700">저장된 체크와 입력을 모두 지울까요?</p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetAll}
                      className="rounded-md bg-red-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-red-700 cursor-pointer"
                    >
                      초기화
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      취소
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Main Active View */}
        <main className="min-w-0 flex-1 pb-12">
          {activeTab === 'overview' && (
            <OverviewView
              designCard={state.designCard}
              onUpdateCard={handleUpdateCard}
              onNavigateTab={handleNavigateTab}
              onJumpSession={handleJumpSession}
            />
          )}

          {activeTab === 'prompt-team' && (
            <PromptTeamView
              designCard={state.designCard}
              workOrderText={state.workOrderText}
              onChangeWorkOrder={(workOrderText) => setState((prev) => ({ ...prev, workOrderText }))}
              generatedPrompts={state.generatedPrompts}
              onSaveGeneratedPrompts={handleSaveGeneratedPrompts}
              onJumpSession={handleJumpSession}
            />
          )}

          {activeTab === 'sessions' && (
            <SessionsView
              activeSession={activeSession}
              onSelectSession={setActiveSession}
              designCard={state.designCard}
              onUpdateCard={handleUpdateCard}
              generatedPrompts={state.generatedPrompts}
              completedStepIds={state.completedStepIds}
              onToggleStep={handleToggleStep}
              firebaseConfigRaw={state.firebaseConfigRaw}
              onChangeFirebaseConfig={(firebaseConfigRaw) =>
                setState((prev) => ({ ...prev, firebaseConfigRaw }))
              }
              onNavigateTab={handleNavigateTab}
            />
          )}

          {activeTab === 'troubleshoot' && <TroubleshootView designCard={state.designCard} />}

          {activeTab === 'checklist' && (
            <FinalChecklistView
              designCard={state.designCard}
              completedStepIds={state.completedStepIds}
              onToggleStep={handleToggleStep}
              reflection={state.reflection}
              onUpdateReflection={handleUpdateReflection}
            />
          )}
        </main>
      </div>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>4–7교시 영재교육 아카이브 제작 실습 내비게이터</span>
          <span>모든 입력과 진행 상태는 현재 브라우저에 자동 저장됩니다.</span>
        </div>
      </footer>

      {/* Quick External Tool Launcher Drawer */}
      <ToolLauncherDrawer
        open={launcherOpen}
        onClose={() => setLauncherOpen(false)}
        designCard={state.designCard}
      />
    </div>
  );
}
