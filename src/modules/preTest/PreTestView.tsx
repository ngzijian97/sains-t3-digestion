import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Columns2,
  GripVertical,
  Lock,
  RotateCcw,
  Sparkles,
  Unlock,
  X,
} from 'lucide-react';
import { useClassroom } from '../../context/ClassroomContext';
import { OrganItem } from '../../types/digestion';
import { soundEngine } from '../../utils/sound';

type StageMode = 'P' | 'Q' | 'compare';
type SlotArray = (OrganItem['id'] | null)[];

const EMPTY_SLOTS = (): SlotArray => [null, null, null, null, null, null];

// 打乱顺序供前测/后测独立思考拖放
const SCRAMBLED_IDS: OrganItem['id'][] = [
  'stomach',
  'mouth',
  'large_intestine',
  'esophagus',
  'anus',
  'small_intestine',
];

export const PreTestView: React.FC = () => {
  const {
    dataset,
    showAnswersAndTP,
    isInputLocked,
    lockInputFor,
    resetVersion,
  } = useClassroom();

  const act = dataset.activities.activity9;
  const organMap = new Map(dataset.organs.map((o) => [o.id, o]));
  const scrambledOrgans = SCRAMBLED_IDS.map((id) => organMap.get(id)!);
  const correctOrderIds = dataset.organs.map((o) => o.id);

  const [mode, setMode] = useState<StageMode>('P');
  const [pSlots, setPSlots] = useState<SlotArray>(EMPTY_SLOTS);
  const [qSlots, setQSlots] = useState<SlotArray>(EMPTY_SLOTS);
  const [pLocked, setPLocked] = useState(false);
  const [qLocked, setQLocked] = useState(false);
  const [draggedOrganId, setDraggedOrganId] = useState<OrganItem['id'] | null>(
    null
  );
  const [dragOverSlot, setDragOverSlot] = useState<number | null>(null);

  useEffect(() => {
    setMode('P');
    setPSlots(EMPTY_SLOTS());
    setQSlots(EMPTY_SLOTS());
    setPLocked(false);
    setQLocked(false);
    setDraggedOrganId(null);
    setDragOverSlot(null);
  }, [resetVersion]);

  const currentSlots = mode === 'P' ? pSlots : qSlots;
  const isCurrentLocked = mode === 'P' ? pLocked : qLocked;

  const setCurrentSlots = (next: SlotArray) => {
    if (mode === 'P') setPSlots(next);
    else if (mode === 'Q') setQSlots(next);
  };

  const filledCount = (slots: SlotArray) => slots.filter(Boolean).length;

  const placeOrganInSlot = (organId: OrganItem['id'], targetIdx: number) => {
    if (isInputLocked || mode === 'compare' || isCurrentLocked) return;
    const next = [...currentSlots];
    const existingIdx = next.indexOf(organId);
    const displaced = next[targetIdx];

    if (existingIdx !== -1) {
      next[existingIdx] = displaced;
    }
    next[targetIdx] = organId;

    setCurrentSlots(next);
    soundEngine.playOrganSelect(targetIdx + 1);
    lockInputFor(160);
  };

  const handleQuickClickOrgan = (organId: OrganItem['id']) => {
    if (isInputLocked || mode === 'compare' || isCurrentLocked) return;
    if (currentSlots.includes(organId)) return;
    const firstEmpty = currentSlots.indexOf(null);
    if (firstEmpty === -1) return;
    placeOrganInSlot(organId, firstEmpty);
  };

  const handleRemoveFromSlot = (slotIdx: number) => {
    if (isInputLocked || isCurrentLocked || !currentSlots[slotIdx]) return;
    const next = [...currentSlots];
    next[slotIdx] = null;
    setCurrentSlots(next);
    soundEngine.playClick();
  };

  const handleClearSlots = () => {
    if (isInputLocked || isCurrentLocked) return;
    setCurrentSlots(EMPTY_SLOTS());
    soundEngine.playReset();
  };

  const handleToggleLock = () => {
    if (isInputLocked || mode === 'compare') return;
    if (mode === 'P') {
      if (!pLocked && filledCount(pSlots) === 0) return;
      setPLocked(!pLocked);
      soundEngine.playSuccess();
    } else if (mode === 'Q') {
      if (!qLocked && filledCount(qSlots) === 0) return;
      setQLocked(!qLocked);
      soundEngine.playSuccess();
    }
  };

  const handleSwitchMode = (nextMode: StageMode) => {
    if (isInputLocked) return;
    setMode(nextMode);
    setDraggedOrganId(null);
    setDragOverSlot(null);
    soundEngine.playClick();
    lockInputFor(200);
  };

  const isExactCorrect = (slots: SlotArray) =>
    slots.every((id, idx) => id === correctOrderIds[idx]);

  const renderDropSlots = (
    slots: SlotArray,
    interactive: boolean,
    highlightCorrectness: boolean
  ) => (
    <div className="grid grid-cols-2 gap-3 h-full">
      {slots.map((id, idx) => {
        const organ = id ? organMap.get(id) : null;
        const isRightPos = id !== null && correctOrderIds[idx] === id;
        const isOver = interactive && dragOverSlot === idx;

        return (
          <div
            key={idx}
            onDragOver={(e) => {
              if (!interactive || isCurrentLocked) return;
              e.preventDefault();
              if (dragOverSlot !== idx) setDragOverSlot(idx);
            }}
            onDragLeave={() => {
              if (dragOverSlot === idx) setDragOverSlot(null);
            }}
            onDrop={(e) => {
              if (!interactive || isCurrentLocked) return;
              e.preventDefault();
              const droppedId =
                (e.dataTransfer.getData('text/plain') as OrganItem['id']) ||
                draggedOrganId;
              setDragOverSlot(null);
              setDraggedOrganId(null);
              if (droppedId && organMap.has(droppedId)) {
                placeOrganInSlot(droppedId, idx);
              }
            }}
            style={{
              backgroundColor: organ ? organ.lightBg : undefined,
              borderColor: isOver
                ? '#F59E0B'
                : organ
                  ? highlightCorrectness
                    ? isRightPos
                      ? '#10B981'
                      : '#F43F5E'
                    : organ.borderColor
                  : undefined,
            }}
            className={`rounded-2xl border-2 px-3.5 py-2.5 flex items-center justify-between transition-all ${
              organ
                ? 'shadow-sm'
                : isOver
                  ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-300 scale-[1.02]'
                  : 'bg-cream-50 border-dashed border-cream-300'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                style={{ backgroundColor: organ ? organ.color : '#CBD5E1' }}
                className="w-8 h-8 rounded-xl text-white font-black flex items-center justify-center text-base shrink-0"
              >
                {idx + 1}
              </span>

              {organ ? (
                <div
                  draggable={interactive && !isCurrentLocked}
                  onDragStart={(e) => {
                    if (!interactive || isCurrentLocked) return;
                    setDraggedOrganId(organ.id);
                    e.dataTransfer.setData('text/plain', organ.id);
                  }}
                  onDragEnd={() => {
                    setDraggedOrganId(null);
                    setDragOverSlot(null);
                  }}
                  className={`flex items-center gap-1.5 min-w-0 ${
                    interactive && !isCurrentLocked ? 'cursor-grab active:cursor-grabbing' : ''
                  }`}
                >
                  <span className="text-xl font-black text-ink-900 truncate">
                    {organ.name}
                  </span>
                </div>
              ) : (
                <span className="text-sm font-bold text-ink-500">
                  {interactive ? `拖入第 ${idx + 1} 站` : `第 ${idx + 1} 站（未填）`}
                </span>
              )}
            </div>

            {organ && interactive && !isCurrentLocked && (
              <button
                type="button"
                onClick={() => handleRemoveFromSlot(idx)}
                className="p-1 rounded-lg hover:bg-black/10 text-ink-700 shrink-0"
                title="移出此格"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {organ && highlightCorrectness && (
              <span
                className={`text-xs font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                  isRightPos
                    ? 'bg-emerald-600 text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                {isRightPos ? '正确' : '有误'}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="h-full w-full max-w-[1600px] mx-auto px-6 py-4 pb-20 flex flex-col gap-4 min-h-0">
      {/* 顶部模式切换条 */}
      <div className="bg-white rounded-3xl border-2 border-cream-300 px-5 py-3 flex items-center justify-between gap-4 shadow-sm shrink-0">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-sm font-extrabold">
            课本 {act.textbookPage} · 活动本 {act.workbookPage} · {act.tpLevel}
          </span>
          <h2 className="text-2xl font-black text-ink-900">{act.title}</h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={isInputLocked}
            onClick={() => handleSwitchMode('P')}
            className={`px-4 py-2 rounded-2xl text-base font-extrabold border-2 flex items-center gap-2 transition-colors ${
              mode === 'P'
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-cream-50 text-ink-900 border-cream-300 hover:border-sky-400'
            }`}
          >
            <span>P 图（课前猜想）</span>
            {pLocked && <Lock className="w-4 h-4" />}
          </button>

          <button
            type="button"
            disabled={isInputLocked}
            onClick={() => handleSwitchMode('Q')}
            className={`px-4 py-2 rounded-2xl text-base font-extrabold border-2 flex items-center gap-2 transition-colors ${
              mode === 'Q'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-cream-50 text-ink-900 border-cream-300 hover:border-emerald-400'
            }`}
          >
            <span>Q 图（学后修正）</span>
            {qLocked && <Lock className="w-4 h-4" />}
          </button>

          <button
            type="button"
            disabled={isInputLocked}
            onClick={() => handleSwitchMode('compare')}
            className={`px-4 py-2 rounded-2xl text-base font-extrabold border-2 flex items-center gap-2 transition-colors ${
              mode === 'compare'
                ? 'bg-ink-900 text-white border-ink-900'
                : 'bg-amber-100 text-amber-900 border-amber-300 hover:bg-amber-200'
            }`}
          >
            <Columns2 className="w-4 h-4" />
            <span>一键左右并排对比</span>
          </button>
        </div>
      </div>

      {/* 主体内容区 */}
      {mode === 'compare' ? (
        <div className="flex-1 min-h-0 flex flex-col gap-3">
          <div className="flex-1 min-h-0 grid grid-cols-2 gap-5">
            {/* P 图快照 */}
            <div className="bg-white rounded-3xl border-2 border-sky-300 p-5 flex flex-col justify-between shadow-sm min-h-0">
              <div className="flex items-center justify-between mb-3 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="px-3.5 py-1 rounded-xl bg-sky-100 text-sky-900 font-black text-lg">
                    P 图 · 课前猜想
                  </span>
                  {pLocked && (
                    <span className="text-xs font-extrabold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full">
                      已锁定快照
                    </span>
                  )}
                </div>
                <span className="text-sm font-bold text-ink-500">
                  已填入 {filledCount(pSlots)} / 6 格
                </span>
              </div>

              <div className="flex-1 min-h-0">
                {renderDropSlots(pSlots, false, showAnswersAndTP)}
              </div>

              <div className="mt-3 pt-3 border-t border-cream-200 text-sm text-ink-700 font-medium">
                {act.compareCards[0].teacherNote}
              </div>
            </div>

            {/* Q 图快照 */}
            <div className="bg-white rounded-3xl border-2 border-emerald-400 p-5 flex flex-col justify-between shadow-sm min-h-0">
              <div className="flex items-center justify-between mb-3 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="px-3.5 py-1 rounded-xl bg-emerald-100 text-emerald-900 font-black text-lg">
                    Q 图 · 学后修正
                  </span>
                  {qLocked && (
                    <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                      已锁定快照
                    </span>
                  )}
                </div>
                {showAnswersAndTP && filledCount(qSlots) > 0 && (
                  <span
                    className={`text-sm font-extrabold px-3 py-1 rounded-full ${
                      isExactCorrect(qSlots)
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {isExactCorrect(qSlots)
                      ? '✓ 6 大器官顺序完全正确！'
                      : '部分顺序可再讨论修正'}
                  </span>
                )}
              </div>

              <div className="flex-1 min-h-0">
                {renderDropSlots(qSlots, false, showAnswersAndTP)}
              </div>

              <div className="mt-3 pt-3 border-t border-cream-200 text-sm text-ink-700 font-medium">
                {act.compareCards[1].teacherNote}
              </div>
            </div>
          </div>

          {showAnswersAndTP && (
            <div className="bg-violet-50 border-2 border-violet-300 rounded-2xl px-5 py-3 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2.5 text-violet-900 text-base font-bold">
                <Sparkles className="w-5 h-5 text-violet-600 shrink-0" />
                <span>
                  <strong>正确消化路径：</strong>口腔 → 食道 → 胃 → 小肠 →
                  大肠 → 肛门
                </span>
              </div>
              <span className="text-sm font-extrabold text-violet-700 shrink-0">
                {act.tpLevel} 讨论对比
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-5">
          {/* 左侧：可拖拽器官卡片池 */}
          <div className="col-span-6 bg-white rounded-3xl border-2 border-cream-300 p-5 flex flex-col justify-between shadow-sm min-h-0">
            <div>
              <h3 className="text-2xl font-black text-ink-900">
                {mode === 'P'
                  ? '步骤 1：请按你的猜想把器官拖进右侧格子（P 图）'
                  : '步骤 4：学完课文后，把器官拖进正确顺序的格子（Q 图）'}
              </h3>
              <p className="text-base text-ink-500 mt-1">
                {isCurrentLocked
                  ? '当前快照已锁定！如需修改请先解锁，或切换至对比视图。'
                  : '按住下方任意器官卡片拖进右侧 1–6 号格子（也可轻点自动填入空位）。'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3.5 my-4">
              {scrambledOrgans.map((organ) => {
                const placedSlotIdx = currentSlots.indexOf(organ.id);
                const isPlaced = placedSlotIdx !== -1;

                return (
                  <div
                    key={organ.id}
                    draggable={!isInputLocked && !isCurrentLocked && !isPlaced}
                    onDragStart={(e) => {
                      if (isInputLocked || isCurrentLocked || isPlaced) return;
                      setDraggedOrganId(organ.id);
                      e.dataTransfer.setData('text/plain', organ.id);
                    }}
                    onDragEnd={() => {
                      setDraggedOrganId(null);
                      setDragOverSlot(null);
                    }}
                    onClick={() => handleQuickClickOrgan(organ.id)}
                    style={{
                      backgroundColor: isPlaced ? organ.lightBg : '#FAF7F0',
                      borderColor: isPlaced ? organ.color : '#D8CCB4',
                    }}
                    className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all select-none ${
                      isPlaced
                        ? 'opacity-55 cursor-default'
                        : isCurrentLocked
                          ? 'opacity-50 cursor-not-allowed'
                          : 'hover:scale-[1.02] hover:border-amber-500 cursor-grab active:cursor-grabbing shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <GripVertical className="w-5 h-5 text-ink-500 shrink-0" />
                      <div className="text-left">
                        <div className="text-2xl font-black text-ink-900">
                          {organ.name}
                        </div>
                        <div className="text-xs font-bold text-ink-500">
                          {organ.englishName}
                        </div>
                      </div>
                    </div>

                    {isPlaced ? (
                      <span
                        style={{ backgroundColor: organ.color }}
                        className="px-2.5 py-1 rounded-xl text-white font-black text-sm"
                      >
                        第 {placedSlotIdx + 1} 格
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-xl bg-white border border-cream-300 text-xs font-extrabold text-ink-700">
                        拖入格子
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-cream-200 text-sm font-bold text-ink-500">
              <span>{act.compareCards[mode === 'P' ? 0 : 1].description}</span>
            </div>
          </div>

          {/* 右侧：6 个编号目标格子 */}
          <div className="col-span-6 bg-white rounded-3xl border-2 border-cream-300 p-5 flex flex-col justify-between shadow-sm min-h-0">
            <div className="flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <span
                  className={`px-3.5 py-1 rounded-xl font-black text-lg ${
                    mode === 'P'
                      ? 'bg-sky-100 text-sky-900'
                      : 'bg-emerald-100 text-emerald-900'
                  }`}
                >
                  {mode === 'P' ? 'P 图格子' : 'Q 图格子'}
                </span>
                <span className="text-base font-extrabold text-ink-700">
                  已填入 {filledCount(currentSlots)} / 6 格
                </span>
              </div>

              <button
                type="button"
                disabled={
                  isInputLocked ||
                  isCurrentLocked ||
                  filledCount(currentSlots) === 0
                }
                onClick={handleClearSlots}
                className="px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-ink-900 text-sm font-extrabold flex items-center gap-1 disabled:opacity-40"
              >
                <RotateCcw className="w-4 h-4" />
                <span>清空格子</span>
              </button>
            </div>

            <div className="flex-1 min-h-0 my-4">
              {renderDropSlots(
                currentSlots,
                true,
                mode === 'Q' && showAnswersAndTP
              )}
            </div>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-cream-200 shrink-0">
              <button
                type="button"
                disabled={isInputLocked || filledCount(currentSlots) === 0}
                onClick={handleToggleLock}
                className={`flex-1 py-3 px-4 rounded-2xl text-lg font-black flex items-center justify-center gap-2 transition-colors disabled:opacity-40 ${
                  isCurrentLocked
                    ? 'bg-amber-500 hover:bg-amber-400 text-ink-900'
                    : 'bg-ink-900 hover:bg-slate-800 text-white'
                }`}
              >
                {isCurrentLocked ? (
                  <>
                    <Unlock className="w-5 h-5" />
                    <span>解锁 {mode} 图快照</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    <span>锁定 {mode} 图快照</span>
                  </>
                )}
              </button>

              {mode === 'P' ? (
                <button
                  type="button"
                  disabled={isInputLocked}
                  onClick={() => handleSwitchMode('Q')}
                  className="py-3 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-lg font-black flex items-center gap-2 transition-colors"
                >
                  <span>进入 Q 图</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={isInputLocked}
                  onClick={() => handleSwitchMode('compare')}
                  className="py-3 px-5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white text-lg font-black flex items-center gap-2 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>并排对比</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
