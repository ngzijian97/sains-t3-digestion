import React from 'react';
import { useClassroom } from '../../context/ClassroomContext';

interface OrganBadgePos {
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  align: 'start' | 'end';
}

const BADGE_POSITIONS: Record<string, OrganBadgePos> = {
  mouth: { x: 162, y: 108, labelX: 72, labelY: 104, align: 'end' },
  esophagus: { x: 210, y: 196, labelX: 332, labelY: 186, align: 'start' },
  stomach: { x: 236, y: 274, labelX: 332, labelY: 270, align: 'start' },
  small_intestine: { x: 212, y: 378, labelX: 332, labelY: 378, align: 'start' },
  large_intestine: { x: 142, y: 368, labelX: 72, labelY: 368, align: 'end' },
  anus: { x: 210, y: 486, labelX: 72, labelY: 486, align: 'end' },
};

const ORGAN_CHANNEL_PATHS: Record<number, { path: string; dur: string; color: string }> = {
  0: {
    path: 'M 148 105 Q 174 108, 200 114',
    dur: '1.3s',
    color: '#FACC15',
  },
  1: {
    path: 'M 204 128 L 204 242',
    dur: '1.4s',
    color: '#FACC15',
  },
  2: {
    path: 'M 206 248 Q 190 294, 232 302 Q 264 290, 250 262 Q 224 254, 206 248',
    dur: '2.0s',
    color: '#FDE047',
  },
  3: {
    path: 'M 164 352 C 208 344, 256 346, 256 356 C 256 366, 162 358, 162 369 C 162 380, 256 372, 256 383 C 256 394, 162 386, 162 397 C 162 408, 256 400, 256 410 C 256 420, 186 418, 164 414',
    dur: '3.0s',
    color: '#FDE047',
  },
  4: {
    path: 'M 136 422 L 136 332 L 282 332 L 282 436 L 210 436 L 210 472',
    dur: '2.6s',
    color: '#A16207',
  },
};

