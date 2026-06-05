import type { CSSProperties, MouseEvent } from "react";
import {
  formulaByKey,
  formulasByTarget,
  quantityDefinitions,
} from "../domain/electricalFormulas";
import type { Translation } from "../i18n";
import type { FormulaKey, QuantityKey } from "../types/electrical";

type Point = {
  x: number;
  y: number;
};

type ChartSection = {
  quantity: QuantityKey;
  startAngle: number;
  endAngle: number;
  outerLabelBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  formulaBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  align: "center" | "left" | "right";
  icon: "bolt" | "wave" | "omega";
};

const polarToCartesian = (
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number,
): Point => {
  const angleInRadians = (angleInDegrees * Math.PI) / 180;

  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
};

const describeDonutSegment = (
  centerX: number,
  centerY: number,
  outerRadius: number,
  innerRadius: number,
  startAngle: number,
  endAngle: number,
) => {
  const outerStart = polarToCartesian(centerX, centerY, outerRadius, startAngle);
  const outerEnd = polarToCartesian(centerX, centerY, outerRadius, endAngle);
  const innerStart = polarToCartesian(centerX, centerY, innerRadius, startAngle);
  const innerEnd = polarToCartesian(centerX, centerY, innerRadius, endAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${innerStart.x} ${innerStart.y}`,
    "Z",
  ].join(" ");
};

const describePieSlice = (
  centerX: number,
  centerY: number,
  radius: number,
  startAngle: number,
  endAngle: number,
) => {
  const start = polarToCartesian(centerX, centerY, radius, startAngle);
  const end = polarToCartesian(centerX, centerY, radius, endAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;

  return [
    `M ${centerX} ${centerY}`,
    `L ${start.x} ${start.y}`,
    `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
};

const chartSections: ChartSection[] = [
  {
    quantity: "power",
    startAngle: -135,
    endAngle: -45,
    outerLabelBox: { x: 250, y: 30, width: 260, height: 162 },
    formulaBox: { x: 274, y: 184, width: 250, height: 132 },
    align: "center",
    icon: "bolt",
  },
  {
    quantity: "voltage",
    startAngle: -45,
    endAngle: 45,
    outerLabelBox: { x: 606, y: 284, width: 132, height: 178 },
    formulaBox: { x: 452, y: 304, width: 212, height: 154 },
    align: "center",
    icon: "wave",
  },
  {
    quantity: "resistance",
    startAngle: 45,
    endAngle: 135,
    outerLabelBox: { x: 250, y: 596, width: 260, height: 140 },
    formulaBox: { x: 274, y: 452, width: 250, height: 132 },
    align: "center",
    icon: "omega",
  },
  {
    quantity: "current",
    startAngle: 135,
    endAngle: 225,
    outerLabelBox: { x: 8, y: 284, width: 154, height: 178 },
    formulaBox: { x: 164, y: 304, width: 170, height: 154 },
    align: "center",
    icon: "wave",
  },
];

const colorWithOpacity = (hex: string, opacity: number) => {
  const normalized = hex.replace("#", "");
  const r = Number.parseInt(normalized.slice(0, 2), 16);
  const g = Number.parseInt(normalized.slice(2, 4), 16);
  const b = Number.parseInt(normalized.slice(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

const renderDecorativeIcon = (icon: ChartSection["icon"], color: string) => {
  if (icon === "omega") {
    return null;
  }

  if (icon === "bolt") {
    return (
      <svg className="chart-decorative-svg" viewBox="0 0 36 36" aria-hidden="true">
        <path
          d="M20.9 3.8 8.9 20.2h9.2l-2.9 12 12.1-17.1h-9.1l2.7-11.3Z"
          fill={color}
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  return (
    <svg className="chart-decorative-svg" viewBox="0 0 70 36" aria-hidden="true">
      <path
        d="M4 24h10c6 0 5-16 11-16s6 26 12 26 5-18 11-18h18"
        fill="none"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="6"
      />
    </svg>
  );
};

type OhmFormulaCircleProps = {
  selectedFormula: FormulaKey | null;
  selectedQuantity: QuantityKey | null;
  t: Translation;
  onFormulaSelect: (formula: FormulaKey) => void;
  onQuantitySelect: (quantity: QuantityKey) => void;
};

export function OhmFormulaCircle({
  selectedFormula,
  selectedQuantity,
  t,
  onFormulaSelect,
  onQuantitySelect,
}: OhmFormulaCircleProps) {
  const center = 380;
  const outerRadius = 360;
  const outerInnerRadius = 255;
  const innerPieRadius = 247;
  const selectedTarget = selectedFormula ? formulaByKey[selectedFormula].target : null;

  const activeQuantity = selectedTarget ?? selectedQuantity;

  const handleFormulaClick = (
    event: MouseEvent<HTMLButtonElement>,
    formulaKey: FormulaKey,
  ) => {
    event.stopPropagation();
    onFormulaSelect(formulaKey);
  };

  return (
    <div className="w-screen overflow-x-auto pb-2 sm:w-full">
      <div className="mx-auto w-[clamp(340px,90vw,760px)] min-w-[340px]">
        <svg
          className="block h-auto w-full"
          viewBox="0 0 760 760"
          role="img"
          aria-label="OHM FORMULA circular chart"
        >
          <defs>
            <filter id="outerRaised" x="-12%" y="-12%" width="124%" height="124%">
              <feDropShadow dx="9" dy="12" stdDeviation="9" floodColor="var(--shadow-chart-dark)" floodOpacity="0.28" />
              <feDropShadow dx="-7" dy="-7" stdDeviation="8" floodColor="var(--shadow-chart-light)" floodOpacity="0.42" />
            </filter>
            <filter id="centerRaised" x="-35%" y="-35%" width="170%" height="170%">
              <feDropShadow dx="7" dy="9" stdDeviation="8" floodColor="var(--shadow-chart-dark)" floodOpacity="0.32" />
              <feDropShadow dx="-7" dy="-7" stdDeviation="8" floodColor="var(--shadow-chart-light)" floodOpacity="0.45" />
            </filter>
            <radialGradient id="centerGradient" cx="34%" cy="28%" r="72%">
              <stop offset="0%" stopColor="var(--color-chart-center-start)" />
              <stop offset="58%" stopColor="var(--color-chart-center-mid)" />
              <stop offset="100%" stopColor="var(--color-chart-center-end)" />
            </radialGradient>
            <radialGradient id="wellGradient" cx="45%" cy="40%" r="70%">
              <stop offset="0%" stopColor="var(--color-chart-well-start)" />
              <stop offset="100%" stopColor="var(--color-chart-well-end)" />
            </radialGradient>
          </defs>

          <circle
            cx={center}
            cy={center}
            r={375}
            fill="var(--color-chart-shell)"
            opacity="0.98"
            filter="url(#outerRaised)"
          />
          <circle
            cx={center}
            cy={center}
            r={268}
            fill="url(#wellGradient)"
            stroke="var(--color-chart-stroke)"
            strokeOpacity="0.92"
            strokeWidth="6"
          />

          {chartSections.map((section) => {
            const quantity = quantityDefinitions[section.quantity];
            const isActive = activeQuantity === section.quantity;

            return (
              <path
                key={`outer-${section.quantity}`}
                d={describeDonutSegment(
                  center,
                  center,
                  outerRadius,
                  outerInnerRadius,
                  section.startAngle,
                  section.endAngle,
                )}
                fill={colorWithOpacity(quantity.color, isActive ? 0.34 : 0.22)}
                stroke={
                  isActive
                    ? colorWithOpacity(quantity.color, 0.7)
                    : "var(--color-chart-stroke)"
                }
                strokeWidth={isActive ? 4 : 6}
                className="chart-path"
                onClick={() => onQuantitySelect(section.quantity)}
              />
            );
          })}

          {chartSections.map((section) => {
            const quantity = quantityDefinitions[section.quantity];
            const isActive = activeQuantity === section.quantity;

            return (
              <path
                key={`inner-${section.quantity}`}
                d={describePieSlice(
                  center,
                  center,
                  innerPieRadius,
                  section.startAngle,
                  section.endAngle,
                )}
                fill={colorWithOpacity(quantity.color, isActive ? 0.2 : 0.13)}
                stroke={
                  isActive
                    ? colorWithOpacity(quantity.color, 0.62)
                    : "var(--color-chart-stroke-soft)"
                }
                strokeWidth={isActive ? 4 : 5}
                className="chart-path inner-chart-path"
                onClick={() => onQuantitySelect(section.quantity)}
              />
            );
          })}

          <circle
            cx={center}
            cy={center}
            r={70}
            fill="url(#centerGradient)"
            stroke="var(--color-chart-center-stroke)"
            strokeWidth="4"
            filter="url(#centerRaised)"
          />

          {chartSections.map((section) => {
            const quantity = quantityDefinitions[section.quantity];
            const copy = t.quantities[section.quantity];

            return (
              <foreignObject
                key={`label-${section.quantity}`}
                x={section.outerLabelBox.x}
                y={section.outerLabelBox.y}
                width={section.outerLabelBox.width}
                height={section.outerLabelBox.height}
                className="overflow-visible"
              >
                <div
                  className={`chart-outer-label chart-outer-label-${section.quantity}`}
                  style={{ "--accent": quantity.color } as CSSProperties}
                >
                  {section.quantity === "power" && renderDecorativeIcon(section.icon, quantity.color)}
                  <span className="chart-symbol">{quantity.symbol}</span>
                  <span className="chart-label">{copy.label}</span>
                  <span className="chart-unit">{copy.unit}</span>
                  {section.quantity !== "power" && renderDecorativeIcon(section.icon, quantity.color)}
                </div>
              </foreignObject>
            );
          })}

          {chartSections.map((section) => {
            const quantity = quantityDefinitions[section.quantity];
            const formulas = formulasByTarget[section.quantity];

            return (
              <foreignObject
                key={`formulas-${section.quantity}`}
                x={section.formulaBox.x}
                y={section.formulaBox.y}
                width={section.formulaBox.width}
                height={section.formulaBox.height}
                className="overflow-visible"
              >
                <div className={`chart-formula-list chart-formula-list-${section.quantity}`}>
                  {formulas.map((formula, index) => {
                    const isSelected = selectedFormula === formula.key;

                    return (
                      <button
                        key={formula.key}
                        type="button"
                        className={`chart-formula-button ${isSelected ? "is-selected" : ""}`}
                        style={{ "--accent": quantity.color } as CSSProperties}
                        onClick={(event) => handleFormulaClick(event, formula.key)}
                      >
                        <span className="chart-number">{index + 1}</span>
                        <span className="chart-expression">{formula.expression}</span>
                      </button>
                    );
                  })}
                </div>
              </foreignObject>
            );
          })}

          <foreignObject x="310" y="318" width="140" height="124">
            <div className="chart-center-label">
              <span>{t.chart.centerTop}</span>
              <span>{t.chart.centerBottom}</span>
              <svg className="chart-center-icon" viewBox="0 0 36 36" aria-hidden="true">
                <path
                  d="M20.8 4.4 11.4 19.5h7.1l-2.1 11.4 9.2-16.5h-6.8l2-10Z"
                  fill="var(--color-chart-icon-muted)"
                />
              </svg>
            </div>
          </foreignObject>
        </svg>
      </div>
    </div>
  );
}
