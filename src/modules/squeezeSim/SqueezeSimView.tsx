import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Hand,
  MoveDown,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useClassroom } from '../../context/ClassroomContext';
import { soundEngine } from '../../utils/sound';

interface FoodParticle {
  id: string;
  type: 'bread' | 'rice' | 'veg';
  baseX: number;
  baseY: number;
  size: number;
  color: string;
}

const INITIAL_PARTICLES: FoodParticle[] = [
  { id: 'b1', type: 'bread', baseX: 28, baseY: 36, size: 22, color: '#D97706' },
  { id: 'b2', type: 'bread', baseX: 56, baseY: 42, size: 20, color: '#B45309' },
  { id: 'b3', type: 'bread', baseX: 42, baseY: 62, size: 24, color: '#F59E0B' },
  { id: 'v1', type: 'veg', baseX: 35, baseY: 50, size: 18, color: '#16A34A' },
  { id: 'v2', type: 'veg', baseX: 64, baseY: 54, size: 20, color: '#15803D' },
  { id: 'v3', type: 'veg', baseX: 50, baseY: 34, size: 16, color: '#22C55E' },
  { id: 'r1', type: 'rice', baseX: 32, baseY: 68, size: 11, color: '#FEFCE8' },
  { id: 'r2', type: 'rice', baseX: 48, baseY: 48, size: 11, color: '#FEFCE8' },
  { id: 'r3', type: 'rice', baseX: 60, baseY: 68, size: 11, color: '#FEFCE8' },
  { id: 'r4', type: 'rice', baseX: 70, baseY: 40, size: 11, color: '#FEFCE8' },
];

const MAX_SQUEEZE = 10;

