import React from 'react';
import {
  Eye,
  EyeOff,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useClassroom } from '../../context/ClassroomContext';

export const TeacherControlBar: React.FC = () => {
  const {
    activeTab,
    isMuted,
    toggleMute,
    isPlaying,
    togglePlay,
    showAnswersAndTP,
    toggleAnswersAndTP,
    resetCurrentModule,
    isInputLocked,
  } = useClassroom();

  const canPlay = activeTab === 'digestion-journey';

  return (
    <aside
      aria-label="教师控制条"
      className="fixed bottom-4 right-5 z-40 flex items-center gap-2.5 bg-ink-900/95 text-white px-4 py-2.5 rounded-2xl shadow-2xl border border-slate-700 backdrop-blur-sm"
    >
      {isInputLocked && (
        <span className="flex items-center gap-1.5 text-xs font-bold text-amber-300 bg-slate-800 px-2.5 py-1.5 rounded-xl mr-1">
          <Lock className="w-3.5 h-3.5 animate-pulse" />
          演示锁定中
        </span>
      )}

      {/* 静音开关 */}
      <button
        type="button"
        onClick={toggleMute}
        className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold transition-colors ${
          isMuted
            ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            : 'bg-emerald-600 text-white hover:bg-emerald-500'
        }`}
        title="切换课堂音效"
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4" />
        ) : (
          <Volume2 className="w-4 h-4" />
        )}
        <span>{isMuted ? '已静音' : '音效开'}</span>
      </button>

      {/* 单步播放 / 暂停 */}
      <button
        type="button"
        disabled={!canPlay}
        onClick={togglePlay}
        className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold transition-colors ${
          !canPlay
            ? 'bg-slate-800/50 text-slate-500 cursor-not-allowed'
            : isPlaying
              ? 'bg-amber-500 text-ink-900 hover:bg-amber-400'
              : 'bg-sky-600 text-white hover:bg-sky-500'
        }`}
        title={canPlay ? '自动单步播放 6 大器官旅程' : '当前环节暂无自动播放'}
      >
        {isPlaying ? (
          <Pause className="w-4 h-4" />
        ) : (
          <Play className="w-4 h-4" />
        )}
        <span>{isPlaying ? '暂停播放' : '单步播放'}</span>
      </button>

      {/* 显示 / 隐藏答案与 TP 提示 */}
      <button
        type="button"
        disabled={isInputLocked}
        onClick={toggleAnswersAndTP}
        className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold transition-colors ${
          showAnswersAndTP
            ? 'bg-violet-600 text-white hover:bg-violet-500'
            : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
        } ${isInputLocked ? 'opacity-60 cursor-not-allowed' : ''}`}
      >
        {showAnswersAndTP ? (
          <Eye className="w-4 h-4" />
        ) : (
          <EyeOff className="w-4 h-4" />
        )}
        <span>{showAnswersAndTP ? '隐藏答案/TP' : '显示答案/TP'}</span>
      </button>

      {/* 重置当前环节 */}
      <button
        type="button"
        onClick={resetCurrentModule}
        className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold bg-rose-600/90 text-white hover:bg-rose-500 transition-colors"
      >
        <RotateCcw className="w-4 h-4" />
        <span>重置</span>
      </button>
    </aside>
  );
};
