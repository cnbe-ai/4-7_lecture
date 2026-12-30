import { useMemo, useState } from 'react';
import {
  ExternalLink,
  Paintbrush,
  Search,
  Stethoscope,
} from 'lucide-react';
import { DESIGN_EXAMPLES, ERROR_DICTIONARY } from '../data/workshopData';
import type { ArchiveDesignCard } from '../types';
import { CopyButton } from './CopyButton';

interface TroubleshootViewProps {
  designCard: ArchiveDesignCard;
}

const STAGES = [
  '4교시 · 설치 및 GitHub 로그인',
  '5교시 · 빌드 및 Vercel 배포',
  '6교시 · Firebase 로그인 및 저장',
  '7교시 · Gemini API 조교 연결',
];

const DESIGN_TARGETS = [
  '맨 위 소개(헤더) 영역',
  '자료 카드 목록',
  '검색 및 교과 필터 영역',
  '휴대전화(모바일) 화면',
  '버튼과 대표 색상',
];

interface LocalDiagnosis {
  title: string;
  plainCause: string;
  manualSteps: string[];
  antigravityPrompt: string;
}

function diagnoseLocally(stage: string, rawError: string, adminEmail: string): LocalDiagnosis {
  const lower = rawError.toLowerCase();

  if (lower.includes('unauthorized-domain') || lower.includes('unauthorized domain') || lower.includes('승인된 도메인')) {
    return {
      title: 'Firebase 승인된 도메인 누락',
      plainCause: 'Firebase가 새로 배포한 .vercel.app 인터넷 주소를 아직 허용 목록에 등록하지 않아 Google 로그인 팝업을 막고 있습니다.',
      manualSteps: [
        'Firebase 콘솔 → Authentication → 설정(Settings) → 승인된 도메인(Authorized domains)으로 이동합니다.',
        '[도메인 추가]를 누르고 https:// 를 뺀 순수 .vercel.app 주소만 입력한 뒤 추가합니다.',
        '1분 후 내 사이트를 새로고침해 다시 Google 로그인을 시도합니다.',
      ],
      antigravityPrompt: `인터넷 주소에서만 Firebase Google 로그인이 auth/unauthorized-domain 오류로 막혀. src/firebase.js의 authDomain이 맞는지 확인하고, 로그인 오류 시 승인된 도메인 확인 안내를 쉬운 한국어로 띄워 줘.`,
    };
  }

  if (lower.includes('permission') || lower.includes('insufficient') || lower.includes('거부')) {
    return {
      title: 'Firestore 보안 규칙 권한 거부',
      plainCause: 'Firestore 보안 규칙에 적은 관리자 이메일에 오타가 있거나, 규칙을 붙여넣은 뒤 상단의 [게시(Publish)] 버튼을 누르지 않은 상태입니다.',
      manualSteps: [
        `Firebase 콘솔 → Firestore Database → 규칙(Rules) 탭을 엽니다.`,
        `관리자 이메일이 실제 로그인한 계정(${adminEmail || '본인 @gmail.com'})과 정확히 일치하는지 확인합니다.`,
        '오른쪽 위 [게시(Publish)] 버튼을 반드시 눌러 적용합니다.',
      ],
      antigravityPrompt: `Firestore에 저장할 때 권한 오류(Missing or insufficient permissions)가 나. src/firebase.js와 Firestore 컬렉션 이름(archives/resources/drafts)이 보안 규칙과 정확히 일치하는지 확인하고 고쳐 줘.`,
    };
  }

  if (lower.includes('404') || lower.includes('not_found') || lower.includes('새로고침')) {
    return {
      title: '새로고침 404 또는 경로 오류',
      plainCause: 'Vercel에서 새로고침 시 SPA 라우팅을 index.html로 돌려주는 vercel.json 설정이 없거나 경로가 잘못되었습니다.',
      manualSteps: [
        '프로젝트 최상단 폴더에 vercel.json 파일이 있는지 확인합니다.',
        '아래 해결 문장을 Antigravity에 붙여넣어 vercel.json을 추가하고 GitHub에 다시 올립니다.',
      ],
      antigravityPrompt: `배포된 사이트에서 새로고침하면 404 오류가 나와. 프로젝트 최상단(루트)에 SPA 리라이트용 vercel.json을 추가하고, npm run build 검증 후 GitHub에 푸시해 줘.`,
    };
  }

  if (lower.includes('package.json') || lower.includes('vercel') || lower.includes('could not resolve') || lower.includes('build')) {
    return {
      title: '빌드 또는 폴더 구조 오류',
      plainCause: 'package.json이 하위 폴더 안에 이중으로 들어 있거나, 오타·누락된 파일 때문에 빌드 검사(npm run build)가 실패했습니다.',
      manualSteps: [
        'GitHub 저장소 첫 화면에 package.json이 바로 보이는지 확인합니다.',
        '아래 오류 해결 문장을 Antigravity 채팅창에 그대로 붙여넣어 자동 수정을 요청합니다.',
      ],
      antigravityPrompt: `다음 빌드/배포 오류가 무슨 뜻인지 쉬운 말로 설명하고 고쳐 줘. TypeScript는 쓰지 말고, package.json이 루트에 있는지 확인한 뒤 npm run build 오류 0건 통과 후 GitHub에 올려 줘.\n\n[오류 내용]\n${rawError.trim()}`,
    };
  }

  if (lower.includes('400') || lower.includes('401') || lower.includes('api_key') || lower.includes('api key')) {
    return {
      title: 'Gemini API 키 형식 또는 인증 오류',
      plainCause: '내 사이트 설정 창에 입력한 Gemini API 키 앞뒤에 공백이 들어갔거나 키가 잘못 복사되었습니다.',
      manualSteps: [
        'Google AI Studio(aistudio.google.com/apikey)에서 키를 다시 복사하거나 새 키를 발급받습니다.',
        '내 아카이브 사이트의 [Gemini API 키 설정]에서 기존 키를 삭제하고 공백 없이 다시 저장합니다.',
      ],
      antigravityPrompt: `Gemini API 호출 시 400/401 오류가 나와. 사용 모델이 'gemini-3.5-flash-lite'로 고정되어 있는지, localStorage에서 키를 읽을 때 .trim()으로 공백을 제거하는지 확인하고 고쳐 줘.`,
    };
  }

  if (lower.includes('429') || lower.includes('quota') || lower.includes('resource_exhausted')) {
    return {
      title: '무료 사용량 한도(429) 일시 초과',
      plainCause: '짧은 시간에 요청을 많이 보내 Gemini 무료 등급의 분당 또는 일일 사용량에 잠시 도달했습니다.',
      manualSteps: [
        '1~2분 정도 기다렸다가 다시 시도해 보세요.',
        '여러 번 눌리지 않도록 버튼이 요청 중 비활성화되는지 확인합니다.',
      ],
      antigravityPrompt: `AI 생성 버튼을 누르면 429 사용량 초과 오류가 떠. 요청 중 버튼을 중복 클릭하지 못하게 막고, 429 오류일 때 "무료 사용량을 잠시 초과했습니다. 1분 뒤 다시 시도해 주세요."라고 쉬운 한국어로 안내해 줘.`,
    };
  }

  return {
    title: `${stage} 맞춤 오류 해결 문장`,
    plainCause: '붙여넣으신 오류를 Antigravity가 바로 이해하고 안전한 규칙(Vite+React JS, 무료 범위) 안에서 수정할 수 있도록 지시문을 정리했습니다.',
    manualSteps: [
      '아래 [해결 문장 복사] 버튼을 눌러 Antigravity 에이전트 채팅창에 그대로 붙여넣으세요.',
      '같은 오류가 세 번째 반복되면 "같은 방법을 반복하지 말고 원인 세 가지를 정리해 줘"라고 요청하세요.',
    ],
    antigravityPrompt: `[현재 단계: ${stage}] 작업 중 아래 오류가 발생했어. 이 오류가 무슨 뜻인지 코딩 입문자가 이해할 수 있게 쉬운 말로 설명하고, Vite+React(JavaScript)+Tailwind 규칙을 지키면서 고쳐 줘. 수정 후 npm run build로 오류 0건을 확인해 줘.\n\n[발생한 오류]\n${rawError.trim()}`,
  };
}

