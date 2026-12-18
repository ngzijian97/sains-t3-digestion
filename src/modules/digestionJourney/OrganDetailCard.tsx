import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Ruler,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { useClassroom } from '../../context/ClassroomContext';
import {
  isSpeechSupported,
  speakChinese,
  stopSpeaking,
} from '../../utils/speech';

export const OrganDetailCard: React.FC = () => {
  const {
    dataset,
    selectedOrganIndex,
    selectOrgan,
    showAnswersAndTP,
    isInputLocked,
    setLengthModalOpen,
  } = useClassroom();

  const [isSpeaking, setIsSpeaking] = useState(false);

  const organs = dataset.organs;
  const activeOrgan =
    selectedOrganIndex !== null ? organs[selectedOrganIndex] : null;

  useEffect(() => {
    stopSpeaking();
    setIsSpeaking(false);
    return () => {
      stopSpeaking();
    };
  }, [selectedOrganIndex]);

  const handleToggleSpeak = () => {
    if (!activeOrgan) return;
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    speakChinese(
      `${activeOrgan.name}。${activeOrgan.description}`,
      () => setIsSpeaking(false),
      () => setIsSpeaking(false)
    );
  };

  return (
    <div className="h-full flex flex-col gap-4 min-h-0">
      {/* 顶部 6 大器官顺序快速切换条（适配 7:3 侧栏） */}
      <div className="bg-white rounded-2xl border-2 border-cream-300 p-2 grid grid-cols-3 gap-1.5 shadow-sm shrink-0">
        {organs.map((organ, idx) => {
          const active = selectedOrganIndex === idx;
          return (
            <button
              key={organ.id}
              type="button"
              disabled={isInputLocked}
              onClick={() => selectOrgan(idx)}
              style={{
                backgroundColor: active ? organ.color : undefined,
                borderColor: active ? organ.color : undefined,
              }}
              className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-xl border-2 transition-all ${
                active
                  ? 'text-white shadow-sm'
                  : 'bg-cream-50 text-ink-900 border-cream-200 hover:border-amber-400'
              } ${isInputLocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <span
                className={`text-xs font-black px-1.5 py-0.5 rounded-md ${
                  active ? 'bg-white/25 text-white' : 'bg-cream-200 text-ink-700'
                }`}
              >
                {organ.order}
              </span>
              <span className="text-base font-extrabold leading-none truncate">
                {organ.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* 主详情区 */}
      {!activeOrgan ? (
        <div className="flex-1 bg-white rounded-3xl border-2 border-cream-300 p-5 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-sm">
              <BookOpen className="w-4 h-4" />
              课本第 42–44 页 · 总览
            </div>
            <h2 className="text-2xl font-black text-ink-900 mt-3 leading-snug">
              食物进入口腔后，漫长的消化旅途就开始了！
            </h2>
            <p className="text-lg text-ink-700 mt-3 leading-relaxed bg-cream-50 border-2 border-cream-200 rounded-2xl p-4">
              {dataset.meta.summaryDefinition}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-sm font-bold text-ink-700">
              <span>顺序：</span>
              {organs.map((o, i) => (
                <React.Fragment key={o.id}>
                  <button
                    type="button"
                    disabled={isInputLocked}
                    onClick={() => selectOrgan(i)}
                    style={{ backgroundColor: o.lightBg, color: o.color }}
                    className="px-2.5 py-1 rounded-lg border border-current/20 hover:scale-105 transition-transform"
                  >
                    {o.order}.{o.name}
                  </button>
                  {i < organs.length - 1 && (
                    <span className="text-ink-500">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {showAnswersAndTP ? (
            <div className="bg-violet-50 border-2 border-violet-300 rounded-2xl p-4 flex items-start gap-3">
              <Sparkles className="w-6 h-6 text-violet-600 shrink-0 mt-0.5" />
              <div className="space-y-1 text-base text-violet-900">
                <div className="font-extrabold">TP 4 – TP 5 课堂概括提示：</div>
                <div>
                  • <strong>TP 4：</strong>
                  食物被消化后，小肠吸收营养素；大肠吸收水分，残渣形成粪便通过肛门排出。
                </div>
                <div>
                  • <strong>TP 5：</strong>
                  消化是将食物分解得更加小，然后再吸收其营养素。
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between pt-4 border-t border-cream-200">
              <span className="text-lg text-ink-500 font-medium">
                请点击左侧人体图上的任意器官，或使用右下角“单步播放”开始导览。
              </span>
              <button
                type="button"
                disabled={isInputLocked}
                onClick={() => selectOrgan(0)}
                className="px-6 py-3 rounded-2xl bg-ink-900 text-white text-lg font-extrabold hover:bg-slate-800 transition-colors flex items-center gap-2 shrink-0"
              >
                <span>从第 1 站开始</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div
          style={{ borderColor: activeOrgan.borderColor }}
          className="flex-1 bg-white rounded-3xl border-4 p-5 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden"
        >
          <div className="space-y-3">
            {/* 器官标题与页码对照 */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  style={{ backgroundColor: activeOrgan.color }}
                  className="w-12 h-12 rounded-2xl text-white flex items-center justify-center text-2xl font-black shadow-sm shrink-0"
                >
                  {activeOrgan.order}
                </div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-3xl font-black text-ink-900 truncate">
                      {activeOrgan.name}
                    </h2>
                    <span className="text-sm font-bold text-ink-500 truncate">
                      {activeOrgan.englishName}
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: activeOrgan.lightBg,
                      color: activeOrgan.color,
                    }}
                    className="inline-block mt-1 px-2.5 py-0.5 rounded-lg text-xs font-extrabold"
                  >
                    {activeOrgan.shortAction}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-lg bg-cream-100 border border-cream-300 text-xs font-extrabold text-ink-700">
                  课本 {activeOrgan.textbookPage}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-sky-50 border border-sky-200 text-xs font-extrabold text-sky-800">
                  活动本 {activeOrgan.workbookPage}
                </span>
              </div>
              {isSpeechSupported() && (
                <button
                  type="button"
                  onClick={handleToggleSpeak}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-sm transition-colors ${
                    isSpeaking
                      ? 'bg-rose-600 hover:bg-rose-500 text-white'
                      : 'bg-amber-500 hover:bg-amber-400 text-ink-900'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>停止朗读</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>读出器官用处</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* 核心功能大字说明 */}
            <p className="text-lg text-ink-900 font-semibold leading-relaxed bg-cream-50 rounded-2xl p-4 border border-cream-200">
              {activeOrgan.description}
            </p>

            {/* 关键词大字区 + 要求学生念出关键字 */}
            <div className="bg-amber-50/80 border-2 border-amber-200 rounded-2xl p-3 space-y-2">
              <div className="text-sm font-black text-amber-900">
                📢 全班一起大声念出关键字：
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {activeOrgan.keywords.map((kw) => (
                  <span
                    key={kw}
                    style={{
                      borderColor: activeOrgan.borderColor,
                      backgroundColor: activeOrgan.lightBg,
                    }}
                    className="px-4 py-1.5 rounded-2xl border-2 text-xl font-black text-ink-900 shadow-sm"
                  >
                    ✓ {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* 小肠专属：6 米长度对比弹窗触发按钮 */}
            {activeOrgan.lengthComparison && (
              <button
                type="button"
                disabled={isInputLocked}
                onClick={() => setLengthModalOpen(true)}
                className="w-full py-2.5 px-4 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white text-base font-black flex items-center justify-center gap-2 shadow-md transition-colors disabled:opacity-60"
              >
                <Ruler className="w-5 h-5" />
                <span>查看小肠“6 米长度”对比</span>
              </button>
            )}
          </div>

          <div className="space-y-3 pt-3">
            {showAnswersAndTP && (
              <div className="bg-violet-50 border-2 border-violet-300 rounded-2xl px-4 py-3 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-violet-600 shrink-0 mt-1" />
                <div className="text-base text-violet-900 font-medium">
                  <strong className="font-extrabold">
                    {activeOrgan.tpLevel} 提示：
                  </strong>
                  {activeOrgan.tpHint}
                </div>
              </div>
            )}

            {/* 上一站 / 下一站 */}
            <div className="flex items-center justify-between pt-3 border-t border-cream-200">
              <button
                type="button"
                disabled={isInputLocked || selectedOrganIndex === 0}
                onClick={() =>
                  selectOrgan(
                    selectedOrganIndex !== null ? selectedOrganIndex - 1 : 0
                  )
                }
                className="px-5 py-2.5 rounded-2xl bg-cream-100 hover:bg-cream-200 text-ink-900 text-lg font-extrabold flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>上一站</span>
              </button>

              <span className="text-base font-bold text-ink-500">
                第 {activeOrgan.order} / {organs.length} 站
              </span>

              <button
                type="button"
                disabled={
                  isInputLocked || selectedOrganIndex === organs.length - 1
                }
                onClick={() =>
                  selectOrgan(
                    selectedOrganIndex !== null ? selectedOrganIndex + 1 : 0
                  )
                }
                className="px-5 py-2.5 rounded-2xl bg-ink-900 hover:bg-slate-800 text-white text-lg font-extrabold flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <span>下一站</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
