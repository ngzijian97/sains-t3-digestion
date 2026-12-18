import React from 'react';
import { Home } from 'lucide-react';
import { useClassroom } from '../../context/ClassroomContext';

export const TopNav: React.FC = () => {
  const { dataset, activeTab, setActiveTab, returnToCover, isInputLocked } =
    useClassroom();

  return (
    <header className="shrink-0 bg-white/95 border-b-2 border-cream-300 px-6 py-3 shadow-sm">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-5">
        {/* 单元标识（点击返回封面） */}
        <button
          type="button"
          disabled={isInputLocked}
          onClick={returnToCover}
          title="返回封面页"
          className="flex items-center gap-3 shrink-0 text-left hover:opacity-85 transition-opacity disabled:opacity-50"
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
            <Home className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold tracking-wider text-amber-700 uppercase">
              {dataset.meta.grade} · {dataset.meta.subject}（返回封面）
            </div>
            <h1 className="text-xl font-extrabold text-ink-900 leading-tight">
              {dataset.meta.unit}
            </h1>
          </div>
        </button>

        {/* 4 个大按钮导航 */}
        <nav
          aria-label="教学流程导航"
          className="flex-1 grid grid-cols-4 gap-3 max-w-5xl"
        >
          {dataset.navigation.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={isInputLocked}
                onClick={() => setActiveTab(item.id)}
                className={`group relative flex items-center gap-3 px-4 py-2.5 rounded-2xl border-2 text-left transition-all duration-200 ${
                  isActive
                    ? 'bg-ink-900 text-white border-ink-900 shadow-md scale-[1.01]'
                    : 'bg-cream-50 text-ink-900 border-cream-300 hover:border-amber-500 hover:bg-amber-50/70'
                } ${isInputLocked ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg font-black shrink-0 ${
                    isActive
                      ? 'bg-amber-400 text-ink-900'
                      : 'bg-cream-200 text-ink-700 group-hover:bg-amber-200'
                  }`}
                >
                  {item.stepNumber}
                </span>
                <div className="min-w-0">
                  <div className="text-lg font-extrabold leading-tight truncate">
                    {item.label}
                  </div>
                  <div
                    className={`text-xs truncate mt-0.5 ${
                      isActive ? 'text-amber-200' : 'text-ink-500'
                    }`}
                  >
                    {item.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
