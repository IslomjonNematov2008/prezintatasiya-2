import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Captions,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Video,
} from 'lucide-react';
import { videoLessons } from '../data/mathContent';
import { UIStrings } from '../data/translations';
import { Lang } from '../types/math';
import { MathFormula, RichMathText } from './MathText';

interface VideoSectionProps {
  t: UIStrings;
  lang: Lang;
}

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const VideoSection: React.FC<VideoSectionProps> = ({ t, lang }) => {
  const [selectedId, setSelectedId] = useState<string>(videoLessons[0].id);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1);
  const [showSubtitles, setShowSubtitles] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playerContainerRef = useRef<HTMLDivElement | null>(null);

  const activeLesson =
    videoLessons.find((v) => v.id === selectedId) ?? videoLessons[0];

  const activeChapter = useMemo(() => {
    let found = activeLesson.chapters[0];
    for (const ch of activeLesson.chapters) {
      if (currentTime >= ch.timeSec) {
        found = ch;
      }
    }
    return found;
  }, [activeLesson, currentTime]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;
    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = ((now - last) / 1000) * speed;
      last = now;
      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= activeLesson.durationSec) {
          setIsPlaying(false);
          return activeLesson.durationSec;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, activeLesson.durationSec]);

  // Sync fullscreen state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Draw animated mathematical visualization on HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const progress = currentTime / activeLesson.durationSec;
    const phase = currentTime * 0.85;

    // Dark blackboard studio canvas
    ctx.fillStyle = '#090f1d';
    ctx.fillRect(0, 0, w, h);

    // Subtle coordinate grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
    ctx.lineWidth = 1;
    const step = 36;
    for (let x = step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const ox = w * 0.5;
    const oy = h * 0.58;

    // Axes
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.38)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(36, oy);
    ctx.lineTo(w - 36, oy);
    ctx.moveTo(ox, 28);
    ctx.lineTo(ox, h - 28);
    ctx.stroke();

    const visual = activeChapter.visualType;

    if (visual === 'partial_split') {
      // Plot 1 / ((x+1)(x+2)) on right half and its partial split 1/(x+1) - 1/(x+2)
      const scaleX = 72;
      const scaleY = 170;

      // Sweeping area under curve
      const sweepEnd = Math.min(3.2, 0.4 + progress * 2.8);
      ctx.fillStyle = 'rgba(14, 165, 233, 0.24)';
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      for (let x = 0; x <= sweepEnd; x += 0.04) {
        const y = 1 / ((x + 0.8) * (x + 1.8));
        ctx.lineTo(ox + x * scaleX, oy - y * scaleY);
      }
      ctx.lineTo(ox + sweepEnd * scaleX, oy);
      ctx.closePath();
      ctx.fill();

      // Primary rational curve
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = -0.35; x <= 3.6; x += 0.04) {
        const y = 1 / ((x + 0.8) * (x + 1.8));
        const px = ox + x * scaleX;
        const py = Math.max(30, oy - y * scaleY);
        if (x === -0.35) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Component curve 1/(x+0.8) dashed amber
      ctx.save();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = -0.2; x <= 3.6; x += 0.05) {
        const y = 1 / (x + 0.8);
        const px = ox + x * scaleX;
        const py = Math.max(28, oy - y * scaleY);
        if (x === -0.2) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Vertical moving Riemann scanner
      const scanX = ox + sweepEnd * scaleX;
      const scanY = oy - (1 / ((sweepEnd + 0.8) * (sweepEnd + 1.8))) * scaleY;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(scanX, scanY, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (visual === 'partial_quadratic') {
      // Smooth Lorentzian Type III curve f(x) = 1 / (x^2 + 1) + area accumulation
      const scaleX = 85;
      const scaleY = 175;
      const leftX = -2.2;
      const sweepX = -2.2 + ((Math.sin(phase * 0.7) + 1) * 0.5) * 4.4;

      ctx.fillStyle = 'rgba(14, 165, 233, 0.25)';
      ctx.beginPath();
      ctx.moveTo(ox + leftX * scaleX, oy);
      for (let x = leftX; x <= sweepX; x += 0.04) {
        const y = 1 / (x * x + 1);
        ctx.lineTo(ox + x * scaleX, oy - y * scaleY);
      }
      ctx.lineTo(ox + sweepX * scaleX, oy);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = -3.2; x <= 3.2; x += 0.04) {
        const y = 1 / (x * x + 1);
        const px = ox + x * scaleX;
        const py = oy - y * scaleY;
        if (x === -3.2) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Derivative curve (2x)/(x^2+1)^2 in emerald
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = -3.2; x <= 3.2; x += 0.04) {
        const y = (-1.1 * x) / Math.pow(x * x + 1, 2);
        const px = ox + x * scaleX;
        const py = oy - y * scaleY;
        if (x === -3.2) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const pyDot = oy - (1 / (sweepX * sweepX + 1)) * scaleY;
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(ox + sweepX * scaleX, pyDot, 5.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (visual === 'trig_universal') {
      // Unit circle + secant line from (-1, 0) showing t = tan(x/2)
      const cx = w * 0.34;
      const cy = h * 0.52;
      const r = 104;
      const theta = 0.45 + ((Math.sin(phase * 0.7) + 1) * 0.5) * 1.9;

      // Unit Circle
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      const px = cx + r * Math.cos(theta);
      const py = cy - r * Math.sin(theta);
      const leftPoleX = cx - r;
      const tVal = Math.tan(theta / 2);
      const tAxisY = cy - r * tVal;

      // Secant line from (-1, 0) through (cos x, sin x) to y-axis (0, t)
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(leftPoleX, cy);
      ctx.lineTo(px, py);
      ctx.stroke();

      // Radius vector
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();

      // Points
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(cx, tAxisY, 5, 0, Math.PI * 2);
      ctx.fill();

      // Right-side sine wave synchronized
      const waveStart = w * 0.58;
      const waveWidth = w * 0.34;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(waveStart, cy);
      ctx.lineTo(waveStart + waveWidth, cy);
      ctx.stroke();

      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const u = (i / 80) * Math.PI * 2;
        const wx = waveStart + (i / 80) * waveWidth;
        const wy = cy - Math.sin(u) * 65;
        if (i === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
      ctx.stroke();

      const markerWaveX = waveStart + (theta / (Math.PI * 2)) * waveWidth;
      const markerWaveY = cy - Math.sin(theta) * 65;
      ctx.fillStyle = '#34d399';
      ctx.beginPath();
      ctx.arc(markerWaveX, markerWaveY, 5.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Irrational triangle + quarter circle sqrt(a^2 - x^2)
      const cx = w * 0.34;
      const cy = h * 0.72;
      const r = 148;
      const tAngle = 0.3 + ((Math.sin(phase * 0.65) + 1) * 0.5) * 0.95;

      // Quarter circle arc
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, -Math.PI / 2, 0);
      ctx.stroke();

      const xLeg = r * Math.sin(tAngle);
      const yLeg = r * Math.cos(tAngle);

      // Shaded area from 0 to xLeg
      ctx.fillStyle = 'rgba(14, 165, 233, 0.25)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - r);
      ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + tAngle);
      ctx.lineTo(cx + xLeg, cy);
      ctx.closePath();
      ctx.fill();

      // Right triangle on right side of canvas
      const tx = w * 0.58;
      const ty = h * 0.72;
      const hyp = 155;
      const opp = hyp * Math.sin(tAngle);
      const adj = hyp * Math.cos(tAngle);

      ctx.fillStyle = 'rgba(245, 158, 11, 0.14)';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx + adj, ty);
      ctx.lineTo(tx + adj, ty - opp);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Labels inside canvas
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.fillText('a', tx + adj * 0.42, ty - opp * 0.56);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('x = a·sin(t)', tx + adj + 10, ty - opp * 0.48);
      ctx.fillStyle = '#fbbf24';
      ctx.fillText('√(a² - x²)', tx + adj * 0.26, ty + 20);
    }
  }, [currentTime, activeLesson.durationSec, activeChapter.visualType]);

  const handleSelectLesson = (id: string) => {
    setSelectedId(id);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(parseFloat(e.target.value));
  };

  const handleFullscreen = () => {
    const el = playerContainerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <section
      id="videos"
      className="py-16 lg:py-20 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {t.videos.sectionTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              {t.videos.sectionSubtitle}
            </p>
          </div>
          <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
            <span className="font-mono tabular-nums">{videoLessons.length}</span>{' '}
            {t.videos.lessonCountLabel}
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{activeLesson.instructor}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Video Player Studio */}
          <div
            ref={playerContainerRef}
            className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-white overflow-hidden flex flex-col justify-between"
          >
            {/* Stage Area */}
            <div className="relative aspect-video bg-slate-950 overflow-hidden">
              <canvas
                ref={canvasRef}
                width={800}
                height={450}
                className="w-full h-full object-cover block"
              />

              {/* Top Overlay: Active Chapter & Formula */}
              <div className="absolute top-3 left-3 right-3 flex flex-wrap items-start justify-between gap-3 pointer-events-none">
                <div className="rounded-lg bg-slate-950/80 backdrop-blur-sm border border-slate-800 px-3.5 py-2 max-w-md">
                  <div className="text-[11px] font-mono text-sky-400">
                    {isPlaying ? t.videos.playingLabel : t.videos.pausedLabel} ·{' '}
                    {formatTime(currentTime)} / {formatTime(activeLesson.durationSec)}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                    <RichMathText text={activeChapter.title[lang]} />
                  </div>
                </div>

                <div className="rounded-lg bg-slate-950/85 backdrop-blur-sm border border-slate-800 px-3.5 py-2 text-xs sm:text-sm text-sky-100 max-w-full overflow-x-auto">
                  <MathFormula latex={activeChapter.formulaLatex} />
                </div>
              </div>

              {/* Center Play Button Overlay when Paused */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={() => {
                    if (currentTime >= activeLesson.durationSec) setCurrentTime(0);
                    setIsPlaying(true);
                  }}
                  aria-label="Play video"
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-sky-600/90 hover:bg-sky-500 text-white flex items-center justify-center transition-transform hover:scale-105 cursor-pointer shadow-lg"
                >
                  <Play className="w-7 h-7 ml-0.5" />
                </button>
              )}

              {/* Bottom Subtitle Scrim */}
              {showSubtitles && (
                <div className="absolute bottom-3 left-3 right-3 pointer-events-none flex justify-center">
                  <div className="rounded-lg bg-slate-950/85 backdrop-blur-sm border border-slate-800/90 px-4 py-2 text-center text-xs sm:text-sm text-slate-100 max-w-2xl">
                    <RichMathText text={activeChapter.caption[lang]} />
                  </div>
                </div>
              )}
            </div>

            {/* Scrubber & Controls */}
            <div className="bg-slate-900 border-t border-slate-800 px-4 py-3.5 space-y-3">
              {/* Timeline Slider */}
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tabular-nums text-slate-400 w-11">
                  {formatTime(currentTime)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={activeLesson.durationSec}
                  step={0.2}
                  value={currentTime}
                  onChange={handleScrub}
                  aria-label="Video timeline"
                  className="flex-1 accent-sky-500 cursor-pointer"
                />
                <span className="font-mono text-xs tabular-nums text-slate-400 w-11 text-right">
                  {formatTime(activeLesson.durationSec)}
                </span>
              </div>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (currentTime >= activeLesson.durationSec) setCurrentTime(0);
                      setIsPlaying((p) => !p);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isPlaying ? t.visualizer.pause : 'Play'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentTime((t0) => Math.max(0, t0 - 10))}
                    aria-label="-10s"
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>10s</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setCurrentTime((t0) => Math.min(activeLesson.durationSec, t0 + 10))
                    }
                    aria-label="+10s"
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>10s</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowSubtitles((s) => !s)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      showSubtitles
                        ? 'bg-slate-800 text-sky-300 border border-sky-500/40'
                        : 'bg-slate-800 text-slate-400 border border-transparent'
                    }`}
                  >
                    <Captions className="w-4 h-4" />
                    <span className="hidden sm:inline">
                      {showSubtitles ? t.videos.subtitlesOn : t.videos.subtitlesOff}
                    </span>
                  </button>

                  <select
                    aria-label={t.videos.speedLabel}
                    value={speed}
                    onChange={(e) => setSpeed(parseFloat(e.target.value))}
                    className="px-2.5 py-2 rounded-lg bg-slate-800 text-slate-200 text-xs font-mono border border-slate-700 cursor-pointer"
                  >
                    <option value={0.75}>0.75x</option>
                    <option value={1}>1.0x</option>
                    <option value={1.5}>1.5x</option>
                    <option value={2}>2.0x</option>
                  </select>

                  <button
                    type="button"
                    onClick={handleFullscreen}
                    aria-label="Fullscreen"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Playlist & Chapter Navigator */}
          <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">
                {t.videos.playlistTitle}
              </h3>

              <div className="space-y-2.5">
                {videoLessons.map((lesson, idx) => {
                  const selected = lesson.id === activeLesson.id;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => handleSelectLesson(lesson.id)}
                      className={`w-full text-left rounded-lg p-3.5 border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-sky-50/70 dark:bg-sky-950/40 border-sky-600 dark:border-sky-500'
                          : 'bg-slate-50/70 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 hover:bg-slate-100/70 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
                        <span className="inline-flex items-center gap-1.5">
                          <Video className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                          <span>0{idx + 1}</span>
                        </span>
                        <span className="tabular-nums">{formatTime(lesson.durationSec)}</span>
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                        <RichMathText text={lesson.title[lang]} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Lesson Chapters */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5">
                {t.videos.chaptersTitle}
              </div>
              <div className="space-y-2">
                {activeLesson.chapters.map((ch, cIdx) => {
                  const isCurrent = ch.timeSec === activeChapter.timeSec;
                  return (
                    <button
                      key={cIdx}
                      type="button"
                      onClick={() => {
                        setCurrentTime(ch.timeSec);
                        setIsPlaying(true);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        isCurrent
                          ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold'
                          : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="truncate">
                        <RichMathText text={ch.title[lang]} />
                      </span>
                      <span className="font-mono tabular-nums shrink-0 opacity-80">
                        {formatTime(ch.timeSec)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
