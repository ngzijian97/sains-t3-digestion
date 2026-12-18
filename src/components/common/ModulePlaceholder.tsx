import React from 'react';
import { Sparkles } from 'lucide-react';
import { useClassroom } from '../../context/ClassroomContext';

interface ModulePlaceholderProps {
  title: string;
  subtitle: string;
  textbookPage: string;
  workbookPage: string;
  tpLevel: string;
  tpPrompt: string;
  children: React.ReactNode;
}

export const ModulePlaceholder: React.FC<ModulePlaceholderProps> = ({
  title,
  subtitle,
  textbookPage,
  workbookPage,
  tpLevel,
  tpPrompt,
  children,
}) => {
  const { showAnswersAndTP } = useClassroom();

  return (
    <div className="h-full w-full flex flex-col gap-4 p-6 pb-20 max-w-[1600px] mx-auto">
      <div className="bg-white rounded-3xl border-2 border-cream-300 px-6 py-4 flex items-center justify-between shadow-sm">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-sm font-extrabold">
              第二阶段扩展模块（骨架预览）
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-ink-700 text-sm font-bold">
              课本 {textbookPage} · 活动本 {workbookPage}
            </span>
            <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-sm font-bold">
              {tpLevel}
            </span>
          </div>
          <h2 className="text-3xl font-black text-ink-900 mt-2">{title}</h2>
          <p className="text-lg text-ink-500 mt-0.5">{subtitle}</p>
        </div>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-1 gap-4">{children}</div>

      {showAnswersAndTP && (
        <div className="bg-violet-50 border-2 border-violet-300 rounded-2xl px-5 py-3 flex items-start gap-3">
          <Sparkles className="w-6 h-6 text-violet-600 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-extrabold text-violet-900">
              教师教学与 {tpLevel} 提示
            </div>
            <div className="text-base text-violet-800 mt-0.5">{tpPrompt}</div>
          </div>
        </div>
      )}
    </div>
  );
};
