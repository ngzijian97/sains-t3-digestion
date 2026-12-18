import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Columns2,
  Lock,
  RotateCcw,
  Sparkles,
  Undo2,
  Unlock,
} from 'lucide-react';
import { useClassroom } from '../../context/ClassroomContext';
import { OrganItem } from '../../types/digestion';
import { soundEngine } from '../../utils/sound';

type StageMode = 'P' | 'Q' | 'compare';

// 打乱顺序供前测/后测独立思考点选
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
  const [pPath, setPPath] = useState<OrganItem['id'][]>([]);
  const [qPath, setQPath] = useState<OrganItem['id'][]>([]);
  const [pLocked, setPLocked] = useState(false);
  const [qLocked, setQLocked] = useState(false);

  useEffect(() => {
    setMode('P');
    setPPath([]);
    setQPath([]);
    setPLocked(false);
    setQLocked(false);
  }, [resetVersion]);

  const currentPath = mode === 'P' ? pPath : qPath;
  const isCurrentLocked = mode === 'P' ? pLocked : qLocked;

  const setCurrentPath = (next: OrganItem['id'][]) => {
    if (mode === 'P') setPPath(next);
    else if (mode === 'Q') setQPath(next);
  };

  const handleSelectOrgan = (id: OrganItem['id']) => {
    if (isInputLocked || mode === 'compare' || isCurrentLocked) return;
    if (currentPath.includes(id)) return;
    const next = [...currentPath, id];
    setCurrentPath(next);
    soundEngine.playOrganSelect(next.length);
    lockInputFor(180);
  };

  const handleUndo = () => {
    if (isInputLocked || isCurrentLocked || currentPath.length === 0) return;
    setCurrentPath(currentPath.slice(0, -1));
    soundEngine.playClick();
  };

  const handleClearPath = () => {
    if (isInputLocked || isCurrentLocked) return;
    setCurrentPath([]);
    soundEngine.playReset();
  };

  const handleToggleLock = () => {
    if (isInputLocked || mode === 'compare') return;
    if (mode === 'P') {
      if (!pLocked && pPath.length === 0) return;
      setPLocked(!pLocked);
      soundEngine.playSuccess();
    } else if (mode === 'Q') {
      if (!qLocked && qPath.length === 0) return;
      setQLocked(!qLocked);
      soundEngine.playSuccess();
    }
  };

  const handleSwitchMode = (nextMode: StageMode) => {
    if (isInputLocked) return;
    setMode(nextMode);
    soundEngine.playClick();
    lockInputFor(200);
  };

  const isExactCorrect = (path: OrganItem['id'][]) =>
    path.length === correctOrderIds.length &&
    path.every((id, idx) => id === correctOrderIds[idx]);

  const renderPathChain = (
    path: OrganItem['id'][],
    emptyHint: string,
    highlightCorrectness = false
  ) => {
    if (path.length === 0) {
      return (
        <div className="h-full flex items-center justify-center text-lg font-bold text-ink-500 border-2 border-dashed border-cream-300 rounded-2xl p-6 text-center">
          {emptyHint}
        </div>
      );
    }

    return (
      <div className="grid grid-cols-2 gap-2.5">
        {path.map((id, idx) => {
          const organ = organMap.get(id)!;
          const isRightPos = correctOrderIds[idx] === id;
          return (
            <div
              key={`${id}-${idx}`}
              style={{
                backgroundColor: organ.lightBg,
                borderColor: highlightCorrectness
                  ? isRightPos
                    ? '#10B981'
                    : '#F43F5E'
                  : organ.borderColor,
              }}
              className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl border-2 shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <span
                  style={{ backgroundColor: organ.color }}
                  className="w-8 h-8 rounded-xl text-white font-black flex items-center justify-center text-base shrink-0"
                >
                  {idx + 1}
                </span>
                <span className="text-xl font-black text-ink-900">
                  {organ.name}
                </span>
              </div>
              {highlightCorrectness && (
                <span
                  className={`text-xs font-extrabold px-2 py-0.5 rounded-full ${
                    isRightPos
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600 text-white'
                  }`}
                >
                  {isRightPos ? '顺序正确' : '位置有误'}
                </span>
              )}
            </div>
          );
        })}
      </div>
    );
  };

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
                  已串联 {pPath.length} / 6 个器官
                </span>
              </div>

              <div className="flex-1 min-h-0">
                {renderPathChain(
                  pPath,
                  '尚未绘制 P 图，请点击上方“P 图（课前猜想）”进行串联。',
                  showAnswersAndTP
                )}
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
                {showAnswersAndTP && qPath.length > 0 && (
                  <span
                    className={`text-sm font-extrabold px-3 py-1 rounded-full ${
                      isExactCorrect(qPath)
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {isExactCorrect(qPath)
                      ? '✓ 6 大器官顺序完全正确！'
                      : '部分顺序可再讨论修正'}
                  </span>
                )}
              </div>

              <div className="flex-1 min-h-0">
                {renderPathChain(
                  qPath,
                  '尚未绘制 Q 图，请点击上方“Q 图（学后修正）”进行串联。',
                  showAnswersAndTP
                )}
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
          {/* 左侧：点击器官排序面板 */}
          <div className="col-span-6 bg-white rounded-3xl border-2 border-cream-300 p-5 flex flex-col justify-between shadow-sm min-h-0">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black text-ink-900">
                  {mode === 'P'
                    ? '步骤 1：请按你的猜想依次点击器官（P 图）'
                    : '步骤 4：学完课文后，重新串联正确路径（Q 图）'}
                </h3>
              </div>
              <p className="text-base text-ink-500 mt-1">
                {isCurrentLocked
                  ? '当前快照已锁定！如需修改请先解锁，或切换至对比视图。'
                  : '请依序点击下方 6 个器官卡片，将它们串联到右侧路径中。'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3.5 my-4">
              {scrambledOrgans.map((organ) => {
                const chosenIndex = currentPath.indexOf(organ.id);
                const isChosen = chosenIndex !== -1;
                return (
                  <button
                    key={organ.id}
                    type="button"
                    disabled={isInputLocked || isCurrentLocked || isChosen}
                    onClick={() => handleSelectOrgan(organ.id)}
                    style={{
                      backgroundColor: isChosen ? organ.lightBg : '#FAF7F0',
                      borderColor: isChosen ? organ.color : '#D8CCB4',
                    }}
                    className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
                      isChosen
                        ? 'opacity-65 cursor-default'
                        : isCurrentLocked
                          ? 'opacity-50 cursor-not-allowed'
                          : 'hover:scale-[1.02] hover:border-amber-500 cursor-pointer shadow-sm'
                    }`}
                  >
                    <div className="text-left">
                      <div className="text-2xl font-black text-ink-900">
                        {organ.name}
                      </div>
                      <div className="text-xs font-bold text-ink-500">
                        {organ.englishName}
                      </div>
                    </div>
                    {isChosen ? (
                      <span
                        style={{ backgroundColor: organ.color }}
                        className="w-9 h-9 rounded-xl text-white font-black flex items-center justify-center text-lg"
                      >
                        {chosenIndex + 1}
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-xl bg-white border border-cream-300 text-sm font-bold text-ink-700">
                        点击加入
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-cream-200 text-sm font-bold text-ink-500">
              <span>{act.compareCards[mode === 'P' ? 0 : 1].description}</span>
            </div>
          </div>

          {/* 右侧：当前路径串联区与快照锁定 */}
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
                  {mode === 'P' ? 'P 图路径' : 'Q 图路径'}
                </span>
                <span className="text-base font-extrabold text-ink-700">
                  已选 {currentPath.length} / 6 站
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={
                    isInputLocked || isCurrentLocked || currentPath.length === 0
                  }
                  onClick={handleUndo}
                  className="px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-ink-900 text-sm font-extrabold flex items-center gap-1 disabled:opacity-40"
                >
                  <Undo2 className="w-4 h-4" />
                  <span>撤销</span>
                </button>
                <button
                  type="button"
                  disabled={
                    isInputLocked || isCurrentLocked || currentPath.length === 0
                  }
                  onClick={handleClearPath}
                  className="px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-ink-900 text-sm font-extrabold flex items-center gap-1 disabled:opacity-40"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>清空</span>
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 my-4">
              {renderPathChain(
                currentPath,
                '请从左侧点击器官，按顺序串联食物在体内的旅行路线。',
                mode === 'Q' && showAnswersAndTP
              )}
            </div>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-cream-200 shrink-0">
              <button
                type="button"
                disabled={isInputLocked || currentPath.length === 0}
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
