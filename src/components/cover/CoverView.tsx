import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useClassroom } from '../../context/ClassroomContext';

export const CoverView: React.FC = () => {
  const { dataset, enterClassroom, isMuted, toggleMute } = useClassroom();

  return (
    <div className="h-screen w-screen overflow-hidden bg-cream-100 text-ink-900 flex flex-col justify-between p-8">
      <div className="max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-between min-h-0">
        {/* 顶栏：年级课标与音效快捷开关 */}
        <div className="flex items-center justify-between shrink-0">
          <div className="inline-flex items-center gap-3 bg-white border-2 border-cream-300 rounded-2xl px-4 py-2 shadow-sm">
            <span className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </span>
            <span className="text-lg font-black text-ink-900">
              {dataset.meta.grade} · {dataset.meta.subject}（{dataset.meta.theme}）
            </span>
            <span className="px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-sm font-extrabold">
              课本 {dataset.meta.textbookPages}
            </span>
            <span className="px-3 py-0.5 rounded-full bg-sky-100 text-sky-900 text-sm font-extrabold">
              活动本 {dataset.meta.workbookPages}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 text-base font-extrabold shadow-sm transition-colors ${
              isMuted
                ? 'bg-white border-cream-300 text-ink-700 hover:border-amber-400'
                : 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-500'
            }`}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-5 h-5" />
                <span>课堂音效：已静音（点击开启）</span>
              </>
            ) : (
              <>
                <Volume2 className="w-5 h-5" />
                <span>课堂音效：已开启</span>
              </>
            )}
          </button>
        </div>

        {/* 中央主视觉标题区 */}
        <div className="my-auto py-4 flex flex-col items-center text-center gap-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-base font-extrabold">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>课标 {dataset.meta.curriculumStandards.join(' · ')}</span>
          </div>

          <h1 className="text-6xl font-black text-ink-900 tracking-tight leading-tight">
            {dataset.meta.unit}：食物怎样被消化？
          </h1>

          <p className="max-w-3xl text-xl text-ink-700 font-semibold leading-relaxed bg-white/85 border-2 border-cream-300 rounded-2xl px-6 py-3.5 shadow-sm">
            {dataset.meta.summaryDefinition}
          </p>

          {/* 4 个课堂环节直达卡片 */}
          <div className="w-full grid grid-cols-4 gap-4 mt-2">
            {dataset.navigation.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => enterClassroom(item.id)}
                className="group bg-white hover:bg-amber-50/80 border-2 border-cream-300 hover:border-amber-500 rounded-3xl p-5 text-left shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-2xl bg-ink-900 group-hover:bg-amber-500 group-hover:text-ink-900 text-white text-xl font-black flex items-center justify-center transition-colors">
                    {item.stepNumber}
                  </span>
                  <span className="text-xs font-extrabold text-ink-500 bg-cream-100 px-2.5 py-1 rounded-full">
                    {item.textbookPage}
                  </span>
                </div>
                <div>
                  <div className="text-2xl font-black text-ink-900">
                    {item.label}
                  </div>
                  <div className="text-sm font-bold text-ink-500 mt-1">
                    {item.subtitle}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* 主进入按钮 */}
          <button
            type="button"
            onClick={() => enterClassroom('pre-test')}
            className="mt-2 px-10 py-4 rounded-3xl bg-ink-900 hover:bg-slate-800 text-white text-2xl font-black flex items-center gap-3 shadow-xl hover:scale-[1.02] transition-all"
          >
            <span>开始全班共学</span>
            <ArrowRight className="w-7 h-7" />
          </button>
        </div>

        {/* 底部页脚 */}
        <div className="text-center text-sm font-bold text-ink-500 shrink-0">
          提示：点击任意卡片可直接进入对应环节；进入后可随时点击左上角单元标题返回封面。
        </div>
      </div>
    </div>
  );
};
