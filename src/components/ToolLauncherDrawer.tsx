import { ExternalLink, Globe, ShieldAlert, X } from 'lucide-react';
import { EXTERNAL_TOOLS, cleanDomainFromUrl } from '../data/workshopData';
import type { ArchiveDesignCard } from '../types';

interface ToolLauncherDrawerProps {
  open: boolean;
  onClose: () => void;
  designCard: ArchiveDesignCard;
}

export function ToolLauncherDrawer({ open, onClose, designCard }: ToolLauncherDrawerProps) {
  if (!open) return null;

  const cleanVercel = cleanDomainFromUrl(designCard.vercelUrl);
  const liveSiteHref = cleanVercel ? `https://${cleanVercel}` : '';

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[1px]" role="dialog" aria-modal="true" aria-label="외부 도구 런처">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-xl border-l border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">외부 실습 도구 런처</h2>
            <p className="mt-0.5 text-xs text-slate-500">개인 구글 계정 하나로 각 도구를 새 탭에서 엽니다.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
            <div className="flex items-center gap-2 font-semibold text-amber-900">
              <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>개인 구글 계정 통일 · 브라우저 보안 안내</span>
            </div>
            <p className="mt-1.5 text-amber-900/90">
              학교 계정은 스킬과 Antigravity가 막힐 수 있습니다. 보안 정책상 외부 서비스 로그인과 클릭은 각 공식 창에서 직접 진행하며, 이 앱이 필요한 설정값과 프롬프트를 즉시 복사하도록 돕습니다.
            </p>
          </div>

          {liveSiteHref && (
            <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4">
              <div className="text-xs font-medium text-blue-700">내 배포된 아카이브</div>
              <div className="mt-1 flex items-center justify-between gap-3">
                <span className="truncate font-mono text-xs font-semibold text-slate-900">{cleanVercel}</span>
                <a
                  href={liveSiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>열기</span>
                </a>
              </div>
            </div>
          )}

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {EXTERNAL_TOOLS.map((tool) => (
              <div key={tool.id} className="py-4 first:pt-3 last:pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-blue-700">{tool.sessionLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tool.metaphor}</span>
                    </div>
                    <h3 className="mt-0.5 text-sm font-bold text-slate-900">{tool.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{tool.purpose}</p>
                    <p className="mt-1.5 text-[11px] text-slate-500">미리 확인: {tool.preCheck}</p>
                  </div>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>열기</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
