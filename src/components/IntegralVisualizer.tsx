import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { UIStrings } from '../data/translations';
import { TopicCategory } from '../types/math';
import { MathFormula } from './MathText';

interface IntegralVisualizerProps {
  t: UIStrings;
}

export const IntegralVisualizer: React.FC<IntegralVisualizerProps> = ({ t }) => {
  const [mode, setMode] = useState<TopicCategory>('partial');
  const [paramA, setParamA] = useState<number>(2.0);
  const [upperB, setUpperB] = useState<number>(2.4);
  const [animating, setAnimating] = useState<boolean>(false);

  const boundsConfig = useMemo(() => {
    if (mode === 'partial') {
      return { aMin: 1.0, aMax: 4.0, aStep: 0.2, bMin: 0.4, bMax: 4.0, bStep: 0.1 };
    }
    if (mode === 'trig') {
      return { aMin: 1.6, aMax: 4.0, aStep: 0.2, bMin: 0.4, bMax: 3.0, bStep: 0.1 };
    }
    const maxB = Math.max(0.5, Number((paramA - 0.15).toFixed(2)));
    return { aMin: 2.0, aMax: 4.5, aStep: 0.25, bMin: 0.3, bMax: maxB, bStep: 0.05 };
  }, [mode, paramA]);

  // Keep upperB valid when mode or paramA changes
  useEffect(() => {
    if (upperB > boundsConfig.bMax) {
      setUpperB(boundsConfig.bMax);
    } else if (upperB < boundsConfig.bMin) {
      setUpperB(boundsConfig.bMin);
    }
  }, [boundsConfig, upperB]);

  useEffect(() => {
    if (!animating) return;
    const timer = window.setInterval(() => {
      setUpperB((prev) => {
        const next = prev + boundsConfig.bStep * 0.65;
        if (next >= boundsConfig.bMax) {
          return boundsConfig.bMin;
        }
        return Number(next.toFixed(2));
      });
    }, 60);
    return () => window.clearInterval(timer);
  }, [animating, boundsConfig]);

  const handleModeChange = (nextMode: TopicCategory) => {
    setAnimating(false);
    setMode(nextMode);
    if (nextMode === 'partial') {
      setParamA(2.0);
      setUpperB(2.4);
    } else if (nextMode === 'trig') {
      setParamA(2.0);
      setUpperB(2.2);
    } else {
      setParamA(3.5);
      setUpperB(2.4);
    }
  };

  const handleReset = () => {
    setAnimating(false);
    handleModeChange(mode);
  };

  // Evaluate f(x) and exact integral
  const mathData = useMemo(() => {
    const a = paramA;
    const b = Math.min(upperB, boundsConfig.bMax);

    let evalFn: (x: number) => number;
    let auxFn: ((x: number) => number) | null = null;
    let exactArea = 0;
    let xMax = 4.5;
    let yMax = 2.0;
    let formulaLatex = '';
    let antiderivativeLatex = '';
    let substitutionLatex = '';

    if (mode === 'partial') {
      evalFn = (x) => a / ((x + 1) * (x + 1 + a));
      auxFn = (x) => 1 / (x + 1);
      exactArea = Math.log(((b + 1) * (1 + a)) / (b + 1 + a));
      xMax = 4.2;
      yMax = 1.25;
      formulaLatex = `\\int_0^{${b.toFixed(1)}} \\frac{${a.toFixed(1)}}{(x+1)(x+${(1 + a).toFixed(1)})}\\,dx = ${exactArea.toFixed(4)}`;
      antiderivativeLatex = `\\ln|x+1| - \\ln|x+${(1 + a).toFixed(1)}|`;
      substitutionLatex = `\\frac{${a.toFixed(1)}}{(x+1)(x+${(1 + a).toFixed(1)})} = \\frac{1}{x+1} - \\frac{1}{x+${(1 + a).toFixed(1)}}`;
    } else if (mode === 'trig') {
      evalFn = (x) => 1 / (a + Math.cos(x));
      exactArea =
        (2 / Math.sqrt(a * a - 1)) *
        Math.atan(Math.sqrt((a - 1) / (a + 1)) * Math.tan(b / 2));
      xMax = 3.2;
      yMax = 1.6;
      const tVal = Math.tan(b / 2);
      formulaLatex = `\\int_0^{${b.toFixed(1)}} \\frac{dx}{${a.toFixed(1)} + \\cos x} = ${exactArea.toFixed(4)}`;
      antiderivativeLatex = `\\frac{2}{\\sqrt{a^2-1}}\\arctan\\left(\\sqrt{\\frac{a-1}{a+1}}\\tan\\frac{x}{2}\\right)`;
      substitutionLatex = `t = \\tan\\frac{${b.toFixed(1)}}{2} \\approx ${tVal.toFixed(3)},\\quad \\cos x = \\frac{1-t^2}{1+t^2}`;
    } else {
      evalFn = (x) => (x <= a ? Math.sqrt(Math.max(0, a * a - x * x)) : 0);
      exactArea =
        0.5 * b * Math.sqrt(Math.max(0, a * a - b * b)) +
        0.5 * a * a * Math.asin(Math.min(1, b / a));
      xMax = 4.8;
      yMax = 4.8;
      const thetaDeg = ((Math.asin(Math.min(1, b / a)) * 180) / Math.PI).toFixed(1);
      formulaLatex = `\\int_0^{${b.toFixed(2)}} \\sqrt{${a.toFixed(2)}^2 - x^2}\\,dx = ${exactArea.toFixed(4)}`;
      antiderivativeLatex = `\\frac{x}{2}\\sqrt{a^2-x^2} + \\frac{a^2}{2}\\arcsin\\frac{x}{a}`;
      substitutionLatex = `x = ${a.toFixed(2)}\\sin t,\\quad t \\approx ${thetaDeg}^\\circ`;
    }

    // Build SVG coordinates
    const width = 640;
    const height = 340;
    const padL = 48;
    const padR = 24;
    const padT = 24;
    const padB = 40;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    const toSvgX = (x: number) => padL + (x / xMax) * plotW;
    const toSvgY = (y: number) => padT + plotH - Math.min(1.15, Math.max(0, y / yMax)) * plotH;

    const samples = 120;
    const curvePoints: string[] = [];
    const auxPoints: string[] = [];
    const areaPoints: string[] = [];

    const maxPlotX = mode === 'irrational' ? a : xMax;
    for (let i = 0; i <= samples; i++) {
      const x = (i / samples) * maxPlotX;
      const y = evalFn(x);
      curvePoints.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(1)} ${toSvgY(y).toFixed(1)}`);
      if (auxFn) {
        auxPoints.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(1)} ${toSvgY(auxFn(x)).toFixed(1)}`);
      }
    }

    const areaSamples = 80;
    areaPoints.push(`M ${toSvgX(0).toFixed(1)} ${toSvgY(0).toFixed(1)}`);
    for (let i = 0; i <= areaSamples; i++) {
      const x = (i / areaSamples) * b;
      const y = evalFn(x);
      areaPoints.push(`L ${toSvgX(x).toFixed(1)} ${toSvgY(y).toFixed(1)}`);
    }
    areaPoints.push(`L ${toSvgX(b).toFixed(1)} ${toSvgY(0).toFixed(1)} Z`);

    const bxSvg = toSvgX(b);
    const bySvg = toSvgY(evalFn(b));

    return {
      width,
      height,
      padL,
      padT,
      plotW,
      plotH,
      xMax,
      yMax,
      toSvgX,
      toSvgY,
      curvePath: curvePoints.join(' '),
      auxPath: auxPoints.join(' '),
      areaPath: areaPoints.join(' '),
      bxSvg,
      bySvg,
      exactArea,
      formulaLatex,
      antiderivativeLatex,
      substitutionLatex,
      bVal: b,
    };
  }, [mode, paramA, upperB, boundsConfig.bMax]);

  const modeTabs: { id: TopicCategory; label: string }[] = [
    { id: 'partial', label: t.visualizer.modePartial },
    { id: 'trig', label: t.visualizer.modeTrig },
    { id: 'irrational', label: t.visualizer.modeIrrational },
  ];

  return (
    <section
      id="visualizer"
      className="py-16 lg:py-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {t.visualizer.sectionTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              {t.visualizer.sectionSubtitle}
            </p>
          </div>

          {/* Mode Selector Tabs */}
          <div className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 self-start">
            {modeTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleModeChange(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === tab.id
                    ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Two-Zone Sandbox Layout (Left: 65% Stage, Right: 35% Controls) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Zone: Interactive Coordinate Stage */}
          <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 sm:p-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-200/80 dark:border-slate-800/80">
              <div className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 overflow-x-auto">
                <MathFormula latex={mathData.formulaLatex} />
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-sky-600 dark:bg-sky-400 inline-block" />
                  {t.visualizer.legendCurve}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-2.5 bg-sky-500/25 border border-sky-600/40 inline-block rounded-[2px]" />
                  {t.visualizer.legendArea}
                </span>
                {mode === 'partial' && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 border-t border-dashed border-amber-500 inline-block" />
                    1/(x+1)
                  </span>
                )}
              </div>
            </div>

            <div className="w-full overflow-hidden rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 sm:p-3 math-grid-bg">
              <svg
                viewBox={`0 0 ${mathData.width} ${mathData.height}`}
                className="w-full h-auto block"
                role="img"
                aria-label="Live definite integral coordinate plot"
              >
                <defs>
                  <linearGradient id="labAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0284c7" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#0284c7" stopOpacity="0.06" />
                  </linearGradient>
                </defs>

                {/* Grid Lines */}
                {[0, 1, 2, 3, 4].map((tick) => {
                  if (tick > mathData.xMax) return null;
                  const xPos = mathData.toSvgX(tick);
                  return (
                    <g key={`vx-${tick}`}>
                      <line
                        x1={xPos}
                        y1={mathData.padT}
                        x2={xPos}
                        y2={mathData.padT + mathData.plotH}
                        className="stroke-slate-200 dark:stroke-slate-800"
                        strokeWidth="1"
                      />
                      <text
                        x={xPos}
                        y={mathData.padT + mathData.plotH + 18}
                        textAnchor="middle"
                        className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                {/* Axes */}
                <line
                  x1={mathData.padL}
                  y1={mathData.toSvgY(0)}
                  x2={mathData.padL + mathData.plotW}
                  y2={mathData.toSvgY(0)}
                  className="stroke-slate-400 dark:stroke-slate-600"
                  strokeWidth="1.5"
                />
                <line
                  x1={mathData.padL}
                  y1={mathData.padT}
                  x2={mathData.padL}
                  y2={mathData.padT + mathData.plotH}
                  className="stroke-slate-400 dark:stroke-slate-600"
                  strokeWidth="1.5"
                />

                {/* Shaded Definite Integral Area */}
                <path d={mathData.areaPath} fill="url(#labAreaGrad)" />

                {/* Auxiliary Decomposition Curve (Partial Fractions mode) */}
                {mode === 'partial' && mathData.auxPath && (
                  <path
                    d={mathData.auxPath}
                    fill="none"
                    className="stroke-amber-500 dark:stroke-amber-400"
                    strokeWidth="1.75"
                    strokeDasharray="5 4"
                  />
                )}

                {/* Primary Function Curve */}
                <path
                  d={mathData.curvePath}
                  fill="none"
                  className="stroke-sky-600 dark:stroke-sky-400"
                  strokeWidth="2.75"
                  strokeLinecap="round"
                />

                {/* Upper Bound Vertical Marker */}
                <line
                  x1={mathData.bxSvg}
                  y1={mathData.bySvg}
                  x2={mathData.bxSvg}
                  y2={mathData.toSvgY(0)}
                  className="stroke-sky-700 dark:stroke-sky-300"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <circle
                  cx={mathData.bxSvg}
                  cy={mathData.bySvg}
                  r="5"
                  className="fill-sky-600 dark:fill-sky-400 stroke-white dark:stroke-slate-900"
                  strokeWidth="2"
                />
                <text
                  x={mathData.bxSvg}
                  y={mathData.toSvgY(0) + 31}
                  textAnchor="middle"
                  className="fill-sky-700 dark:fill-sky-300 text-[12px] font-mono font-semibold"
                >
                  b={mathData.bVal.toFixed(1)}
                </text>

                {/* Live Right-Triangle Inset for Irrational Mode */}
                {mode === 'irrational' && (
                  <g transform="translate(455, 30)">
                    <rect
                      x="0"
                      y="0"
                      width="154"
                      height="112"
                      rx="8"
                      className="fill-slate-50/95 dark:fill-slate-950/95 stroke-slate-200 dark:stroke-slate-700"
                      strokeWidth="1"
                    />
                    <polygon
                      points="22,86 122,86 122,28"
                      className="fill-sky-500/15 stroke-sky-600 dark:stroke-sky-400"
                      strokeWidth="1.8"
                    />
                    <rect
                      x="113"
                      y="77"
                      width="9"
                      height="9"
                      fill="none"
                      className="stroke-slate-500"
                      strokeWidth="1"
                    />
                    <text x="64" y="49" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono">
                      a={paramA.toFixed(1)}
                    </text>
                    <text x="126" y="61" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">
                      x
                    </text>
                    <text x="45" y="100" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono">
                      √(a²-x²)
                    </text>
                    <text x="38" y="80" className="fill-amber-600 dark:fill-amber-400 text-[10px] font-mono">
                      t
                    </text>
                  </g>
                )}
              </svg>
            </div>
          </div>

          {/* Right Zone: Controls & Mathematical Readout */}
          <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 sm:p-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              {/* Slider 1: Parameter a */}
              <div>
                <div className="flex items-center justify-between text-sm font-medium mb-2">
                  <label htmlFor="slider-a" className="text-slate-700 dark:text-slate-300">
                    {t.visualizer.paramA}
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
                    {paramA.toFixed(2)}
                  </span>
                </div>
                <input
                  id="slider-a"
                  type="range"
                  min={boundsConfig.aMin}
                  max={boundsConfig.aMax}
                  step={boundsConfig.aStep}
                  value={paramA}
                  onChange={(e) => setParamA(parseFloat(e.target.value))}
                  className="w-full accent-sky-700 dark:accent-sky-400 cursor-pointer"
                />
              </div>

              {/* Slider 2: Upper Limit b */}
              <div>
                <div className="flex items-center justify-between text-sm font-medium mb-2">
                  <label htmlFor="slider-b" className="text-slate-700 dark:text-slate-300">
                    {t.visualizer.paramUpper}
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-sky-700 dark:text-sky-300">
                    {mathData.bVal.toFixed(2)}
                  </span>
                </div>
                <input
                  id="slider-b"
                  type="range"
                  min={boundsConfig.bMin}
                  max={boundsConfig.bMax}
                  step={boundsConfig.bStep}
                  value={mathData.bVal}
                  onChange={(e) => {
                    setAnimating(false);
                    setUpperB(parseFloat(e.target.value));
                  }}
                  className="w-full accent-sky-700 dark:accent-sky-400 cursor-pointer"
                />
              </div>

              {/* Playback Controls */}
              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setAnimating((prev) => !prev)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  {animating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{animating ? t.visualizer.pause : t.visualizer.play}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.visualizer.reset}</span>
                </button>
              </div>
            </div>

            {/* Live Mathematical Readouts */}
            <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.visualizer.areaLabel}
                </div>
                <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-sky-700 dark:text-sky-400">
                  {mathData.exactArea.toFixed(5)}
                </div>
              </div>

              <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                  {t.visualizer.substitutionLabel}
                </div>
                <div className="text-xs sm:text-sm text-slate-900 dark:text-slate-100 overflow-x-auto">
                  <MathFormula latex={mathData.substitutionLatex} />
                </div>
              </div>

              <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                  {t.visualizer.antiderivativeLabel}
                </div>
                <div className="text-xs sm:text-sm text-slate-900 dark:text-slate-100 overflow-x-auto">
                  <MathFormula latex={mathData.antiderivativeLatex} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
