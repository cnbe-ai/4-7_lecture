import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  ExternalLink,
  FolderOpen,
  GitBranch,
  Globe,
  Info,
  KeyRound,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { EXTERNAL_TOOLS, cleanDomainFromUrl } from '../data/workshopData';
import type { ArchiveDesignCard, NavTab, SessionId } from '../types';

interface OverviewViewProps {
  designCard: ArchiveDesignCard;
  onUpdateCard: (patch: Partial<ArchiveDesignCard>) => void;
  onNavigateTab: (tab: NavTab) => void;
  onJumpSession: (session: SessionId) => void;
}

const SCHOOL_LEVELS = ['초등', '중등', '고등', '영재학교·과학고'];

const SAFETY_PROMISES = [
  {
    num: '약속 1',
    title: '단순한 기술만',
    body: 'Vite + React(JavaScript) + Tailwind로 고정합니다. 오류가 잦은 TypeScript는 쓰지 않습니다.',
  },
  {
    num: '약속 2',
    title: '확인 후 올리기',
    body: 'npm run build 검사에서 오류 0건일 때만 GitHub에 올리고, vercel.json으로 새로고침 404를 막습니다.',
  },
  {
    num: '약속 3',
    title: '무료 범위 안에서',
    body: '결제 카드가 필요한 Storage·Functions는 쓰지 않습니다. 파일은 구글 드라이브에 두고 링크만 연결합니다.',
  },
  {
    num: '약속 4',
    title: '비밀은 올리지 않기',
    body: 'Gemini API 키는 코드나 GitHub가 아니라 내 브라우저에만 두고, 초고는 관리자만 읽도록 보안 규칙으로 막습니다.',
  },
];

