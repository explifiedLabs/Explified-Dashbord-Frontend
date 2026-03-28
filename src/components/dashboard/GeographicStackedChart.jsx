import React from 'react';
import {
  BRAND_DARK,
  BRAND_DEEP,
  BRAND_LIGHT,
  BRAND_MID,
  BRAND_TINT_1,
  BRAND_TINT_2,
  BRAND_TINT_3,
} from '../../theme/brandColors';

const months = [
  {
    label: 'Oct',
    total: 2988.2,
    segments: [
      { region: 'China', value: 600, color: BRAND_DARK },
      { region: 'UE', value: 500, color: BRAND_DEEP },
      { region: 'USA', value: 700, color: BRAND_MID },
      { region: 'Canada', value: 600, color: BRAND_TINT_3 },
      { region: 'Other', value: 588, color: BRAND_TINT_1 },
    ],
  },
  {
    label: 'Nov',
    total: 1765.09,
    segments: [
      { region: 'China', value: 350, color: BRAND_DARK },
      { region: 'UE', value: 300, color: BRAND_DEEP },
      { region: 'USA', value: 450, color: BRAND_MID },
      { region: 'Canada', value: 350, color: BRAND_TINT_3 },
      { region: 'Other', value: 315, color: BRAND_TINT_2 },
    ],
  },
  {
    label: 'Dec',
    total: 4568.58,
    segments: [
      { region: 'China', value: 900, color: BRAND_DARK },
      { region: 'UE', value: 800, color: BRAND_DEEP },
      { region: 'USA', value: 1200, color: BRAND_MID },
      { region: 'Canada', value: 900, color: BRAND_LIGHT },
      { region: 'Other', value: 768, color: BRAND_TINT_1 },
    ],
  },
];

const regions = [
  { name: 'China', color: BRAND_DARK },
  { name: 'UE', color: BRAND_DEEP },
  { name: 'USA', color: BRAND_MID },
  { name: 'Canada', color: BRAND_LIGHT },
  { name: 'Other', color: BRAND_TINT_2 },
];

export default function GeographicStackedChart() {
  const maxTotal = Math.max(...months.map((m) => m.total));

  const svgWidth = 600;
  const svgHeight = 280;
  const barWidth = 46;
  const barGap = 4;
  const chartHeight = 160;
  const baseY = 230;

  const columnX = [100, 300, 500];

  const getBarData = (month, colX) => {
    const bars = [];
    let currentY = baseY;

    const reversedSegments = [...month.segments].reverse();

    reversedSegments.forEach((seg) => {
      // Visual boost to prevent impossibly tiny capsules using a static min-height pad
      const rawHeight = (seg.value / maxTotal) * chartHeight;
      const height = Math.max(rawHeight, 14);

      bars.push({
        x: colX - barWidth / 2,
        y: currentY - height,
        width: barWidth,
        height,
        centerY: currentY - height / 2,
        color: seg.color,
        region: seg.region,
      });
      currentY = currentY - height - barGap;
    });

    return bars;
  };

  const monthBars = months.map((month, idx) => getBarData(month, columnX[idx]));

  return (
    <div className="rounded-[12px] border border-white/60 bg-white/40 p-5 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px]" style={{ borderLeftColor: `${BRAND_DARK}33` }}>
      <h3 className="mb-4 text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">Revenue by Region</h3>

      <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-auto min-h-[220px] max-w-full drop-shadow-sm" preserveAspectRatio="xMidYMid meet">
        {[0, 1].map((pairIdx) => {
          const bars1 = monthBars[pairIdx];
          const bars2 = monthBars[pairIdx + 1];

          return bars1.map((bar1, segIdx) => {
            const bar2 = bars2[segIdx];

            const x1 = bar1.x + bar1.width;
            const x2 = bar2.x;
            const y1 = bar1.centerY;
            const y2 = bar2.centerY;

            const controlOffset = (x2 - x1) * 0.45;
            const strokeWidth = Math.min(bar1.height, bar2.height) * 0.55;

            return (
              <path
                key={`flow-${pairIdx}-${segIdx}`}
                d={`M ${x1} ${y1} C ${x1 + controlOffset} ${y1}, ${x2 - controlOffset} ${y2}, ${x2} ${y2}`}
                fill="none"
                stroke={bar1.color}
                strokeOpacity={0.35}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
              />
            );
          });
        })}

        {months.map((month, monthIdx) => {
          const bars = monthBars[monthIdx];
          return (
            <g key={month.label}>
              <text
                x={columnX[monthIdx]}
                y={bars[bars.length - 1].y - 10}
                textAnchor="middle"
                className="fill-[#1a1d23] dark:fill-dark-text"
                fontSize="11"
                fontWeight="600"
              >
                ${month.total.toLocaleString()}
              </text>

              {bars.map((bar, idx) => (
                <rect
                  key={`${month.label}-${idx}`}
                  x={bar.x}
                  y={bar.y}
                  width={bar.width}
                  height={bar.height}
                  rx="10"
                  ry="10"
                  fill={bar.color}
                  className="transition-all duration-200 hover:opacity-80"
                />
              ))}

              <text
                x={columnX[monthIdx]}
                y={baseY + 15}
                textAnchor="middle"
                className="fill-[#8a8fa8] dark:fill-dark-muted"
                fontSize="11"
              >
                {month.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
        {regions.map((region) => (
          <span key={region.name} className="flex items-center gap-1.5 text-[11px] text-[#8a8fa8] dark:text-dark-muted">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: region.color }} />
            {region.name}
          </span>
        ))}
      </div>
    </div>
  );
}
