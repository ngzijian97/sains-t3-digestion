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
  mouth: { x: 162, y: 105, labelX: 72, labelY: 105, align: 'end' },
  esophagus: { x: 210, y: 205, labelX: 325, labelY: 195, align: 'start' },
  stomach: { x: 232, y: 282, labelX: 325, labelY: 278, align: 'start' },
  small_intestine: { x: 210, y: 382, labelX: 325, labelY: 382, align: 'start' },
  large_intestine: { x: 145, y: 375, labelX: 72, labelY: 375, align: 'end' },
  anus: { x: 210, y: 492, labelX: 72, labelY: 492, align: 'end' },
};

export const DigestiveSystemSvg: React.FC = () => {
  const { dataset, selectedOrganIndex, selectOrgan, isInputLocked } =
    useClassroom();
  const organs = dataset.organs;

  const getOrganOpacity = (index: number) => {
    if (selectedOrganIndex === null) return 0.96;
    return selectedOrganIndex === index ? 1 : 0.2;
  };

  const isSelected = (index: number) => selectedOrganIndex === index;

  return (
    <div className="relative h-full w-full bg-white rounded-3xl border-2 border-cream-300 shadow-sm flex flex-col items-center justify-center p-4 overflow-hidden">
      <div className="absolute top-4 left-5 flex items-center gap-2">
        <span className="px-3 py-1 rounded-full bg-cream-100 border border-cream-300 text-sm font-extrabold text-ink-700">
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
        viewBox="0 0 420 540"
        className="h-full w-full max-h-[540px] select-none"
        role="img"
        aria-label="人体消化系统交互图"
      >
        <defs>
          <filter id="organGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="3"
              stdDeviation="5"
              floodColor="#0F172A"
              floodOpacity="0.28"
            />
          </filter>
        </defs>

        {/* 人体半身轮廓（柔和护眼底色） */}
        <g aria-hidden="true">
          {/* 头部与颈部 */}
          <path
            d="M 150 55 C 150 20, 265 20, 270 65 C 274 95, 262 128, 240 138 L 240 165 L 295 182 C 325 192, 342 222, 342 260 L 342 465 C 342 492, 320 510, 290 510 L 130 510 C 100 510, 78 492, 78 465 L 78 260 C 78 222, 95 192, 125 182 L 180 165 L 180 135 C 165 130, 152 120, 148 106 L 138 102 C 132 100, 134 90, 142 86 L 146 76 C 147 68, 149 62, 150 55 Z"
            fill="#FDE8D7"
            stroke="#D6B59C"
            strokeWidth="3"
          />
        </g>

        {/* 1. 口腔 */}
        <g
          onClick={() => selectOrgan(0)}
          style={{ opacity: getOrganOpacity(0) }}
          filter={isSelected(0) ? 'url(#organGlow)' : undefined}
          className={`transition-opacity duration-300 ${
            isInputLocked ? 'cursor-not-allowed' : 'cursor-pointer'
          } ${isSelected(0) ? 'animate-organ-pulse' : ''}`}
        >
          <path
            d="M 148 92 C 165 88, 195 90, 208 103 C 214 110, 214 122, 204 126 C 188 130, 166 122, 150 112 Z"
            fill={organs[0].color}
            stroke={isSelected(0) ? '#1E293B' : '#FFFFFF'}
            strokeWidth={isSelected(0) ? 4 : 2.5}
          />
          {/* 牙齿示意 */}
          <rect x="155" y="95" width="16" height="6" rx="2" fill="#FFFBEB" />
          <rect x="155" y="108" width="16" height="6" rx="2" fill="#FFFBEB" />
        </g>

        {/* 2. 食道 */}
        <g
          onClick={() => selectOrgan(1)}
          style={{ opacity: getOrganOpacity(1) }}
          filter={isSelected(1) ? 'url(#organGlow)' : undefined}
          className={`transition-opacity duration-300 ${
            isInputLocked ? 'cursor-not-allowed' : 'cursor-pointer'
          } ${isSelected(1) ? 'animate-organ-pulse' : ''}`}
        >
          <path
            d="M 202 122 C 212 135, 212 185, 212 248 L 198 248 C 198 185, 198 138, 190 124 Z"
            fill={organs[1].color}
            stroke={isSelected(1) ? '#1E293B' : '#FFFFFF'}
            strokeWidth={isSelected(1) ? 4 : 2.5}
          />
        </g>

        {/* 3. 胃 */}
        <g
          onClick={() => selectOrgan(2)}
          style={{ opacity: getOrganOpacity(2) }}
          filter={isSelected(2) ? 'url(#organGlow)' : undefined}
          className={`transition-opacity duration-300 ${
            isInputLocked ? 'cursor-not-allowed' : 'cursor-pointer'
          } ${isSelected(2) ? 'animate-organ-pulse' : ''}`}
        >
          <path
            d="M 198 244 C 195 256, 178 268, 178 286 C 178 312, 208 326, 240 318 C 268 312, 280 286, 268 262 C 258 244, 232 242, 212 244 Z"
            fill={organs[2].color}
            stroke={isSelected(2) ? '#1E293B' : '#FFFFFF'}
            strokeWidth={isSelected(2) ? 4 : 2.5}
          />
        </g>

        {/* 5. 大肠（置于小肠外围） */}
        <g
          onClick={() => selectOrgan(4)}
          style={{ opacity: getOrganOpacity(4) }}
          filter={isSelected(4) ? 'url(#organGlow)' : undefined}
          className={`transition-opacity duration-300 ${
            isInputLocked ? 'cursor-not-allowed' : 'cursor-pointer'
          } ${isSelected(4) ? 'animate-organ-pulse' : ''}`}
        >
          <path
            d="M 150 436 C 134 436, 128 418, 128 395 L 128 352 C 128 332, 144 322, 168 322 L 254 322 C 278 322, 292 336, 292 356 L 292 414 C 292 438, 272 448, 244 448 L 222 448 L 222 476 L 198 476 L 198 424 L 252 424 C 264 424, 268 418, 268 408 L 268 360 C 268 350, 262 346, 250 346 L 168 346 C 156 346, 152 350, 152 360 L 152 405 C 152 414, 156 418, 164 418 L 164 436 Z"
            fill={organs[4].color}
            stroke={isSelected(4) ? '#1E293B' : '#FFFFFF'}
            strokeWidth={isSelected(4) ? 4 : 2.5}
          />
        </g>

        {/* 4. 小肠（盘曲于中央） */}
        <g
          onClick={() => selectOrgan(3)}
          style={{ opacity: getOrganOpacity(3) }}
          filter={isSelected(3) ? 'url(#organGlow)' : undefined}
          className={`transition-opacity duration-300 ${
            isInputLocked ? 'cursor-not-allowed' : 'cursor-pointer'
          } ${isSelected(3) ? 'animate-organ-pulse' : ''}`}
        >
          <rect
            x="160"
            y="352"
            width="100"
            height="66"
            rx="20"
            fill={organs[3].color}
            stroke={isSelected(3) ? '#1E293B' : '#FFFFFF'}
            strokeWidth={isSelected(3) ? 4 : 2.5}
          />
          <path
            d="M 172 366 Q 190 356, 210 366 T 248 366 M 172 385 Q 190 375, 210 385 T 248 385 M 172 404 Q 190 394, 210 404 T 248 404"
            fill="none"
            stroke="#CCFBF1"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>

        {/* 6. 肛门 */}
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
            y="476"
            width="28"
            height="24"
            rx="10"
            fill={organs[5].color}
            stroke={isSelected(5) ? '#1E293B' : '#FFFFFF'}
            strokeWidth={isSelected(5) ? 4 : 2.5}
          />
        </g>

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