export function OverviewView({
  designCard,
  onUpdateCard,
  onNavigateTab,
  onJumpSession,
}: OverviewViewProps) {
  const [selectedToolId, setSelectedToolId] = useState<string>('antigravity');
  const selectedTool = EXTERNAL_TOOLS.find((t) => t.id === selectedToolId) ?? EXTERNAL_TOOLS[1];

  const cleanVercel = cleanDomainFromUrl(designCard.vercelUrl);
  const cardFilledCount = [
    designCard.siteName,
    designCard.schoolLevel,
    designCard.subject,
    designCard.themeMood,
    designCard.adminEmail,
    designCard.initialItems,
  ].filter((v) => v.trim().length > 0).length;

  return (
    <div className="space-y-8">
      {/* Intro Hero */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span>4–7교시 실습 내비게이터</span>
              <span aria-hidden="true">·</span>
              <span>나만의 교육·연구 아카이브 제작</span>
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              코드는 AI가 씁니다. 우리는 설계하고, 열고, 확인합니다.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              아래 설계 카드를 한 번만 채우면 Sam · Jenny · Will 프롬프트 전문가 팀의 3단계 프롬프트, Firebase 보안 규칙, 승인된 도메인, GitHub·Vercel 실행 가이드가 내 정보에 맞게 자동으로 채워집니다.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateTab('prompt-team')}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>프롬프트 3단계 만들기</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onJumpSession('4')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>4교시 바로 시작</span>
            </button>
          </div>
        </div>

        {/* Browser integration clarity notice */}
        <div className="mt-6 flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-slate-900">외부 도구 연동 방식 안내:</strong>{' '}
            웹 보안 정책상 이 앱이 선생님의 개인 GitHub · Vercel · Firebase 계정에 대신 로그인하거나 내 컴퓨터의 Antigravity IDE를 원격 조작할 수는 없습니다. 대신 각 단계에서 필요한 공식 콘솔 페이지를 정확한 화면으로 바로 열어 드리고, 클릭 순서와 내 이메일·도메인이 자동 반영된 프롬프트·보안 규칙을 원클릭 복사할 수 있게 연결해 드립니다.
          </p>
        </div>
      </section>

      {/* Interactive 5-Tool Architecture Diagram (Slide 56) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">전체 구조를 한눈에 · 도구를 눌러 역할을 확인하세요</p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">도구 다섯 개가 맡은 일은 서로 다릅니다</h2>
          </div>
          <p className="text-xs text-slate-500">나중에 고칠 때도 같은 길: 작업실 → 보관소 → 전시장</p>
        </div>

        {/* Main Pipeline Row */}
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
          {[
            { id: 'antigravity', icon: Terminal, step: '1. 작업실', session: '4교시' },
            { id: 'github', icon: GitBranch, step: '2. 원본 보관소', session: '5교시' },
            { id: 'vercel', icon: Globe, step: '3. 전시장', session: '5교시' },
          ].map((node) => {
            const tool = EXTERNAL_TOOLS.find((t) => t.id === node.id)!;
            const Icon = node.icon;
            const isActive = selectedToolId === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedToolId(node.id)}
                className={`group flex flex-col items-start rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'border-blue-600 bg-blue-50/50'
                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex w-full items-center justify-between text-xs text-slate-500">
                  <span className={isActive ? 'font-semibold text-blue-700' : 'font-medium'}>{node.step}</span>
                  <span>{node.session}</span>
                </div>
                <div className="mt-2.5 flex items-center gap-2.5">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                      isActive ? 'bg-blue-700 text-white' : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-base font-bold text-slate-900">{tool.name}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{tool.purpose}</p>
              </button>
            );
          })}
        </div>

        {/* Supporting Services Row */}
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
          {[
            { id: 'firebase', icon: Database, step: '출입 관리와 소장 목록', session: '6교시' },
            { id: 'aistudio', icon: KeyRound, step: '전시장의 AI 조교 열쇠', session: '7교시' },
          ].map((node) => {
            const tool = EXTERNAL_TOOLS.find((t) => t.id === node.id)!;
            const Icon = node.icon;
            const isActive = selectedToolId === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedToolId(node.id)}
                className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'border-blue-600 bg-blue-50/50'
                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    isActive ? 'bg-blue-700 text-white' : 'bg-white text-slate-700 border border-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className={isActive ? 'font-semibold text-blue-700' : 'font-medium'}>{node.step}</span>
                    <span aria-hidden="true">·</span>
                    <span>{node.session}</span>
                  </div>
                  <div className="mt-0.5 text-base font-bold text-slate-900">{tool.name}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{tool.purpose}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Tool Action Bar */}
        <div className="mt-5 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-slate-600">
            <span className="font-semibold text-slate-900">{selectedTool.name} 미리 확인:</span>{' '}
            {selectedTool.preCheck}
          </div>
          <a
            href={selectedTool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:border-blue-600 hover:text-blue-700 whitespace-nowrap shrink-0 transition-colors"
          >
            <span>{selectedTool.actionLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Archive Design Card (Slide 59) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">4교시 출발 활동 · 자동 저장됨</p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">내 아카이브 설계 카드</h2>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 tabular-nums">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>핵심 항목 {cardFilledCount} / 6 입력됨</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="card-siteName" className="block text-xs font-semibold text-slate-700">
              사이트 이름
            </label>
            <input
              id="card-siteName"
              type="text"
              value={designCard.siteName}
              onChange={(e) => onUpdateCard({ siteName: e.target.value })}
              placeholder="예: 김OO의 과학영재 수업 아카이브"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="card-role" className="block text-xs font-semibold text-slate-700">
              내 역할 / 소속 (작업지시서 자동 반영)
            </label>
            <input
              id="card-role"
              type="text"
              value={designCard.role}
              onChange={(e) => onUpdateCard({ role: e.target.value })}
              placeholder="예: 영재교육원 교사"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold text-slate-700">학교급</span>
            <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 sm:grid-cols-4">
              {SCHOOL_LEVELS.map((lvl) => {
                const active = designCard.schoolLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => onUpdateCard({ schoolLevel: lvl })}
                    className={`rounded-md px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-blue-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="card-subject" className="block text-xs font-semibold text-slate-700">
              주 교과 및 융합 주제
            </label>
            <input
              id="card-subject"
              type="text"
              value={designCard.subject}
              onChange={(e) => onUpdateCard({ subject: e.target.value })}
              placeholder="예: 과학 (융합 주제: 데이터, 환경)"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="card-mood" className="block text-xs font-semibold text-slate-700">
              대표 색과 분위기
            </label>
            <input
              id="card-mood"
              type="text"
              value={designCard.themeMood}
              onChange={(e) => onUpdateCard({ themeMood: e.target.value })}
              placeholder="예: 남색과 노랑, 차분한 학술 분위기"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="card-email" className="block text-xs font-semibold text-slate-700">
              관리자 개인 구글 계정 (Firestore 보안 규칙에 자동 입력)
            </label>
            <input
              id="card-email"
              type="email"
              value={designCard.adminEmail}
              onChange={(e) => onUpdateCard({ adminEmail: e.target.value })}
              placeholder="예: teacher.name@gmail.com (학교 계정 제외)"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="card-repo" className="block text-xs font-semibold text-slate-700">
              GitHub 저장소 이름 (영어 소문자·하이픈)
            </label>
            <input
              id="card-repo"
              type="text"
              value={designCard.repoName}
              onChange={(e) => onUpdateCard({ repoName: e.target.value })}
              placeholder="my-gifted-archive"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="card-vercel" className="block text-xs font-semibold text-slate-700">
              배포된 Vercel 주소 (5교시 완료 후 입력)
            </label>
            <input
              id="card-vercel"
              type="text"
              value={designCard.vercelUrl}
              onChange={(e) => onUpdateCard({ vercelUrl: e.target.value })}
              placeholder="예: https://my-gifted-archive.vercel.app"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
            {cleanVercel && (
              <p className="mt-1 text-[11px] text-slate-500">
                Firebase 승인 도메인용 자동 정제값: <span className="font-mono font-semibold text-blue-700">{cleanVercel}</span>
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="card-items" className="block text-xs font-semibold text-slate-700">
              처음 올릴 자료 3건 (오전 산출물 메모)
            </label>
            <input
              id="card-items"
              type="text"
              value={designCard.initialItems}
              onChange={(e) => onUpdateCard({ initialItems: e.target.value })}
              placeholder="예: 오전의 P 기획서, R 보고서, 핵심 질문"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-950">
          <FolderOpen className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <p>
            내 컴퓨터에 <strong>영어 이름의 빈 폴더</strong>를 미리 만들어 두세요. 예:{' '}
            <code className="font-mono font-semibold text-amber-950">C:\archive</code>{' '}
            (한글 폴더명, 공백, OneDrive 동기화 폴더는 빌드 오류의 원인이 됩니다.)
          </p>
        </div>
      </section>

      {/* 4 Safety Promises (Slide 58) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">실패를 줄이는 네 가지 안전장치</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">프롬프트에 미리 들어 있는 약속</h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('prompt-team')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>프롬프트 팀으로 이동</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SAFETY_PROMISES.map((item) => (
            <div key={item.num} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
              <div className="text-xs font-semibold text-blue-700">{item.num}</div>
              <h3 className="mt-1 text-sm font-bold text-slate-900">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
