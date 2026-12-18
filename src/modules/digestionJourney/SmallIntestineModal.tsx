import React, { useState } from 'react';
import { Eye, EyeOff, HelpCircle, Ruler, X } from 'lucide-react';
import { useClassroom } from '../../context/ClassroomContext';

export const SmallIntestineModal: React.FC = () => {
  const {
    dataset,
    isLengthModalOpen,
    setLengthModalOpen,
    showAnswersAndTP,
  } = useClassroom();
  const [localReveal, setLocalReveal] = useState(false);

  const smallIntestine = dataset.organs.find(
    (o) => o.id === 'small_intestine'
  );
  const comp = smallIntestine?.lengthComparison;

  if (!isLengthModalOpen || !comp) return null;

  const isAnswerVisible = showAnswersAndTP || localReveal;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="length-modal-title"
    >
      <div className="bg-white w-full max-w-4xl rounded-3xl border-4 border-teal-500 shadow-2xl p-7 flex flex-col gap-5">
        {/* 头部 */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center shrink-0">
              <Ruler className="w-7 h-7" />
            </div>
            <div>
              <span className="text-sm font-extrabold text-teal-700 uppercase">
                课本第 44 页 · 活动本第 29 页
              </span>
              <h3
                id="length-modal-title"
                className="text-3xl font-black text-ink-900"
              >
                {comp.ropeTitle}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLengthModalOpen(false)}
            className="p-2.5 rounded-2xl bg-cream-100 hover:bg-cream-200 text-ink-900 transition-colors"
            aria-label="关闭弹窗"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <p className="text-xl text-ink-700 font-medium">
          {comp.ropeDescription}
        </p>

        {/* 6 米绳子动画标尺 */}
        <div className="bg-cream-50 rounded-2xl border-2 border-cream-200 p-5">
          <div className="flex items-center justify-between text-sm font-extrabold text-teal-800 mb-2">
            <span>0 米（起点）</span>
            <span className="text-lg text-teal-700">约 6 米长的小肠</span>
            <span>6 米（终点）</span>
          </div>
          <div className="h-7 w-full bg-cream-200 rounded-full overflow-hidden p-1">
            <div className="h-full w-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full animate-rope-expand" />
          </div>
          <div className="grid grid-cols-6 mt-2 text-center text-xs font-bold text-ink-500">
            <span>1 米</span>
            <span>2 米</span>
            <span>3 米</span>
            <span>4 米</span>
            <span>5 米</span>
            <span>6 米</span>
          </div>
        </div>

        {/* 教室与生活参照物对比 */}
        <div className="grid grid-cols-3 gap-4">
          {comp.comparisons.map((item) => (
            <div
              key={item.label}
              className="bg-teal-50 border-2 border-teal-200 rounded-2xl p-4 flex flex-col justify-between"
            >
              <div className="text-lg font-extrabold text-teal-900">
                {item.label}
              </div>
              <div className="text-sm text-teal-700 mt-1">{item.detail}</div>
              <div className="mt-3 text-xl font-black text-ink-900">
                {item.countLabel}
              </div>
            </div>
          ))}
        </div>

        {/* 动动脑袋瓜思考题 */}
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xl font-black text-amber-900">
              <HelpCircle className="w-6 h-6 text-amber-600 shrink-0" />
              <span>{comp.question}</span>
            </div>
            <button
              type="button"
              onClick={() => setLocalReveal((prev) => !prev)}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-ink-900 text-sm font-extrabold flex items-center gap-1.5 shrink-0 transition-colors"
            >
              {isAnswerVisible ? (
                <>
                  <EyeOff className="w-4 h-4" />
                  <span>隐藏参考答案</span>
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4" />
                  <span>揭晓参考答案</span>
                </>
              )}
            </button>
          </div>

          {isAnswerVisible && (
            <p className="mt-3 pt-3 border-t border-amber-200 text-xl font-bold text-ink-900 leading-relaxed">
              💡 {comp.answer}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
