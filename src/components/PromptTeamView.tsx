import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  RefreshCw,
  Users,
} from 'lucide-react';
import {
  CODING_PROMPT_TEAM_SKILL_TEXT,
  buildStarterPrompts,
  buildWorkOrderText,
} from '../data/workshopData';
import type { ArchiveDesignCard, GeneratedPrompts, SessionId } from '../types';
import { CopyButton, DownloadTextButton } from './CopyButton';

interface PromptTeamViewProps {
  designCard: ArchiveDesignCard;
  workOrderText: string;
  onChangeWorkOrder: (value: string) => void;
  generatedPrompts: GeneratedPrompts | null;
  onSaveGeneratedPrompts: (result: GeneratedPrompts) => void;
  onJumpSession: (session: SessionId) => void;
}

type PromptTab = '1' | '2' | '3';

export function PromptTeamView({
  designCard,
  workOrderText,
  onChangeWorkOrder,
  generatedPrompts,
  onSaveGeneratedPrompts,
  onJumpSession,
}: PromptTeamViewProps) {
  const [mode, setMode] = useState<'ready-prompts' | 'gemini-web'>('ready-prompts');
  const [activePromptTab, setActivePromptTab] = useState<PromptTab>('1');

  const starter = useMemo(() => buildStarterPrompts(designCard), [designCard]);

  const teamAudit = useMemo(() => {
    const hasSite = designCard.siteName.trim().length > 0;
    const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(designCard.adminEmail.trim());
    const validRepo = /^[a-z0-9-]+$/.test(designCard.repoName.trim());

    return {
      sam: hasSite
        ? `'${designCard.siteName}' (${designCard.schoolLevel} · ${designCard.subject}) 목표와 3단계 범위가 반영되었습니다.`
        : '전체 흐름 탭에서 사이트 이름을 입력하면 프롬프트 제목과 설명이 내 사이트에 맞게 바뀝니다.',
      jenny:
        hasEmail && validRepo
          ? `관리자 계정(${designCard.adminEmail})과 저장소(${designCard.repoName})가 무료 Spark · Vercel 규칙에 맞게 확인되었습니다.`
          : !hasEmail
            ? '관리자 개인 @gmail.com 주소를 설계 카드에 입력하면 프롬프트 2와 보안 규칙에 자동 반영됩니다.'
            : 'GitHub 저장소 이름은 영어 소문자·숫자·하이픈(-)만 사용하는 것이 안전합니다.',
      will: '3개 프롬프트 모두 마지막에 입문자용 클릭 안내 대기 문장과 눈으로 확인할 체크리스트 3가지 요청이 포함되어 있습니다.',
    };
  }, [designCard]);

  const handleSyncWorkOrder = () => {
    onChangeWorkOrder(buildWorkOrderText(designCard));
  };

  const handleRebuildFromCard = () => {
    const fresh = buildStarterPrompts(designCard);
    onSaveGeneratedPrompts({
      samReview: teamAudit.sam,
      jennyReview: teamAudit.jenny,
      willReview: teamAudit.will,
      prompt1: fresh.prompt1,
      prompt2: fresh.prompt2,
      prompt3: fresh.prompt3,
      generatedAt: new Date().toLocaleTimeString('ko-KR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  };

  const activePromptContent = generatedPrompts
    ? activePromptTab === '1'
      ? generatedPrompts.prompt1
      : activePromptTab === '2'
        ? generatedPrompts.prompt2
        : generatedPrompts.prompt3
    : activePromptTab === '1'
      ? starter.prompt1
      : activePromptTab === '2'
        ? starter.prompt2
        : starter.prompt3;

  const activePromptLabel =
    activePromptTab === '1'
      ? '프롬프트 1 (4~5교시: 환경 세팅 + 제작 + GitHub · Vercel)'
      : activePromptTab === '2'
        ? '프롬프트 2 (6교시: Firebase 로그인 · 저장 · 재배포)'
        : '프롬프트 3 (7교시: Gemini 3.5 Flash Lite AI 조교 추가)';

  const handleEditPrompt = (nextText: string) => {
    if (!generatedPrompts) {
      onSaveGeneratedPrompts({
        samReview: teamAudit.sam,
        jennyReview: teamAudit.jenny,
        willReview: teamAudit.will,
        prompt1: activePromptTab === '1' ? nextText : starter.prompt1,
        prompt2: activePromptTab === '2' ? nextText : starter.prompt2,
        prompt3: activePromptTab === '3' ? nextText : starter.prompt3,
        generatedAt: '직접 편집됨',
      });
      return;
    }
    onSaveGeneratedPrompts({
      ...generatedPrompts,
      prompt1: activePromptTab === '1' ? nextText : generatedPrompts.prompt1,
      prompt2: activePromptTab === '2' ? nextText : generatedPrompts.prompt2,
      prompt3: activePromptTab === '3' ? nextText : generatedPrompts.prompt3,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header & Team Roles (Slide 60) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">4교시 실습 · 코딩 프롬프트 작성하기</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">AI 프롬프트 전문가 팀 (Sam · Jenny · Will)</h1>
            <p className="mt-2 text-sm text-slate-600">
              설계 카드가 자동 반영된 3단계 Antigravity 프롬프트를 바로 복사해 쓰거나, 원본 스킬·작업지시서 파일을 내려받아 본인 Gemini에서 직접 실행해 볼 수 있습니다.
            </p>
          </div>

          <div className="inline-flex rounded-lg bg-slate-100 p-1 shrink-0">
            <button
              type="button"
              onClick={() => setMode('ready-prompts')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'ready-prompts' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              맞춤 3단계 프롬프트
            </button>
            <button
              type="button"
              onClick={() => setMode('gemini-web')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'gemini-web' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Gemini 웹 스킬 등록 실습
            </button>
          </div>
        </div>

        {/* Sam, Jenny, Will Team Cards with live card validation */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              name: 'Sam',
              role: '구조 설계 · 프롬프트 아키텍트',
              desc: '무엇을 누구를 위해 만드는지 정리하고 모호한 요구를 분명한 명세로 바꿉니다.',
              check: teamAudit.sam,
            },
            {
              name: 'Jenny',
              role: '기술 점검 · 도메인 전문가',
              desc: 'Vite+React(JS)+Tailwind 고정, 무료 요금제 범위, 보안과 빌드 오류 방지를 점검합니다.',
              check: teamAudit.jenny,
            },
            {
              name: 'Will',
              role: '최종 검토 · 팀 리더',
              desc: '코딩 입문자가 그대로 따라 할 수 있도록 중복을 줄이고 순서를 다듬습니다.',
              check: teamAudit.will,
            },
          ].map((member) => (
            <div key={member.name} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">{member.name}</h2>
                <span className="text-xs font-medium text-slate-500">{member.role}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{member.desc}</p>
              <div className="mt-3 flex items-start gap-1.5 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-800">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700" aria-hidden="true" />
                <span>{member.check}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {mode === 'gemini-web' ? (
        /* Mode B: Gemini Web Skill Registration Guide (Slides 61-62) */
        <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Gemini 웹에 스킬 등록하고 작업지시서 실행하기</h2>
              <p className="mt-1 text-xs text-slate-600">
                연수 교재 61~62쪽 순서 그대로 각자의 Gemini 계정에서 스킬을 등록해 3단계 프롬프트를 직접 생성할 때 사용합니다.
              </p>
            </div>
            <a
              href="https://gemini.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              <span>Gemini 열기</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Step 1: Skill File */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold text-blue-700">1단계 · 스킬 파일 준비</span>
                  <h3 className="mt-0.5 text-base font-bold text-slate-900">코딩 AI 프롬프트 전문가 팀.txt</h3>
                </div>
                <Users className="h-5 w-5 text-slate-400" aria-hidden="true" />
              </div>

              <ol className="space-y-2 text-xs leading-relaxed text-slate-700 list-decimal pl-4">
                <li>아래 버튼으로 <strong className="font-semibold">코딩 AI 프롬프트 전문가 팀.txt</strong> 파일을 내려받습니다.</li>
                <li>Gemini 채팅창에 파일을 첨부하고 <code className="rounded bg-white px-1.5 py-0.5 font-mono text-slate-900 border border-slate-200">이 파일을 스킬로 등록해줘.</code> 라고 입력합니다.</li>
                <li>등록 후 <code className="rounded bg-white px-1.5 py-0.5 font-mono text-slate-900 border border-slate-200">@coding-ai-prompt-team 너의 기능과 사용법</code> 으로 확인합니다.</li>
              </ol>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <DownloadTextButton
                  filename="코딩 AI 프롬프트 전문가 팀.txt"
                  content={CODING_PROMPT_TEAM_SKILL_TEXT}
                  label="스킬 파일(.txt) 다운로드"
                />
                <CopyButton text="이 파일을 스킬로 등록해줘." label="등록 문구 복사" />
                <CopyButton text={CODING_PROMPT_TEAM_SKILL_TEXT} label="스킬 본문 복사" variant="ghost" />
              </div>
            </div>

            {/* Step 2: Work Order File */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold text-blue-700">2단계 · 내 맞춤형 작업지시서 실행</span>
                  <h3 className="mt-0.5 text-base font-bold text-slate-900">작업지시.txt (설계 카드 자동 반영)</h3>
                </div>
                <FileText className="h-5 w-5 text-slate-400" aria-hidden="true" />
              </div>

              <ol className="space-y-2 text-xs leading-relaxed text-slate-700 list-decimal pl-4">
                <li>설계 카드 내용이 이미 반영된 <strong className="font-semibold">작업지시.txt</strong>를 내려받습니다.</li>
                <li>Gemini 새 채팅창에서 <code className="rounded bg-white px-1.5 py-0.5 font-mono text-slate-900 border border-slate-200">@coding-ai-prompt-team</code> 스킬을 불러온 뒤 파일을 첨부합니다.</li>
                <li><code className="rounded bg-white px-1.5 py-0.5 font-mono text-slate-900 border border-slate-200">작업지시 파일 내용을 바탕으로 프롬프트 생성해줘.</code> 를 전송해 3단계 프롬프트를 받습니다.</li>
              </ol>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <DownloadTextButton
                  filename="작업지시.txt"
                  content={workOrderText}
                  label="맞춤 작업지시.txt 다운로드"
                />
                <CopyButton text="작업지시 파일 내용을 바탕으로 프롬프트 생성해줘." label="요청 문구 복사" />
                <CopyButton text={workOrderText} label="지시서 본문 복사" variant="ghost" />
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* Mode A: Instant Personalized 3-Stage Prompt Workbench */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Editable Work Order */}
          <section className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900">맞춤 작업지시서 (작업지시.txt)</h2>
                <p className="mt-0.5 text-xs text-slate-500">Gemini에 첨부하거나 그대로 보관해 쓸 수 있습니다.</p>
              </div>
              <button
                type="button"
                onClick={handleSyncWorkOrder}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>설계 카드 반영</span>
              </button>
            </div>

            <textarea
              value={workOrderText}
              onChange={(e) => onChangeWorkOrder(e.target.value)}
              rows={16}
              aria-label="작업지시서 내용"
              className="mt-4 w-full flex-1 rounded-lg border border-slate-300 bg-slate-50/40 p-3.5 font-mono text-xs leading-relaxed text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <DownloadTextButton filename="작업지시.txt" content={workOrderText} label="작업지시.txt 저장" />
                <CopyButton text={workOrderText} label="지시서 복사" />
              </div>
              <a
                href="https://gemini.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <span>Gemini에서 실행</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* Right: 3-Stage Antigravity Prompt Output */}
          <section className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 flex flex-col">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>Antigravity 복사용 완성 프롬프트</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-blue-700">
                    {generatedPrompts ? `사용자 맞춤 저장됨 (${generatedPrompts.generatedAt})` : '설계 카드 자동 반영됨'}
                  </span>
                </div>
                <h2 className="mt-0.5 text-base font-bold text-slate-900">{activePromptLabel}</h2>
              </div>

              <div className="inline-flex rounded-lg bg-slate-100 p-1 shrink-0">
                {(['1', '2', '3'] as PromptTab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActivePromptTab(tab)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      activePromptTab === tab
                        ? 'bg-white text-blue-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    프롬프트 {tab}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              value={activePromptContent}
              onChange={(e) => handleEditPrompt(e.target.value)}
              rows={16}
              aria-label={activePromptLabel}
              className="mt-4 w-full flex-1 rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-3 text-xs text-slate-500 tabular-nums">
                <span>총 {activePromptContent.length.toLocaleString()}자</span>
                <button
                  type="button"
                  onClick={handleRebuildFromCard}
                  className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-blue-700 cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  <span>설계 카드로 다시 채우기</span>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <CopyButton text={activePromptContent} label={`프롬프트 ${activePromptTab} 복사`} variant="primary" />
                <button
                  type="button"
                  onClick={() => onJumpSession(activePromptTab === '1' ? '4' : activePromptTab === '2' ? '6' : '7')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{activePromptTab === '1' ? '4교시' : activePromptTab === '2' ? '6교시' : '7교시'} 실습으로</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