export const SqueezeSimView: React.FC = () => {
  const {
    dataset,
    showAnswersAndTP,
    isInputLocked,
    lockInputFor,
    resetVersion,
  } = useClassroom();

  const act = dataset.activities.activity10;

  const [pushStep, setPushStep] = useState(0); // 0 -> 3 (100% pushed)
  const [squeezeCount, setSqueezeCount] = useState(0);
  const [isSquishing, setIsSquishing] = useState(false);
  const [localReveal, setLocalReveal] = useState(false);
  const [expandedStationId, setExpandedStationId] = useState<string | null>(
    act.stations[0]?.id ?? null
  );

  const holdTimerRef = useRef<number | null>(null);
  const squishTimerRef = useRef<number | null>(null);

  const stopHold = () => {
    if (holdTimerRef.current !== null) {
      window.clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  useEffect(() => {
    setPushStep(0);
    setSqueezeCount(0);
    setIsSquishing(false);
    setLocalReveal(false);
    stopHold();
  }, [resetVersion]);

  useEffect(() => {
    return () => {
      stopHold();
      if (squishTimerRef.current !== null) {
        window.clearTimeout(squishTimerRef.current);
      }
    };
  }, []);

  const handlePushFood = () => {
    if (isInputLocked || pushStep >= 3) return;
    const next = pushStep + 1;
    setPushStep(next);
    soundEngine.playOrganSelect(next + 1);
    lockInputFor(350);
  };

  const triggerOneSqueeze = () => {
    setIsSquishing(true);
    if (squishTimerRef.current !== null) {
      window.clearTimeout(squishTimerRef.current);
    }
    squishTimerRef.current = window.setTimeout(() => {
      setIsSquishing(false);
    }, 280);

    setSqueezeCount((prev) => {
      const next = Math.min(MAX_SQUEEZE, prev + 1);
      soundEngine.playSqueeze(next / MAX_SQUEEZE);
      if (next === MAX_SQUEEZE && prev < MAX_SQUEEZE) {
        soundEngine.playSuccess();
      }
      return next;
    });
  };

  const handleSqueezePointerDown = () => {
    if (isInputLocked || squeezeCount >= MAX_SQUEEZE) return;
    triggerOneSqueeze();
    stopHold();
    holdTimerRef.current = window.setInterval(() => {
      setSqueezeCount((prev) => {
        if (prev >= MAX_SQUEEZE) {
          stopHold();
          return prev;
        }
        const next = prev + 1;
        soundEngine.playSqueeze(next / MAX_SQUEEZE);
        if (next === MAX_SQUEEZE) {
          soundEngine.playSuccess();
          stopHold();
        }
        setIsSquishing(true);
        if (squishTimerRef.current !== null) {
          window.clearTimeout(squishTimerRef.current);
        }
        squishTimerRef.current = window.setTimeout(() => {
          setIsSquishing(false);
        }, 220);
        return next;
      });
    }, 240);
  };

  const handleResetLocal = () => {
    stopHold();
    setPushStep(0);
    setSqueezeCount(0);
    setIsSquishing(false);
    soundEngine.playReset();
  };

  const pasteRatio = squeezeCount / MAX_SQUEEZE;
  const isAnswerShown = showAnswersAndTP || localReveal;

  const getStatusLabel = () => {
    if (squeezeCount === 0) return '块状食物 + 清水（尚未揉挤）';
    if (squeezeCount < 4) return '食物开始碎裂，与水初步混合';
    if (squeezeCount < 8) return '碎块越来越小，逐渐变成浓稠糊状';
    return '已变成均匀黏稠的糊状！';
  };

  // Liquid color shifts from clear sky-blue water to warm creamy paste
  const liquidR = Math.round(219 + (234 - 219) * pasteRatio);
  const liquidG = Math.round(234 + (198 - 234) * pasteRatio);
  const liquidB = Math.round(254 + (120 - 254) * pasteRatio);
  const liquidColor = `rgba(${liquidR}, ${liquidG}, ${liquidB}, ${0.55 + pasteRatio * 0.4})`;

  return (
    <div className="h-full w-full max-w-[1600px] mx-auto px-6 py-4 pb-20 grid grid-cols-10 gap-5 min-h-0">
      {/* 左侧：放大实验装置 (70%) */}
      <div className="col-span-7 h-full bg-white rounded-3xl border-2 border-cream-300 p-5 flex flex-col justify-between shadow-sm min-h-0">
        <div className="flex items-center justify-between gap-3 shrink-0">
          <div>
            <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-sm font-extrabold">
              课本 {act.textbookPage} · 活动本 {act.workbookPage}
            </span>
            <h2 className="text-2xl font-black text-ink-900 mt-1.5">
              {act.title}
            </h2>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold text-ink-500">当前食物状态</div>
            <div className="text-base font-extrabold text-amber-700">
              {getStatusLabel()}
            </div>
          </div>
        </div>

        {/* 实验装置 SVG / 交互画布 */}
        <div className="flex-1 min-h-0 my-3 bg-cream-50 rounded-2xl border-2 border-cream-200 p-4 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="w-full max-w-xl flex flex-col items-center gap-2">
            {/* 1. 长条形袋子（食道推进通道） */}
            <div className="w-full flex items-center justify-center gap-4">
              <div className="text-right w-36 shrink-0">
                <div className="text-sm font-extrabold text-orange-700">
                  长条形袋子
                </div>
                <div className="text-xs text-ink-500">
                  推进进度：{Math.round((pushStep / 3) * 100)}%
                </div>
              </div>

              <div className="relative w-72 h-14 bg-sky-50/90 border-2 border-sky-300 rounded-full flex items-center px-3 overflow-hidden shadow-inner">
                {/* 通道刻度 */}
                <div className="absolute inset-x-4 h-0.5 bg-sky-200/80" />
                {/* 移动的米饭团 */}
                <div
                  style={{
                    transform: `translateX(${pushStep * 68}px)`,
                    opacity: pushStep >= 3 ? 0.35 : 1,
                  }}
                  className="relative z-10 flex items-center gap-1 bg-amber-100 border-2 border-amber-400 px-3 py-1 rounded-full transition-transform duration-300 shadow-sm"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-white border border-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white border border-amber-400" />
                  <span className="text-xs font-extrabold text-amber-900">
                    米饭
                  </span>
                </div>
              </div>

              <div className="w-36 shrink-0 text-xs font-bold text-ink-500">
                {pushStep >= 3 ? '✓ 已推入下方袋子' : '点击“推进食物”'}
              </div>
            </div>

            {/* 连接箭头 */}
            <MoveDown
              className={`w-6 h-6 transition-colors ${
                pushStep >= 3 ? 'text-emerald-600' : 'text-slate-300'
              }`}
            />

            {/* 2. 透明揉挤袋子（面包、米饭、蔬菜、水） */}
            <div className="relative flex items-center justify-center gap-4">
              {/* 左侧手掌揉挤示意（放大） */}
              <div
                className={`text-6xl select-none transition-transform duration-200 ${
                  isSquishing
                    ? 'translate-x-7 scale-125'
                    : 'translate-x-0 opacity-85'
                }`}
                aria-hidden="true"
              >
                🤜
              </div>

              <div
                className={`relative w-[27rem] h-64 rounded-[2.4rem] border-4 border-sky-400/90 bg-white/85 shadow-lg flex flex-col justify-end overflow-hidden transition-transform ${
                  isSquishing ? 'animate-bag-squish' : ''
                }`}
              >
                {/* 袋口扎紧示意（字体放大） */}
                <div className="absolute top-0 inset-x-0 h-10 bg-sky-100/95 border-b-2 border-sky-300 flex items-center justify-center px-3">
                  <span className="text-base font-black text-sky-900 tracking-wide">
                    袋内材料：面包 · 米饭 · 煮熟的蔬菜 · 水
                  </span>
                </div>

                {/* 液体/糊状底色层 */}
                <div
                  style={{ backgroundColor: liquidColor }}
                  className="w-full h-48 transition-colors duration-300 relative"
                >
                  {/* 水泡点缀 */}
                  <span className="absolute left-8 top-5 w-4 h-4 rounded-full bg-white/65" />
                  <span className="absolute right-10 top-8 w-3 h-3 rounded-full bg-white/65" />
                  <span className="absolute left-1/2 bottom-5 w-3.5 h-3.5 rounded-full bg-white/55" />

                  {/* 食物颗粒：随揉挤次数变小并聚散 */}
                  {INITIAL_PARTICLES.map((p, idx) => {
                    const shrink = Math.max(0.32, 1 - pasteRatio * 0.68);
                    const jitterX =
                      squeezeCount === 0
                        ? 0
                        : Math.sin(squeezeCount * 1.7 + idx) * 18;
                    const jitterY =
                      squeezeCount === 0
                        ? 0
                        : Math.cos(squeezeCount * 1.3 + idx) * 14;

                    const shapeClass =
                      p.type === 'bread'
                        ? 'rounded-md border-2 border-amber-800/40'
                        : p.type === 'veg'
                          ? 'rounded-tl-xl rounded-br-xl border border-green-900/30'
                          : 'rounded-full border border-amber-300/60';

                    const basePx = p.size * 1.4;

                    return (
                      <div
                        key={p.id}
                        style={{
                          left: `calc(${p.baseX}% + ${jitterX}px)`,
                          top: `calc(${p.baseY}% + ${jitterY}px)`,
                          width: `${basePx * shrink}px`,
                          height: `${
                            (p.type === 'rice' ? basePx * 0.65 : basePx) * shrink
                          }px`,
                          backgroundColor: p.color,
                          opacity: Math.max(0.35, 1 - pasteRatio * 0.55),
                          transform: `translate(-50%, -50%) rotate(${
                            squeezeCount * 24 + idx * 35
                          }deg)`,
                        }}
                        className={`absolute shadow-sm transition-all duration-300 ${shapeClass}`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* 右侧手掌揉挤示意（放大） */}
              <div
                className={`text-6xl select-none transition-transform duration-200 ${
                  isSquishing
                    ? '-translate-x-7 scale-125'
                    : 'translate-x-0 opacity-85'
                }`}
                aria-hidden="true"
              >
                🤛
              </div>
            </div>

            {/* 揉挤进度条 */}
            <div className="w-80 flex items-center gap-3 mt-1">
              <span className="text-xs font-extrabold text-ink-700 shrink-0">
                揉挤次数：{squeezeCount} / {MAX_SQUEEZE}
              </span>
              <div className="flex-1 h-3 bg-cream-200 rounded-full overflow-hidden">
                <div
                  style={{ width: `${pasteRatio * 100}%` }}
                  className="h-full bg-amber-500 transition-all duration-200 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 底部三大操作按钮 */}
        <div className="grid grid-cols-3 gap-3 shrink-0">
          <button
            type="button"
            disabled={isInputLocked || pushStep >= 3}
            onClick={handlePushFood}
            className="py-3.5 px-4 rounded-2xl bg-orange-500 hover:bg-orange-400 text-white text-lg font-black flex items-center justify-center gap-2 shadow-sm disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
          >
            <MoveDown className="w-5 h-5" />
            <span>{pushStep >= 3 ? '已推进完成' : '推进食物'}</span>
          </button>

          <button
            type="button"
            disabled={isInputLocked || squeezeCount >= MAX_SQUEEZE}
            onPointerDown={handleSqueezePointerDown}
            onPointerUp={stopHold}
            onPointerLeave={stopHold}
            onPointerCancel={stopHold}
            className="py-3.5 px-4 rounded-2xl bg-rose-600 hover:bg-rose-500 active:scale-95 text-white text-lg font-black flex items-center justify-center gap-2 shadow-sm disabled:opacity-45 disabled:cursor-not-allowed transition-all select-none"
          >
            <Hand className="w-5 h-5" />
            <span>
              {squeezeCount >= MAX_SQUEEZE
                ? '已变黏稠糊状'
                : '揉挤一次（可连点/按住）'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleResetLocal}
            className="py-3.5 px-4 rounded-2xl bg-slate-700 hover:bg-slate-600 text-white text-lg font-black flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            <span>重置实验</span>
          </button>
        </div>
      </div>

      {/* 右侧：课堂提问卡与可折叠教师参考答案 (30%) */}
      <div className="col-span-3 h-full flex flex-col gap-3 min-h-0">
        <div className="bg-white rounded-3xl border-2 border-cream-300 p-5 flex-1 flex flex-col justify-between shadow-sm min-h-0">
          <div className="space-y-3 min-h-0 overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-sm font-extrabold">
                课堂提问卡 · {act.tpLevel}
              </span>
              <button
                type="button"
                onClick={() => setLocalReveal((v) => !v)}
                className="px-3.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-sm font-extrabold flex items-center gap-1.5 transition-colors"
              >
                {isAnswerShown ? (
                  <>
                    <EyeOff className="w-4 h-4" />
                    <span>收起参考答案</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" />
                    <span>展开教师参考答案</span>
                  </>
                )}
              </button>
            </div>

            {/* 两个实验提问手风琴 */}
            <div className="space-y-3">
              {act.stations.map((st, idx) => {
                const isOpen = expandedStationId === st.id;
                return (
                  <div
                    key={st.id}
                    className="rounded-2xl border-2 border-cream-200 bg-cream-50 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedStationId(isOpen ? null : st.id)
                      }
                      className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-cream-100 transition-colors"
                    >
                      <span className="text-lg font-extrabold text-ink-900">
                        {idx === 0
                          ? '❓ 问题 1：长条形袋子像哪个器官？'
                          : '❓ 问题 2：揉挤后变成什么样？像哪个器官？'}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-ink-500 shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-ink-500 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-3.5 pt-1 space-y-2 border-t border-cream-200">
                        <p className="text-base text-ink-700 font-medium">
                          <strong>观察操作：</strong>
                          {st.action}
                        </p>
                        <p className="text-base text-ink-700 font-medium">
                          <strong>实验现象：</strong>
                          {st.result}
                        </p>

                        {isAnswerShown && (
                          <div className="p-3 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-950 text-base font-extrabold">
                            💡 教师参考答案：对应【{st.analogOrgan}】——{' '}
                            {st.analogReason}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 底部 TP 提示 */}
          {isAnswerShown ? (
            <div className="mt-3 bg-violet-50 border-2 border-violet-300 rounded-2xl p-3.5 flex items-start gap-2.5 shrink-0">
              <Sparkles className="w-5 h-5 text-violet-600 shrink-0 mt-0.5" />
              <div className="text-sm text-violet-900 font-medium">
                <strong>{act.tpLevel} 评估提示：</strong>
                {act.tpPrompt}
              </div>
            </div>
          ) : (
            <div className="mt-3 pt-3 border-t border-cream-200 text-sm font-bold text-ink-500 shrink-0">
              提示：先让学生猜测并口头回答，再点击上方“展开教师参考答案”。
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