export const DigestiveSystemSvg: React.FC = () => {
  const { dataset, selectedOrganIndex, selectOrgan, isInputLocked } =
    useClassroom();
  const organs = dataset.organs;

  const getOrganOpacity = (index: number) => {
    if (selectedOrganIndex === null) return 0.98;
    return selectedOrganIndex === index ? 1 : 0.22;
  };

  const isSelected = (index: number) => selectedOrganIndex === index;
  const activeChannel =
    selectedOrganIndex !== null ? ORGAN_CHANNEL_PATHS[selectedOrganIndex] : null;

  return (
    <div className="relative h-full w-full bg-white rounded-3xl border-2 border-cream-300 shadow-sm flex flex-col items-center justify-center p-4 overflow-hidden">
      <div className="absolute top-4 left-5 z-10 flex items-center gap-2">
        <span className="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-sm font-extrabold text-amber-900">
          点击器官查看功能
        </span>
        {selectedOrganIndex !== null && (
          <button
            type="button"
            disabled={isInputLocked}
            onClick={() => selectOrgan(null)}
            className="px-3 py-1 rounded-full bg-ink-900 text-white text-sm font-bold hover:bg-slate-700 transition-colors disabled:opacity-50"
          >
            显示全部器官
          </button>
        )}
      </div>

      <svg
        viewBox="0 0 420 535"
        className="h-full w-full max-h-[535px] select-none"
        role="img"
        aria-label="人体消化系统生动交互图"
      >
        <defs>
          <filter id="organGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow
              dx="0"
              dy="4"
              stdDeviation="6"
              floodColor="#0F172A"
              floodOpacity="0.32"
            />
          </filter>
          <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFEAD7" />
            <stop offset="100%" stopColor="#FAD3B4" />
          </linearGradient>
          <linearGradient id="shirtGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#FDE047" />
          </linearGradient>
          <linearGradient id="stomachGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F87171" />
            <stop offset="100%" stopColor="#DC2626" />
          </linearGradient>
          <linearGradient id="esophagusGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="50%" stopColor="#FDBA74" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="largeIntGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>

        {/* 柔和背景光晕 */}
        <circle cx="210" cy="300" r="175" fill="#FAF7F0" />

        {/* 人物卡通轮廓（小学三年级学生形象） */}
        <g aria-hidden="true">
          {/* 上衣躯干 */}
          <path
            d="M 176 156 L 244 156 L 304 176 C 334 186, 352 216, 352 254 L 352 465 C 352 494, 328 514, 296 514 L 124 514 C 92 514, 68 494, 68 465 L 68 254 C 68 216, 86 186, 116 176 Z"
            fill="url(#shirtGrad)"
            stroke="#CA8A04"
            strokeWidth="3"
          />
          {/* 体内透视窗 */}
          <rect
            x="104"
            y="188"
            width="212"
            height="312"
            rx="44"
            fill="#FFF7ED"
            stroke="#FDBA74"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          {/* 头部与颈部 */}
          <path
            d="M 148 56 C 148 20, 266 20, 272 64 C 276 96, 262 128, 240 138 L 240 164 C 224 174, 196 174, 180 164 L 180 135 C 164 130, 152 120, 147 107 L 135 103 C 128 100, 130 90, 139 85 L 145 75 C 146 67, 148 61, 148 56 Z"
            fill="url(#skinGrad)"
            stroke="#D99B72"
            strokeWidth="3"
          />
          {/* 头发 */}
          <path
            d="M 145 64 C 145 20, 268 16, 276 62 C 282 86, 270 110, 255 114 C 254 90, 242 74, 224 68 C 204 62, 174 60, 145 64 Z"
            fill="#334155"
          />
          {/* 眼睛与眉毛 */}
          <path
            d="M 164 68 Q 174 63, 184 68"
            fill="none"
            stroke="#334155"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="174" cy="77" r="4.5" fill="#1E293B" />
          <circle cx="172.5" cy="75.5" r="1.5" fill="#FFFFFF" />
          {/* 腮红 */}
          <ellipse cx="186" cy="92" rx="8" ry="4.5" fill="#FDA4AF" opacity="0.55" />
          {/* 耳朵 */}
          <path
            d="M 226 84 C 236 80, 240 96, 228 102"
            fill="#FAD3B4"
            stroke="#D99B72"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* 1. 口腔（含牙齿、舌头、唾液点缀） */}
        <g
          onClick={() => selectOrgan(0)}
          style={{ opacity: getOrganOpacity(0) }}
          filter={isSelected(0) ? 'url(#organGlow)' : undefined}
          className={`transition-opacity duration-300 ${
            isInputLocked ? 'cursor-not-allowed' : 'cursor-pointer'
          } ${isSelected(0) ? 'animate-organ-pulse' : ''}`}
        >
          <path
            d="M 146 95 C 166 90, 196 92, 208 104 C 215 112, 214 124, 203 128 C 186 132, 164 124, 147 113 Z"
            fill={organs[0].color}
            stroke={isSelected(0) ? '#1E293B' : '#FFFFFF'}
            strokeWidth={isSelected(0) ? 3.5 : 2}
          />
          {/* 舌头 */}
          <path
            d="M 164 118 Q 180 110, 196 118 Q 180 124, 164 118 Z"
            fill="#FB7185"
          />
          {/* 牙齿 */}
          <rect x="152" y="96" width="17" height="6" rx="2.5" fill="#FFFFFF" />
          <rect x="152" y="110" width="16" height="5.5" rx="2.5" fill="#FFFFFF" />
          {/* 唾液水滴 */}
          <circle cx="188" cy="104" r="2.5" fill="#BAE6FD" />
        </g>

        {/* 2. 食道（立体渐变管道 + 蠕动环纹） */}
        <g
          onClick={() => selectOrgan(1)}
          style={{ opacity: getOrganOpacity(1) }}
          filter={isSelected(1) ? 'url(#organGlow)' : undefined}
          className={`transition-opacity duration-300 ${
            isInputLocked ? 'cursor-not-allowed' : 'cursor-pointer'
          } ${isSelected(1) ? 'animate-organ-pulse' : ''}`}
        >
          <path
            d="M 203 123 C 214 136, 214 185, 214 246 L 196 246 C 196 185, 196 139, 189 125 Z"
            fill="url(#esophagusGrad)"
            stroke={isSelected(1) ? '#1E293B' : '#FFFFFF'}
            strokeWidth={isSelected(1) ? 3.5 : 2}
          />
          {/* 蠕动环纹 */}
          <line x1="198" y1="168" x2="212" y2="168" stroke="#FFEDD5" strokeWidth="2" strokeLinecap="round" />
          <line x1="198" y1="192" x2="212" y2="192" stroke="#FFEDD5" strokeWidth="2" strokeLinecap="round" />
          <line x1="198" y1="216" x2="212" y2="216" stroke="#FFEDD5" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* 3. 胃（J形囊袋 + 胃壁褶皱 + 胃液高光） */}
        <g
          onClick={() => selectOrgan(2)}
          style={{ opacity: getOrganOpacity(2) }}
          filter={isSelected(2) ? 'url(#organGlow)' : undefined}
          className={`transition-opacity duration-300 ${
            isInputLocked ? 'cursor-not-allowed' : 'cursor-pointer'
          } ${isSelected(2) ? 'animate-organ-pulse' : ''}`}
        >
          <path
            d="M 196 242 C 194 256, 174 268, 176 288 C 178 316, 214 328, 246 318 C 274 309, 284 282, 270 258 C 258 238, 232 238, 214 242 Z"
            fill="url(#stomachGrad)"
            stroke={isSelected(2) ? '#1E293B' : '#FFFFFF'}
            strokeWidth={isSelected(2) ? 3.5 : 2}
          />
          {/* 胃壁褶皱与高光 */}
          <path
            d="M 194 284 Q 214 304, 244 294"
            fill="none"
            stroke="#FECACA"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 244 256 Q 258 266, 256 282"
            fill="none"
            stroke="#FCA5A5"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>

        {/* 5. 大肠（分节结肠袋绕小肠外围） */}
        <g
          onClick={() => selectOrgan(4)}
          style={{ opacity: getOrganOpacity(4) }}
          filter={isSelected(4) ? 'url(#organGlow)' : undefined}
          className={`transition-opacity duration-300 ${
            isInputLocked ? 'cursor-not-allowed' : 'cursor-pointer'
          } ${isSelected(4) ? 'animate-organ-pulse' : ''}`}
        >
          <path
            d="M 148 438 C 130 438, 122 420, 122 396 L 122 352 C 122 330, 140 318, 166 318 L 254 318 C 280 318, 296 332, 296 354 L 296 414 C 296 440, 276 452, 246 452 L 222 452 L 222 476 L 198 476 L 198 424 L 254 424 C 266 424, 270 418, 270 408 L 270 360 C 270 348, 264 344, 252 344 L 168 344 C 154 344, 148 348, 148 360 L 148 406 C 148 416, 152 420, 162 420 L 162 438 Z"
            fill="url(#largeIntGrad)"
            stroke={isSelected(4) ? '#1E293B' : '#FFFFFF'}
            strokeWidth={isSelected(4) ? 3.5 : 2}
          />
          {/* 结肠分节纹 */}
          <path
            d="M 124 374 L 146 374 M 124 398 L 146 398 M 184 320 L 184 342 M 214 320 L 214 342 M 244 320 L 244 342 M 272 374 L 294 374 M 272 398 L 294 398"
            stroke="#DDD6FE"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* 4. 小肠（多弯绕盘曲蛇形管道，凸显 6 米盘绕感） */}
        <g
          onClick={() => selectOrgan(3)}
          style={{ opacity: getOrganOpacity(3) }}
          filter={isSelected(3) ? 'url(#organGlow)' : undefined}
          className={`transition-opacity duration-300 ${
            isInputLocked ? 'cursor-not-allowed' : 'cursor-pointer'
          } ${isSelected(3) ? 'animate-organ-pulse' : ''}`}
        >
          {/* 盘曲外描边 */}
          <path
            d="M 164 352 C 208 344, 256 346, 256 356 C 256 366, 162 358, 162 369 C 162 380, 256 372, 256 383 C 256 394, 162 386, 162 397 C 162 408, 256 400, 256 410 C 256 420, 186 418, 164 414"
            fill="none"
            stroke={isSelected(3) ? '#1E293B' : '#0F766E'}
            strokeWidth="17"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* 盘曲主管道 */}
          <path
            d="M 164 352 C 208 344, 256 346, 256 356 C 256 366, 162 358, 162 369 C 162 380, 256 372, 256 383 C 256 394, 162 386, 162 397 C 162 408, 256 400, 256 410 C 256 420, 186 418, 164 414"
            fill="none"
            stroke="#14B8A6"
            strokeWidth="12.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* 立体高光 */}
          <path
            d="M 166 350 C 208 343, 254 345, 254 355 C 254 364, 164 357, 164 368 C 164 378, 254 371, 254 382 C 254 392, 164 385, 164 396 C 164 406, 254 399, 254 409"
            fill="none"
            stroke="#99F6E4"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>

        {/* 6. 肛门（含清晰粪便排出移动动画） */}
        <g
          onClick={() => selectOrgan(5)}
          style={{ opacity: getOrganOpacity(5) }}
          filter={isSelected(5) ? 'url(#organGlow)' : undefined}
          className={`transition-opacity duration-300 ${
            isInputLocked ? 'cursor-not-allowed' : 'cursor-pointer'
          } ${isSelected(5) ? 'animate-organ-pulse' : ''}`}
        >
          <rect
            x="196"
            y="475"
            width="28"
            height="24"
            rx="10"
            fill={organs[5].color}
            stroke={isSelected(5) ? '#1E293B' : '#FFFFFF'}
            strokeWidth={isSelected(5) ? 3.5 : 2}
          />
          <path
            d="M 210 481 L 210 493 M 205 489 L 210 494 L 215 489"
            fill="none"
            stroke="#F8FAFC"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* 肛门选中时：清晰显示粪便沿直肠向下排出 */}
        {isSelected(5) && (
          <g className="pointer-events-none">
            <g className="animate-stool-move">
              <rect
                x="202"
                y="474"
                width="16"
                height="18"
                rx="7"
                fill="#78350F"
                stroke="#FDE68A"
                strokeWidth="2"
              />
              <circle cx="207" cy="480" r="2" fill="#92400E" />
              <circle cx="212" cy="486" r="2" fill="#92400E" />
            </g>
            <text
              x="234"
              y="495"
              className="font-black fill-amber-900"
              style={{ fontSize: '14px' }}
            >
              ↓ 粪便排出
            </text>
          </g>
        )}

        {/* 食物沿当前器官通道平滑移动（与粪便移动方式一致） */}
        {activeChannel && (
          <g key={`channel-bolus-${selectedOrganIndex}`} className="pointer-events-none">
            <circle
              r="8.5"
              fill={activeChannel.color}
              stroke="#FFFFFF"
              strokeWidth="2.5"
            >
              <animateMotion
                dur={activeChannel.dur}
                repeatCount="indefinite"
                path={activeChannel.path}
              />
            </circle>
          </g>
        )}

        {/* 引导线与序号标注 */}
        {organs.map((organ, idx) => {
          const pos = BADGE_POSITIONS[organ.id];
          if (!pos) return null;
          const active = isSelected(idx);
          const dimmed = selectedOrganIndex !== null && !active;

          return (
            <g
              key={organ.id}
              onClick={() => selectOrgan(idx)}
              style={{ opacity: dimmed ? 0.28 : 1 }}
              className={`transition-opacity duration-300 ${
                isInputLocked ? 'cursor-not-allowed' : 'cursor-pointer'
              }`}
            >
              <line
                x1={pos.x}
                y1={pos.y}
                x2={pos.labelX}
                y2={pos.labelY}
                stroke={active ? '#1E293B' : organ.color}
                strokeWidth={active ? 3 : 2}
                strokeDasharray={active ? undefined : '4 3'}
              />
              <circle
                cx={pos.x}
                cy={pos.y}
                r={active ? 6 : 4.5}
                fill={organ.color}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <text
                x={pos.align === 'start' ? pos.labelX + 6 : pos.labelX - 6}
                y={pos.labelY + 6}
                textAnchor={pos.align}
                className="font-extrabold fill-ink-900"
                style={{ fontSize: active ? '20px' : '17px' }}
              >
                {organ.order}. {organ.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