export function TroubleshootView({ designCard }: TroubleshootViewProps) {
  const [stage, setStage] = useState(STAGES[1]);
  const [errorInput, setErrorInput] = useState('');
  const [dictQuery, setDictQuery] = useState('');

  const [designTarget, setDesignTarget] = useState(DESIGN_TARGETS[0]);
  const [designChange, setDesignChange] = useState('');
  const [keepContrast, setKeepContrast] = useState(true);
  const [autoPush, setAutoPush] = useState(true);

  const diagnosis = useMemo(() => {
    if (!errorInput.trim()) return null;
    return diagnoseLocally(stage, errorInput, designCard.adminEmail);
  }, [stage, errorInput, designCard.adminEmail]);

  const builtDesignPrompt = useMemo(() => {
    const detail = designChange.trim() || '배경과 여백을 더 깔끔하게 정리하고 핵심 버튼만 강조해 줘';
    const extras: string[] = [];
    if (keepContrast) extras.push('글자 색 대비와 기존 기능은 깨지지 않게 유지해 줘.');
    if (autoPush) extras.push('수정 후 로컬에서 확인할 수 있게 보여 주고, 내가 확인하면 npm run build 후 GitHub에 올려 줘.');
    return `'${designCard.siteName || '내 아카이브'}'의 [${designTarget}] 부분을 고쳐 줘. 구체적으로는 ${detail}. ${extras.join(' ')}`;
  }, [designCard.siteName, designTarget, designChange, keepContrast, autoPush]);

  const filteredErrors = ERROR_DICTIONARY.filter((item) => {
    const q = dictQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.symptom.toLowerCase().includes(q) ||
      item.cause.toLowerCase().includes(q) ||
      item.stage.toLowerCase().includes(q) ||
      item.actionNote.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8">
      {/* Instant Error Analyzer & Rescue Prompt Builder */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
              <Stethoscope className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">즉시 진단 · 서버 비용 0원 오프라인 도우미</p>
              <h1 className="mt-0.5 text-xl font-bold text-slate-900">오류 진단 & Antigravity 해결 문장 생성기</h1>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                터미널이나 브라우저에 뜬 빨간 오류 문장을 붙여넣으면 원인을 바로 짚어 주고, Antigravity 채팅창에 복사해 넣을 해결 문장을 만들어 드립니다.
              </p>
            </div>
          </div>
          <a
            href="https://gemini.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700 whitespace-nowrap shrink-0"
          >
            <span>Gemini에 더 물어보기</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 sm:grid-cols-4">
            {STAGES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStage(s)}
                className={`rounded-md px-2.5 py-2 text-xs font-semibold transition-colors truncate cursor-pointer ${
                  stage === s ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-500 mr-1">자주 나는 오류 눌러보기:</span>
            {[
              { label: 'auth/unauthorized-domain', text: 'FirebaseError: Firebase: Error (auth/unauthorized-domain).' },
              { label: 'permission-denied', text: 'FirebaseError: Missing or insufficient permissions.' },
              { label: '새로고침 404', text: '404: NOT_FOUND Code: NOT_FOUND (새로고침 오류)' },
              { label: 'API 키 401', text: '401 API_KEY_INVALID 오류' },
              { label: '한도 초과 429', text: '429 RESOURCE_EXHAUSTED 오류' },
            ].map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => setErrorInput(sample.text)}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-blue-400 hover:text-blue-700 cursor-pointer"
              >
                {sample.label}
              </button>
            ))}
          </div>

          <textarea
            value={errorInput}
            onChange={(e) => setErrorInput(e.target.value)}
            rows={4}
            placeholder="화면에 뜬 빨간 오류 문장을 그대로 복사해 붙여넣으세요..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50/40 p-3.5 font-mono text-xs text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>

        {diagnosis && (
          <div className="mt-6 border-t border-slate-200 pt-6 space-y-4">
            <div>
              <div className="text-xs font-semibold text-blue-700">{diagnosis.title}</div>
              <p className="mt-1 text-sm leading-relaxed text-slate-800">{diagnosis.plainCause}</p>
            </div>

            <div>
              <div className="text-xs font-semibold text-slate-700">지금 바로 확인할 순서</div>
              <ol className="mt-1.5 list-decimal pl-4 space-y-1 text-xs leading-relaxed text-slate-700">
                {diagnosis.manualSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-900">Antigravity 채팅창에 복사해 붙여넣을 문장</span>
                <CopyButton text={diagnosis.antigravityPrompt} label="해결 문장 복사" variant="primary" />
              </div>
              <p className="mt-2 font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-wrap">
                {diagnosis.antigravityPrompt}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Appendix 6 Symptom Lookup Table (Slide 108) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">부록 6 · 아카이브 오류 해결 사전</p>
            <h2 className="mt-0.5 text-lg font-bold text-slate-900">증상으로 바로 찾아 해결하세요</h2>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="text"
              value={dictQuery}
              onChange={(e) => setDictQuery(e.target.value)}
              placeholder="증상 검색 (예: 404, 로그인, 429)"
              className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">교시 · 증상</th>
                <th className="px-4 py-3 font-semibold">흔한 원인</th>
                <th className="px-4 py-3 font-semibold">해결 방법</th>
                <th className="px-4 py-3 font-semibold text-right">복사</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredErrors.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                    일치하는 증상이 없습니다. 위 오류 진단기에 문장을 직접 붙여넣어 보세요.
                  </td>
                </tr>
              ) : (
                filteredErrors.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 align-top">
                      <div className="text-[11px] font-medium text-blue-700">{item.stage}</div>
                      <div className="mt-0.5 font-bold text-slate-900">{item.symptom}</div>
                    </td>
                    <td className="px-4 py-3 align-top text-slate-600">{item.cause}</td>
                    <td className="px-4 py-3 align-top text-slate-700 leading-relaxed">{item.actionNote}</td>
                    <td className="px-4 py-3 align-top text-right">
                      {item.fixPrompt ? (
                        <CopyButton text={item.fixPrompt} label="지시문 복사" />
                      ) : (
                        <span className="text-[11px] text-slate-400">콘솔에서 설정</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Speak Design Prompt Builder (Slide 71) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
            <Paintbrush className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">5교시 다듬기 · 말로 하는 디자인</p>
            <h2 className="mt-0.5 text-lg font-bold text-slate-900">느낌이 아니라 바꿀 곳을 구체적으로 말합니다</h2>
            <p className="mt-1 text-xs text-slate-600">
              바꿀 위치와 원하는 모습을 고르면 Antigravity가 정확히 이해하는 디자인 수정 문장을 즉시 조립해 드립니다.
            </p>
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-5">
          <div>
            <span className="block text-xs font-semibold text-slate-700">1. 바꿀 위치 고르기</span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {DESIGN_TARGETS.map((target) => (
                <button
                  key={target}
                  type="button"
                  onClick={() => setDesignTarget(target)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    designTarget === target
                      ? 'bg-blue-700 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {target}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="design-change-input" className="block text-xs font-semibold text-slate-700">
              2. 어떻게 바꾸고 싶은지 적기
            </label>
            <input
              id="design-change-input"
              type="text"
              value={designChange}
              onChange={(e) => setDesignChange(e.target.value)}
              placeholder="예: 남색 바탕에 흰 글씨로 바꾸고, 핵심 버튼만 노랑으로 강조해 줘"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={keepContrast}
                onChange={(e) => setKeepContrast(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-blue-700"
              />
              <span>글자 색 대비 · 기존 기능 유지 조건 포함</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={autoPush}
                onChange={(e) => setAutoPush(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-blue-700"
              />
              <span>확인 후 빌드·GitHub 푸시 안내 포함</span>
            </label>
          </div>

          <div className="rounded-lg border border-blue-200 bg-white p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-semibold leading-relaxed text-slate-900">“{builtDesignPrompt}”</p>
            <CopyButton text={builtDesignPrompt} label="디자인 문장 복사" variant="primary" />
          </div>
        </div>

        <div className="divide-y divide-slate-100 border-t border-slate-200">
          {DESIGN_EXAMPLES.map((ex) => (
            <div key={ex.weak} className="py-3.5 grid grid-cols-1 gap-2 md:grid-cols-12 md:items-center">
              <div className="md:col-span-3 text-xs text-slate-500">
                <span className="font-semibold text-red-600">아쉬운 요청:</span> “{ex.weak}”
              </div>
              <div className="md:col-span-7 text-xs font-medium text-slate-800">
                <span className="font-semibold text-emerald-700">좋은 요청:</span> “{ex.strong}”
              </div>
              <div className="md:col-span-2 md:text-right">
                <CopyButton text={ex.strong} label="복사" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
