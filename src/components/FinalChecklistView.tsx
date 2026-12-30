import { CheckCircle2, Circle, Home, ShieldCheck } from 'lucide-react';
import { SAFETY_CHECKLIST_ITEMS, cleanDomainFromUrl } from '../data/workshopData';
import type { ArchiveDesignCard, ReflectionNotes } from '../types';
import { CopyButton, DownloadTextButton } from './CopyButton';

interface FinalChecklistViewProps {
  designCard: ArchiveDesignCard;
  completedStepIds: string[];
  onToggleStep: (stepId: string) => void;
  reflection: ReflectionNotes;
  onUpdateReflection: (patch: Partial<ReflectionNotes>) => void;
}

export function FinalChecklistView({
  designCard,
  completedStepIds,
  onToggleStep,
  reflection,
  onUpdateReflection,
}: FinalChecklistViewProps) {
  const dataItems = SAFETY_CHECKLIST_ITEMS.filter((item) => item.group === 'data');
  const pcItems = SAFETY_CHECKLIST_ITEMS.filter((item) => item.group === 'pc');
  const repoName = designCard.repoName.trim() || 'my-gifted-archive';
  const cleanDomain = cleanDomainFromUrl(designCard.vercelUrl);
  const homeContinuePrompt = `내 GitHub의 ${repoName} 저장소를 내려받아(clone) 패키지 설치 후 실행해 줘.`;

  const totalChecked = SAFETY_CHECKLIST_ITEMS.filter((i) => completedStepIds.includes(i.id)).length;

  const summaryMarkdown = `# 아카이브 제작 워크숍 최종 요약 리포트

## 1. 내 아카이브 설계 카드
- 사이트 이름: ${designCard.siteName || '(미입력)'}
- 역할/소속: ${designCard.role || '(미입력)'}
- 학교급 / 주 교과: ${designCard.schoolLevel || '(미입력)'} / ${designCard.subject || '(미입력)'}
- 대표 색과 분위기: ${designCard.themeMood || '(미입력)'}
- 관리자 구글 계정: ${designCard.adminEmail || '(미입력)'}
- GitHub 저장소: ${repoName}
- 배포된 아카이브 주소: ${cleanDomain ? `https://${cleanDomain}` : '(미입력)'}
- 처음 올릴 자료 3건: ${designCard.initialItems || '(미입력)'}

## 2. 공개 전 점검 현황 (${totalChecked} / ${SAFETY_CHECKLIST_ITEMS.length} 완료)
${SAFETY_CHECKLIST_ITEMS.map((item) => `- [${completedStepIds.includes(item.id) ? 'x' : ' '}] ${item.label}`).join('\n')}

## 3. 집에서 이어 하기 명령어
\`${homeContinuePrompt}\`

## 4. 연수 이후 성찰 기록
- 오늘 가장 크게 바뀐 생각: ${reflection.biggestShift || '(미작성)'}
- 다음 학기에 바꿀 한 가지: ${reflection.nextSemesterAction || '(미작성)'}
- 시작할 날짜: ${reflection.startDate || '(미정)'}
`;

  return (
    <div className="space-y-8">
      {/* 8-Point Pre-Publish Checklist (Slide 99) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">7교시 마무리 · 공개 전 점검</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">주소를 공유하기 전에 여덟 가지를 확인합니다</h1>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-700 tabular-nums">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>{totalChecked} / 8 확인 완료</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Group 1: Data Safety */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5">
            <div className="text-xs font-semibold text-blue-700">자료 안전성</div>
            <h2 className="mt-0.5 text-base font-bold text-slate-900">공개해도 되는가</h2>
            <div className="mt-4 space-y-2.5">
              {dataItems.map((item) => {
                const checked = completedStepIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleStep(item.id)}
                    className="flex w-full items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-left transition-colors hover:border-blue-300 cursor-pointer"
                  >
                    {checked ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
                    )}
                    <span className={`text-xs leading-relaxed ${checked ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Group 2: Shared Computer Cleanup */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-amber-800">공용 컴퓨터 보안</div>
                <h2 className="mt-0.5 text-base font-bold text-slate-900">흔적을 지웠는가</h2>
              </div>
              <CopyButton text="GitHub 로그아웃해 줘" label='"GitHub 로그아웃" 복사' />
            </div>
            <div className="mt-4 space-y-2.5">
              {pcItems.map((item) => {
                const checked = completedStepIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleStep(item.id)}
                    className="flex w-full items-start gap-3 rounded-lg border border-amber-200/80 bg-white p-3.5 text-left transition-colors hover:border-amber-400 cursor-pointer"
                  >
                    {checked ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
                    )}
                    <span className={`text-xs leading-relaxed ${checked ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Continue at home (Slide 99) */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Home className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
            <div className="text-xs leading-relaxed text-slate-700">
              <strong className="font-semibold text-slate-900">집에서 이어 하기:</strong> Antigravity에서{' '}
              <code className="font-mono font-semibold text-blue-700">“{homeContinuePrompt}”</code> 라고 말하면 됩니다.
            </div>
          </div>
          <CopyButton text={homeContinuePrompt} label="이어하기 문장 복사" />
        </div>
      </section>

      {/* Post-workshop roadmap & Reflection (Slide 100) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">연수 이후 · 작게 채우고, 함께 키웁니다</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">실천 목표와 나의 성찰 기록</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CopyButton text={summaryMarkdown} label="실습 요약 복사" />
            <DownloadTextButton
              filename={`${repoName}-워크숍-요약.md`}
              content={summaryMarkdown}
              label="요약 리포트(.md) 저장"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { when: '이번 주', title: '자료 5건 올리기', desc: '이미 가진 지도안과 활동지를 올립니다. 제목, 요약, 태그만 있어도 충분합니다.' },
            { when: '이번 학기', title: '수업에서 써 보기', desc: 'P 프로그램 중 한 차시를 운영하고, 학생 반응과 고친 점을 아카이브에 덧붙입니다.' },
            { when: '다음 학기', title: '함께 쓰는 아카이브', desc: '같은 교과 선생님과 주소를 나누고, 필요한 기능을 프롬프트로 더해 나갑니다.' },
          ].map((goal) => (
            <div key={goal.when} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <div className="text-xs font-semibold text-blue-700">{goal.when}</div>
              <h3 className="mt-1 text-sm font-bold text-slate-900">{goal.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{goal.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="ref-shift" className="block text-xs font-semibold text-slate-700">
              오늘 가장 크게 바뀐 생각
            </label>
            <textarea
              id="ref-shift"
              rows={3}
              value={reflection.biggestShift}
              onChange={(e) => onUpdateReflection({ biggestShift: e.target.value })}
              placeholder="예: 코딩을 몰라도 구조를 설계하고 검증할 줄 알면 나만의 교육 아카이브를 직접 운영할 수 있다는 점이 새로웠다."
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3 text-xs leading-relaxed text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="ref-action" className="block text-xs font-semibold text-slate-700">
                다음 학기에 바꿀 한 가지
              </label>
              <input
                id="ref-action"
                type="text"
                value={reflection.nextSemesterAction}
                onChange={(e) => onUpdateReflection({ nextSemesterAction: e.target.value })}
                placeholder="예: 매 차시 학생이 먼저 탐구 질문 3개를 쓴 뒤 AI와 비교하는 루틴 도입"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="ref-date" className="block text-xs font-semibold text-slate-700">
                시작할 날짜
              </label>
              <input
                id="ref-date"
                type="date"
                value={reflection.startDate}
                onChange={(e) => onUpdateReflection({ startDate: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-mono text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
