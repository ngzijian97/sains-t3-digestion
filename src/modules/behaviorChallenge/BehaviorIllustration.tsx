import React from 'react';

interface BehaviorIllustrationProps {
  iconKey: string;
}

export const BehaviorIllustration: React.FC<BehaviorIllustrationProps> = ({
  iconKey,
}) => {
  switch (iconKey) {
    case 'talk':
      return (
        <svg
          viewBox="0 0 88 64"
          className="w-20 h-14 shrink-0 rounded-xl bg-sky-50 border border-sky-200"
          aria-hidden="true"
        >
          {/* 餐桌 */}
          <rect x="6" y="48" width="76" height="12" rx="3" fill="#FDE68A" />
          {/* 左侧人物 */}
          <circle cx="26" cy="30" r="10" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.5" />
          <path d="M 16 26 Q 26 16, 36 26" fill="#334155" />
          <circle cx="29" cy="29" r="1.5" fill="#1E293B" />
          <ellipse cx="30" cy="34" rx="3" ry="2.2" fill="#EF4444" />
          {/* 右侧人物 */}
          <circle cx="62" cy="30" r="10" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.5" />
          <path d="M 52 26 Q 62 16, 72 26" fill="#334155" />
          <circle cx="59" cy="29" r="1.5" fill="#1E293B" />
          <ellipse cx="58" cy="34" rx="3" ry="2.2" fill="#EF4444" />
          {/* 浮动对话气泡 */}
          <g className="animate-talk-bubble">
            <rect x="33" y="6" width="22" height="13" rx="6" fill="#38BDF8" />
            <circle cx="40" cy="12.5" r="1.5" fill="#FFFFFF" />
            <circle cx="44" cy="12.5" r="1.5" fill="#FFFFFF" />
            <circle cx="48" cy="12.5" r="1.5" fill="#FFFFFF" />
          </g>
        </svg>
      );

    case 'fast':
      return (
        <svg
          viewBox="0 0 88 64"
          className="w-20 h-14 shrink-0 rounded-xl bg-amber-50 border border-amber-200"
          aria-hidden="true"
        >
          {/* 速度线 */}
          <line x1="8" y1="20" x2="18" y2="20" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="70" y1="20" x2="80" y2="20" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          {/* 餐盘 */}
          <ellipse cx="44" cy="54" rx="22" ry="6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          {/* 快速吃东西的人物 */}
          <g className="animate-fast-shake">
            <circle cx="44" cy="28" r="13" fill="#FED7AA" stroke="#B45309" strokeWidth="1.5" />
            <path d="M 31 24 Q 44 10, 57 24" fill="#334155" />
            <circle cx="39" cy="26" r="1.8" fill="#1E293B" />
            <circle cx="49" cy="26" r="1.8" fill="#1E293B" />
            {/* 鼓起的嘴巴塞满食物 */}
            <circle cx="44" cy="34" r="5" fill="#FDE047" stroke="#D97706" strokeWidth="1.5" />
            {/* 左右手往嘴里塞 */}
            <circle cx="32" cy="36" r="4" fill="#FED7AA" />
            <circle cx="56" cy="36" r="4" fill="#FED7AA" />
          </g>
        </svg>
      );

    case 'run':
      return (
        <svg
          viewBox="0 0 88 64"
          className="w-20 h-14 shrink-0 rounded-xl bg-rose-50 border border-rose-200"
          aria-hidden="true"
        >
          {/* 后方风速线 */}
          <line x1="8" y1="22" x2="24" y2="22" stroke="#FB7185" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="12" y1="32" x2="26" y2="32" stroke="#FB7185" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="6" y1="42" x2="22" y2="42" stroke="#FB7185" strokeWidth="2.5" strokeLinecap="round" />
          {/* 奔跑人物 */}
          <g className="animate-run-bob">
            <circle cx="52" cy="20" r="9.5" fill="#FED7AA" stroke="#9F1239" strokeWidth="1.5" />
            <path d="M 43 17 Q 52 8, 61 17" fill="#334155" />
            <circle cx="55" cy="20" r="1.6" fill="#1E293B" />
            {/* 身体 */}
            <path d="M 46 30 L 56 30 L 52 44 L 42 44 Z" fill="#3B82F6" />
            {/* 奔跑的腿 */}
            <path d="M 44 44 L 35 55 M 51 44 L 62 54" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            {/* 手拿面包 */}
            <circle cx="63" cy="27" r="4" fill="#F59E0B" />
          </g>
        </svg>
      );

    case 'jump':
    default:
      return (
        <svg
          viewBox="0 0 88 64"
          className="w-20 h-14 shrink-0 rounded-xl bg-violet-50 border border-violet-200"
          aria-hidden="true"
        >
          {/* 地面波纹 */}
          <ellipse cx="44" cy="56" rx="22" ry="3.5" fill="#DDD6FE" />
          {/* 跳跃人物 */}
          <g className="animate-jump-bounce">
            <circle cx="44" cy="18" r="9.5" fill="#FED7AA" stroke="#6D28D9" strokeWidth="1.5" />
            <path d="M 35 15 Q 44 6, 53 15" fill="#334155" />
            <circle cx="41" cy="17" r="1.5" fill="#1E293B" />
            <circle cx="47" cy="17" r="1.5" fill="#1E293B" />
            {/* 身体 */}
            <rect x="38" y="28" width="12" height="14" rx="4" fill="#EC4899" />
            {/* 举起的手与食物 */}
            <path d="M 38 32 L 28 24 M 50 32 L 60 24" stroke="#FED7AA" strokeWidth="3" strokeLinecap="round" />
            <circle cx="61" cy="23" r="3.5" fill="#F59E0B" />
            {/* 弯曲跳跃的腿 */}
            <path d="M 41 42 L 36 50 M 47 42 L 52 50" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      );
  }
};
