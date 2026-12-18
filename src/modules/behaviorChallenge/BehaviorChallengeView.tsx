import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Dices,
  Eye,
  EyeOff,
  Link2,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Timer,
} from 'lucide-react';
import { useClassroom } from '../../context/ClassroomContext';
import { soundEngine } from '../../utils/sound';
import {
  BehaviorIllustration,
  ConsequenceIllustration,
} from './BehaviorIllustration';

// 右侧后果卡打乱展示顺序，避免与左侧一对一齐平
const CONSEQUENCE_ORDER = ['呕吐', '哽着', '噎着', '肚子痛'];
const ROLEPLAY_SECONDS = 30;

export const BehaviorChallengeView: React.FC = () => {
  const {
    dataset,
    showAnswersAndTP,
    isInputLocked,
    lockInputFor,
    resetVersion,
  } = useClassroom();

  const act = dataset.activities.activity11;
  const pairs = act.pairs;

  const [selectedBehaviorId, setSelectedBehaviorId] = useState<string | null>(
    null
  );
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [justMatchedId, setJustMatchedId] = useState<string | null>(null);
  const [wrongConsequence, setWrongConsequence] = useState<string | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState<{
    type: 'correct' | 'wrong';
    text: string;
  } | null>(null);
  const [spotlightId, setSpotlightId] = useState<string | null>(null);
  const [localReveal, setLocalReveal] = useState(false);

  // 全班演一演计时器
  const [secondsLeft, setSecondsLeft] = useState(ROLEPLAY_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerRef = useRef<number | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setSelectedBehaviorId(null);
    setMatchedIds([]);
    setJustMatchedId(null);
    setWrongConsequence(null);
    setFeedbackBanner(null);
    setSpotlightId(null);
    setLocalReveal(false);
    setSecondsLeft(ROLEPLAY_SECONDS);
    setTimerRunning(false);
  }, [resetVersion]);

  useEffect(() => {
    if (!timerRunning) {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          soundEngine.playTimerEnd();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [timerRunning]);

  const isRevealed = showAnswersAndTP || localReveal;

  const handleSelectBehavior = (id: string) => {
    if (isInputLocked || isRevealed || matchedIds.includes(id)) return;
    setFeedbackBanner(null);
    setWrongConsequence(null);
    setSelectedBehaviorId((prev) => (prev === id ? null : id));
    soundEngine.playClick();
  };

  const handleSelectConsequence = (consequence: string) => {
    if (isInputLocked || isRevealed || !selectedBehaviorId) return;
    const targetPair = pairs.find((p) => p.id === selectedBehaviorId);
    if (!targetPair) return;

    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }

    if (targetPair.consequence === consequence) {
      const nextMatched = [...matchedIds, targetPair.id];
      setMatchedIds(nextMatched);
      setSelectedBehaviorId(null);
      setWrongConsequence(null);
      setJustMatchedId(targetPair.id);
      setFeedbackBanner({
        type: 'correct',
        text: `答对了！【${targetPair.behavior}】会导致【${targetPair.consequence}】！（${targetPair.explanation}）`,
      });
      soundEngine.playCorrect();
      lockInputFor(350);
      feedbackTimerRef.current = window.setTimeout(() => {
        setJustMatchedId(null);
      }, 900);
    } else {
      setWrongConsequence(consequence);
      setFeedbackBanner({
        type: 'wrong',
        text: `再想一想！“${targetPair.behavior}”通常不会直接导致“${consequence}”哦！`,
      });
      soundEngine.playWrong();
      lockInputFor(350);
      feedbackTimerRef.current = window.setTimeout(() => {
        setWrongConsequence(null);
      }, 600);
    }
  };

  const handleRandomDraw = () => {
    if (isInputLocked) return;
    const pool = pairs.filter((p) => !matchedIds.includes(p.id));
    const candidates = pool.length > 0 ? pool : pairs;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    setSpotlightId(pick.id);
    if (!matchedIds.includes(pick.id)) {
      setSelectedBehaviorId(pick.id);
    }
    setFeedbackBanner(null);
    setWrongConsequence(null);
    soundEngine.playOrganSelect(Math.floor(Math.random() * 6) + 1);
    lockInputFor(250);
  };

  const handleToggleReveal = () => {
    if (isInputLocked) return;
    setLocalReveal((v) => !v);
    setFeedbackBanner(null);
    setWrongConsequence(null);
    soundEngine.playModalOpen();
  };

  const handleToggleTimer = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(ROLEPLAY_SECONDS);
      setTimerRunning(true);
      soundEngine.playClick();
      return;
    }
    setTimerRunning((r) => !r);
    soundEngine.playClick();
  };

  const handleResetTimer = () => {
    setTimerRunning(false);
    setSecondsLeft(ROLEPLAY_SECONDS);
    soundEngine.playReset();
  };

  const spotlightPair = pairs.find((p) => p.id === spotlightId) ?? null;

  return (
    <div className="h-full w-full max-w-[1600px] mx-auto px-6 py-4 pb-20 flex flex-col gap-3.5 min-h-0">
      {/* 顶部控制栏：抽题、揭晓、演一演计时器 */}
      <div className="bg-white rounded-3xl border-2 border-cream-300 px-5 py-3 flex items-center justify-between gap-4 shadow-sm shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 rounded-full bg-rose-100 text-rose-800 text-xs font-extrabold">
              课本 {act.textbookPage} · 活动本 {act.workbookPage} · {act.tpLevel}
            </span>
            <span className="text-sm font-bold text-ink-500">
              已配对 {isRevealed ? pairs.length : matchedIds.length} /{' '}
              {pairs.length}
            </span>
          </div>
          <h2 className="text-2xl font-black text-ink-900 mt-0.5">
            {act.title}
          </h2>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {/* 随机抽题 */}
          <button
            type="button"
            disabled={isInputLocked}
            onClick={handleRandomDraw}
            className="px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-ink-900 text-base font-black flex items-center gap-2 shadow-sm transition-colors disabled:opacity-50"
          >
            <Dices className="w-5 h-5" />
            <span>随机抽题</span>
          </button>

          {/* 揭晓连线与原因 */}
          <button
            type="button"
            disabled={isInputLocked}
            onClick={handleToggleReveal}
            className={`px-4 py-2.5 rounded-2xl text-base font-black flex items-center gap-2 shadow-sm transition-colors ${
              isRevealed
                ? 'bg-violet-600 text-white hover:bg-violet-500'
                : 'bg-ink-900 text-white hover:bg-slate-800'
            }`}
          >
            {isRevealed ? (
              <>
                <EyeOff className="w-5 h-5" />
                <span>隐藏连线与原因</span>
              </>
            ) : (
              <>
                <Eye className="w-5 h-5" />
                <span>揭晓连线与原因</span>
              </>
            )}
          </button>

          {/* 全班演一演计时器 */}
          <div className="flex items-center gap-2 bg-cream-100 border-2 border-cream-300 rounded-2xl px-3 py-1.5">
            <Timer
              className={`w-5 h-5 ${
                secondsLeft === 0
                  ? 'text-rose-600 animate-bounce'
                  : timerRunning
                    ? 'text-emerald-600'
                    : 'text-ink-700'
              }`}
            />
            <span className="text-lg font-black tabular-nums text-ink-900 min-w-[3.2rem] text-center">
              {secondsLeft}s
            </span>
            <button
              type="button"
              onClick={handleToggleTimer}
              className="px-2.5 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-extrabold flex items-center gap-1"
            >
              {timerRunning ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>暂停</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>{secondsLeft === 0 ? '再来' : '演一演'}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleResetTimer}
              className="p-1.5 rounded-xl bg-cream-200 hover:bg-cream-300 text-ink-700"
              title="重置计时器"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 状态提示条（答对/答错明显反馈 / 随机抽题） */}
      {(spotlightPair || feedbackBanner) && (
        <div
          className={`rounded-2xl px-5 py-2.5 flex items-center justify-between border-2 shrink-0 transition-all ${
            feedbackBanner?.type === 'wrong'
              ? 'bg-rose-100 border-rose-500 text-rose-950 animate-wrong-shake'
              : feedbackBanner?.type === 'correct'
                ? 'bg-emerald-100 border-emerald-500 text-emerald-950 animate-correct-pop'
                : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <span className="text-lg font-black">
            {feedbackBanner?.type === 'wrong'
              ? `❌ ${feedbackBanner.text}`
              : feedbackBanner?.type === 'correct'
                ? `✅ ${feedbackBanner.text}`
                : `🎯 抽中题目：请表演或说出【${spotlightPair?.behavior}】会造成什么后果？`}
          </span>
          {spotlightPair && !feedbackBanner && (
            <span className="text-sm font-bold text-amber-700 shrink-0">
              点击右侧对应后果卡完成配对
            </span>
          )}
        </div>
      )}

      {/* 主体：左行为卡 vs 右后果卡 */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-5">
        {/* 左侧行为卡 */}
        <div className="col-span-6 bg-white rounded-3xl border-2 border-cream-300 p-4 flex flex-col gap-3 shadow-sm min-h-0">
          <div className="text-lg font-black text-sky-900 px-2 flex items-center justify-between shrink-0">
            <span>干扰食物消化的行为</span>
            <span className="text-xs font-bold text-ink-500">
              第 1 步：点击左侧行为
            </span>
          </div>

          <div className="flex-1 grid grid-rows-4 gap-2.5 min-h-0">
            {pairs.map((pair, idx) => {
              const isMatched = isRevealed || matchedIds.includes(pair.id);
              const isJustMatched = justMatchedId === pair.id;
              const isSelected = selectedBehaviorId === pair.id;
              const isSpot = spotlightId === pair.id;

              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isInputLocked || isMatched}
                  onClick={() => handleSelectBehavior(pair.id)}
                  className={`px-3.5 py-1.5 rounded-2xl border-2 flex items-center justify-between text-left transition-all ${
                    isMatched
                      ? `bg-emerald-50 border-emerald-500 text-emerald-950 ${
                          isJustMatched
                            ? 'ring-4 ring-emerald-300 animate-correct-pop'
                            : ''
                        }`
                      : isSelected
                        ? 'bg-sky-600 border-sky-700 text-white shadow-md scale-[1.01]'
                        : isSpot
                          ? 'bg-amber-50 border-amber-400 text-ink-900'
                          : 'bg-cream-50 border-cream-200 text-ink-900 hover:border-sky-400'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-base shrink-0 ${
                        isMatched
                          ? 'bg-emerald-600 text-white'
                          : isSelected
                            ? 'bg-white text-sky-700'
                            : 'bg-sky-100 text-sky-900'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <BehaviorIllustration iconKey={pair.iconKey} />
                    <div className="min-w-0">
                      <div className="text-xl font-black leading-tight">
                        {pair.behavior}
                      </div>
                      {isMatched && (
                        <div className="text-xs font-bold text-emerald-800 mt-0.5 line-clamp-2">
                          {pair.explanation}
                        </div>
                      )}
                    </div>
                  </div>

                  {isMatched && (
                    <span className="px-3 py-1 rounded-xl bg-emerald-600 text-white text-sm font-black flex items-center gap-1 shrink-0">
                      <Link2 className="w-4 h-4" />
                      {pair.consequence}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 右侧后果卡 */}
        <div className="col-span-6 bg-white rounded-3xl border-2 border-cream-300 p-4 flex flex-col gap-3 shadow-sm min-h-0">
          <div className="text-lg font-black text-rose-900 px-2 flex items-center justify-between shrink-0">
            <span>造成的后果</span>
            <span className="text-xs font-bold text-ink-500">
              第 2 步：点击右侧后果完成连线
            </span>
          </div>

          <div className="flex-1 grid grid-rows-4 gap-2.5 min-h-0">
            {CONSEQUENCE_ORDER.map((consequence) => {
              const matchedPair = pairs.find(
                (p) =>
                  p.consequence === consequence &&
                  (isRevealed || matchedIds.includes(p.id))
              );
              const isJustMatched =
                matchedPair && justMatchedId === matchedPair.id;
              const isWrong = wrongConsequence === consequence;

              return (
                <button
                  key={consequence}
                  type="button"
                  disabled={
                    isInputLocked || Boolean(matchedPair) || !selectedBehaviorId
                  }
                  onClick={() => handleSelectConsequence(consequence)}
                  className={`px-4 py-1.5 rounded-2xl border-2 flex items-center justify-between text-left transition-all ${
                    isWrong
                      ? 'bg-rose-200 border-rose-600 text-rose-950 ring-4 ring-rose-300 animate-wrong-shake'
                      : matchedPair
                        ? `bg-emerald-50 border-emerald-500 text-emerald-950 ${
                            isJustMatched
                              ? 'ring-4 ring-emerald-300 animate-correct-pop'
                              : ''
                          }`
                        : selectedBehaviorId
                          ? 'bg-rose-50 border-rose-300 text-ink-900 hover:bg-rose-100 hover:border-rose-500 cursor-pointer shadow-sm'
                          : 'bg-cream-50 border-cream-200 text-ink-700 opacity-85 cursor-default'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <ConsequenceIllustration consequence={consequence} />
                    <span
                      className={`px-4 py-1.5 rounded-xl text-xl font-black ${
                        matchedPair
                          ? 'bg-emerald-600 text-white'
                          : 'bg-rose-100 text-rose-900'
                      }`}
                    >
                      {consequence}
                    </span>
                    {matchedPair && (
                      <span className="text-base font-extrabold text-emerald-900">
                        ← 来自：{matchedPair.behavior}
                      </span>
                    )}
                  </div>

                  {matchedPair ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  ) : (
                    <span className="text-xs font-bold text-ink-500">
                      {selectedBehaviorId ? '点击配对' : '请先选左侧行为'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 底部安全进食提醒与 TP 6 提示 */}
      <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl px-5 py-2.5 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-2.5 text-emerald-950 text-base font-extrabold">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>安全进食提醒：{act.safetyReminder}</span>
        </div>
        {isRevealed && (
          <div className="flex items-center gap-1.5 text-sm font-bold text-violet-800 bg-violet-100 px-3 py-1 rounded-xl shrink-0">
            <Sparkles className="w-4 h-4 text-violet-600" />
            <span>{act.tpPrompt}</span>
          </div>
        )}
      </div>
    </div>
  );
};
