'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon, type IconName } from './Icons';
import { PRICING, calculatePrice, formatRupees } from '@/lib/pricing';

export const DEMO_STEPS: { title: string; caption: string; icon: IconName }[] = [
  { title: 'Scan the QR', caption: 'Point your phone camera at the MPRNT QR at the shop or station. No app to install.', icon: 'qr' },
  { title: 'Upload', caption: 'Add up to 10 PDFs or photos at once, up to 25 MB each. Files are sent in the background.', icon: 'upload' },
  { title: 'Arrange', caption: 'Set the print order by dragging, or print two photos as one ID card on one sheet.', icon: 'sliders' },
  { title: 'Preview', caption: 'See every page before you choose settings. If something is wrong, go back and fix it.', icon: 'paper' },
  { title: 'Choose settings', caption: 'Paper, colour, copies, page range and sides. Only what this location\'s printer can do is offered.', icon: 'sliders' },
  { title: 'Review', caption: 'The kiosk confirms your price. Check the order and total. Nothing changes after payment.', icon: 'check' },
  { title: 'Pay', caption: 'Pay by UPI, card or wallet. Your order is sent to the printer only once payment succeeds.', icon: 'wallet' },
  { title: 'Track & collect', caption: 'Watch the job go from queued to printing to ready, then collect your prints from the output tray.', icon: 'printer' },
];

// Shared demo order, so Settings and Review always agree.
const DEMO_PAGES = 12;
export const DEMO_TOTAL = formatRupees(calculatePrice({ pages: DEMO_PAGES, color: false, copies: 1 }));
const BW = formatRupees(PRICING.bwPerPage);
const COLOR = formatRupees(PRICING.colorPerPage);

const ORDER = [
  ['Paper', 'A4 plain'],
  ['Colour', 'B&W'],
  ['Copies', '1'],
  ['Page range', `All (${DEMO_PAGES})`],
  ['Orientation', 'Portrait'],
  ['Sides', 'Single'],
] as const;

function Segmented({ label, options, active = 0 }: { label: string; options: string[]; active?: number }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[10px] text-text-muted">{label}</span>
      <div className="flex p-0.5 rounded-md bg-surface-secondary border border-border">
        {options.map((o, i) => (
          <span
            key={o}
            className={`px-1.5 py-0.5 rounded text-[9px] font-semibold ${i === active ? 'bg-primary text-white' : 'text-text-muted'}`}
          >
            {o}
          </span>
        ))}
      </div>
    </div>
  );
}

const STEP_MS = 3400;

function Screen({ step }: { step: number }) {
  switch (step) {
    case 0:
      return (
        <div className="h-full flex flex-col">
          <div className="text-[10px] font-semibold text-text-muted text-center mb-2">Camera</div>
          <div className="relative flex-1 rounded-xl bg-[#101512] overflow-hidden flex items-center justify-center">
            <div className="relative w-28 h-28 bg-white rounded-md p-2">
              <QrGlyph />
              <div className="absolute inset-x-1 top-1 h-[calc(100%-8px)] pointer-events-none">
                <div className="animate-scan h-0.5 bg-primary-light shadow-[0_0_12px_rgb(var(--color-primary-light))]" />
              </div>
            </div>
            {['top-3 left-3 border-t-2 border-l-2', 'top-3 right-3 border-t-2 border-r-2', 'bottom-3 left-3 border-b-2 border-l-2', 'bottom-3 right-3 border-b-2 border-r-2'].map((c) => (
              <span key={c} className={`absolute w-5 h-5 border-white/80 rounded-sm ${c}`} />
            ))}
          </div>
          <div className="mt-2 text-center text-[10px] text-text-muted">Secure session · Station M001</div>
        </div>
      );
    case 1:
      return (
        <div className="h-full flex flex-col gap-2">
          <div className="text-xs font-bold text-text">Upload documents</div>
          <div className="rounded-xl border-2 border-dashed border-primary/40 bg-primary/5 flex flex-col items-center justify-center py-3">
            <Icon name="upload" className="w-5 h-5 text-primary" />
            <div className="text-[10px] text-text-muted mt-1">Add more files · up to 10</div>
          </div>
          <div className="text-[10px] font-semibold text-text-muted">2 files added · {DEMO_PAGES} pages in total</div>
          {[
            ['Assignment_final.pdf', '9 pages · 1.8 MB'],
            ['Lab_report.pdf', '3 pages · 0.6 MB'],
          ].map(([name, meta]) => (
            <div key={name} className="rounded-xl bg-surface-secondary border border-border p-2 flex items-center gap-2">
              <div className="w-7 h-9 rounded bg-error/15 text-error text-[8px] font-black flex items-center justify-center">PDF</div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-semibold text-text truncate">{name}</div>
                <div className="text-[9px] text-text-muted">{meta}</div>
              </div>
              <Icon name="check" className="w-4 h-4 text-success" />
            </div>
          ))}
          <div className="mt-auto rounded-lg bg-primary text-white text-[11px] font-bold text-center py-2.5">Continue</div>
        </div>
      );
    case 2:
      return (
        <div className="h-full flex flex-col gap-2">
          <div className="text-xs font-bold text-text">Arrange</div>
          {['Assignment_final.pdf', 'Lab_report.pdf'].map((name, i) => (
            <div key={name} className="flex items-center gap-2 rounded-lg bg-surface-secondary border border-border px-2 py-2">
              <span className="text-[9px] font-black text-text-muted w-3">{i + 1}</span>
              <span className="flex-1 min-w-0 text-[10px] font-semibold text-text truncate">{name}</span>
              <span className="text-[10px] text-text-muted">⋮⋮</span>
            </div>
          ))}
          <div className="mt-1 rounded-xl border border-primary/30 bg-primary/5 p-2.5">
            <div className="text-[10px] font-bold text-text">Two photos. Is this an ID card?</div>
            <div className="text-[9px] text-text-muted mt-0.5">Front and back on one sheet, at true card size.</div>
            <div className="mt-2 inline-flex rounded-md bg-primary text-white text-[9px] font-bold px-2 py-1">Print as ID card</div>
          </div>
          <div className="mt-auto rounded-lg bg-primary text-white text-[11px] font-bold text-center py-2.5">Preview your print</div>
        </div>
      );
    case 3:
      return (
        <div className="h-full flex flex-col gap-2">
          <div className="text-xs font-bold text-text">Preview · {DEMO_PAGES} pages</div>
          <div className="grid grid-cols-3 gap-1.5">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="rounded-md bg-white border border-border p-1.5 aspect-[3/4] flex flex-col gap-1">
                <div className="h-0.5 bg-border rounded" />
                <div className="h-0.5 bg-border rounded w-3/4" />
                <div className="h-0.5 bg-border rounded w-5/6" />
                <div className="mt-auto text-[7px] text-text-muted text-right">{i + 1}</div>
              </div>
            ))}
          </div>
          <div className="text-[9px] text-text-muted text-center">+ {DEMO_PAGES - 6} more pages</div>
          <div className="mt-auto rounded-lg bg-primary text-white text-[11px] font-bold text-center py-2.5">Choose settings</div>
        </div>
      );
    case 4:
      return (
        <div className="h-full flex flex-col gap-2">
          <div className="text-xs font-bold text-text">Print settings</div>
          <div className="flex flex-wrap gap-1">
            {['A4 plain', 'A4 glossy', 'A3 plain'].map((p, i) => (
              <span
                key={p}
                className={`rounded-md px-1.5 py-1 text-[9px] font-semibold border ${i === 0 ? 'border-2 border-primary bg-primary/10 text-text' : 'border-border text-text-muted'}`}
              >
                {p}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            <div className="rounded-lg border-2 border-primary bg-primary/10 px-2 py-1.5 flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-text flex-shrink-0" />
              <span>
                <span className="block text-[10px] font-semibold text-text leading-tight">B&amp;W</span>
                <span className="block text-[9px] text-text-muted">{BW} / page</span>
              </span>
            </div>
          </div>
          <div className="text-[9px] text-text-muted">Colour is not on this paper at this location.</div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] text-text-muted">Copies</span>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md border border-border text-text-muted text-[11px] flex items-center justify-center">-</span>
              <span className="text-[11px] font-bold text-text w-3 text-center">1</span>
              <span className="w-5 h-5 rounded-md border border-border text-text text-[11px] flex items-center justify-center">+</span>
            </div>
          </div>
          <Segmented label="Page range" options={['All (12)', 'Custom']} />
          <Segmented label="Orientation" options={['Portrait', 'Landscape']} />
          <Segmented label="Sides" options={['Single']} />
          <div className="mt-auto flex items-center justify-between rounded-lg bg-primary/10 px-2.5 py-2">
            <span>
              <span className="block text-[9px] text-text-muted">Estimated cost</span>
              <span className="block text-[9px] text-text-muted">{DEMO_PAGES} pages · {BW}/page</span>
            </span>
            <span className="text-sm font-black text-primary">{DEMO_TOTAL}</span>
          </div>
        </div>
      );
    case 5:
      return (
        <div className="h-full flex flex-col gap-2">
          <div className="text-xs font-bold text-text">Review &amp; confirm</div>
          <div className="rounded-lg bg-surface-secondary border border-border px-2.5 py-1.5">
            <div className="flex items-center justify-between mb-0.5">
              <span className="text-[10px] font-bold text-text">Print settings</span>
              <span className="text-[9px] font-semibold text-primary">Change</span>
            </div>
            {ORDER.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between py-[3px] border-t border-border/60 first-of-type:border-t-0">
                <span className="text-[9px] text-text-muted">{k}</span>
                <span className="text-[9px] font-semibold text-text">{v}</span>
              </div>
            ))}
          </div>
          <div className="rounded-lg bg-primary/10 px-2.5 py-1.5">
            <div className="text-[9px] font-semibold text-success">✓ Price confirmed by the kiosk</div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-text">Total</span>
              <span className="text-sm font-black text-primary">{DEMO_TOTAL}</span>
            </div>
          </div>
          <div className="mt-auto rounded-lg bg-primary text-white text-[11px] font-bold text-center py-2.5 flex items-center justify-center gap-1.5">
            Proceed to payment · {DEMO_TOTAL} <Icon name="arrow" className="w-3.5 h-3.5" />
          </div>
        </div>
      );
    case 6:
      return (
        <div className="h-full flex flex-col gap-2">
          <div className="text-xs font-bold text-text">Pay {DEMO_TOTAL}</div>
          {[
            ['UPI', 'GPay · PhonePe · Paytm', true],
            ['Card', 'Debit / credit', false],
            ['Wallet', 'Saved wallets', false],
          ].map(([k, v, on]) => (
            <div
              key={k as string}
              className={`flex items-center gap-2 rounded-lg px-2.5 py-2 border ${on ? 'border-primary bg-primary/10' : 'border-border bg-surface-secondary'}`}
            >
              <span className={`w-3 h-3 rounded-full border-2 ${on ? 'border-primary bg-primary' : 'border-border'}`} />
              <div>
                <div className="text-[11px] font-semibold text-text">{k}</div>
                <div className="text-[9px] text-text-muted">{v}</div>
              </div>
            </div>
          ))}
          <div className="mt-auto rounded-lg bg-primary text-white text-[11px] font-bold text-center py-2.5 flex items-center justify-center gap-1.5">
            <Icon name="shield" className="w-3.5 h-3.5" /> Pay securely
          </div>
        </div>
      );
    case 7:
      return (
        <div className="h-full flex flex-col">
          <div className="text-xs font-bold text-text text-center">Your job</div>
          <div className="mt-3 flex flex-col items-center">
            <div className="relative w-20 h-16">
              <div className="absolute inset-x-2 top-0 h-5 rounded-t-md bg-border" />
              <div className="absolute inset-x-0 top-4 h-8 rounded-lg bg-text/80" />
              <div className="absolute left-4 right-4 top-9 h-9 overflow-hidden">
                <div className="animate-paper h-full rounded-sm bg-white border border-border shadow-sm p-1 space-y-1">
                  <div className="h-0.5 bg-border rounded" />
                  <div className="h-0.5 bg-border rounded w-3/4" />
                </div>
              </div>
            </div>
            <div className="mt-3 text-xs font-bold text-text">Printing your document</div>
            <div className="text-[10px] text-text-muted">{DEMO_PAGES} pages · 1 copy</div>
          </div>
          <div className="mt-4 space-y-1.5">
            {['Paid', 'Queued', 'Preparing', 'Printing', 'Ready'].map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <span className={`w-4 h-4 rounded-full text-[8px] font-bold flex items-center justify-center ${i < 3 ? 'bg-primary text-white' : i === 3 ? 'bg-primary/20 text-primary ring-2 ring-primary/40' : 'bg-border text-text-muted'}`}>
                  {i < 3 ? '✓' : i + 1}
                </span>
                <span className={`text-[10px] ${i <= 3 ? 'font-semibold text-text' : 'text-text-muted'}`}>{label}</span>
              </div>
            ))}
          </div>
          <div className="mt-auto inline-flex items-center justify-center gap-1 text-[10px] font-semibold text-success">
            <Icon name="trash" className="w-3 h-3" /> File deleted after printing
          </div>
        </div>
      );
    default:
      return null;
  }
}

export function QrGlyph({ className = 'w-full h-full' }: { className?: string }) {
  // Deterministic pseudo-QR so server and client render the same markup.
  const cells = Array.from({ length: 121 }, (_, i) => {
    const x = i % 11;
    const y = Math.floor(i / 11);
    const finder = (cx: number, cy: number) => x >= cx && x < cx + 3 && y >= cy && y < cy + 3;
    if (finder(0, 0) || finder(8, 0) || finder(0, 8)) return true;
    return (x * 7 + y * 13 + x * y) % 5 < 2;
  });
  return (
    <svg viewBox="0 0 11 11" className={className} shapeRendering="crispEdges" aria-hidden="true">
      {cells.map((on, i) => (on ? <rect key={i} x={i % 11} y={Math.floor(i / 11)} width="1" height="1" fill="#111" /> : null))}
    </svg>
  );
}

interface PhoneDemoProps {
  withSteps?: boolean;
  className?: string;
}

// An auto-playing, pausable product walkthrough - the site's "video".
export function PhoneDemo({ withSteps = false, className = '' }: PhoneDemoProps) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [onScreen, setOnScreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !onScreen) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      progressRef.current += (now - last) / STEP_MS;
      last = now;
      if (progressRef.current >= 1) {
        progressRef.current = 0;
        setStep((s) => (s + 1) % DEMO_STEPS.length);
      }
      setProgress(progressRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, onScreen]);

  const goTo = (i: number) => {
    setStep(i);
    progressRef.current = 0;
    setProgress(0);
  };

  const phone = (
    <div className="relative mx-auto w-[244px] sm:w-[260px]">
      <div className="absolute -inset-8 bg-primary/20 blur-3xl rounded-full" aria-hidden="true" />
      <div className="relative rounded-[2.4rem] bg-[#1b1f1c] p-2.5 shadow-2xl shadow-primary/20 ring-1 ring-white/10">
        <div className="relative rounded-[1.9rem] bg-surface overflow-hidden h-[480px] sm:h-[500px] flex flex-col">
          <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[10px] font-semibold text-text">
            <span>9:41</span>
            <span className="w-16 h-4 rounded-full bg-[#1b1f1c] absolute left-1/2 -translate-x-1/2 top-2" />
            <span className="flex gap-1 items-center">
              <Icon name="wifi" className="w-3 h-3" />
            </span>
          </div>
          <div className="px-4 pt-2 pb-2 flex items-center gap-1.5 border-b border-border/60">
            <span className="w-5 h-5 rounded-md bg-primary text-white flex items-center justify-center">
              <Icon name="printer" className="w-3 h-3" />
            </span>
            <span className="text-[11px] font-bold text-text">MPRNT</span>
            <span className="ml-auto text-[9px] text-text-muted">Step {step + 1}/{DEMO_STEPS.length}</span>
          </div>
          <div key={step} className="animate-screen flex-1 p-4">
            <Screen step={step} />
          </div>
          <div className="flex gap-1 px-4 pb-4">
            {DEMO_STEPS.map((_, i) => (
              <div key={i} className="h-1 flex-1 rounded-full bg-border overflow-hidden">
                <div
                  className="h-full bg-primary origin-left"
                  style={{ transform: `scaleX(${i < step ? 1 : i === step ? progress : 0})` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-surface border border-border shadow-lg px-3.5 py-1.5 text-xs font-semibold text-text hover:border-primary/50 transition-colors"
        aria-label={playing ? 'Pause walkthrough' : 'Play walkthrough'}
      >
        <Icon name={playing ? 'pause' : 'play'} className="w-3 h-3 text-primary" />
        {playing ? 'Pause' : 'Play'} demo
      </button>
    </div>
  );

  if (!withSteps) {
    return (
      <div ref={rootRef} className={className}>
        {phone}
      </div>
    );
  }

  const active = DEMO_STEPS[step];
  const next = () => goTo((step + 1) % DEMO_STEPS.length);
  const prev = () => goTo((step - 1 + DEMO_STEPS.length) % DEMO_STEPS.length);

  // One compact layout at every width: a step strip on top, then the phone beside the
  // active step's text (stacked on small screens). Nothing grows with the step count.
  return (
    <div ref={rootRef} className={`flex flex-col gap-6 ${className}`}>
      <ol className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible" aria-label="Walkthrough steps">
        {DEMO_STEPS.map((s, i) => {
          const isActive = i === step;
          return (
            <li key={s.title} className="shrink-0">
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-current={isActive ? 'step' : undefined}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  isActive ? 'border-primary bg-primary text-white' : 'border-border bg-surface text-text-muted hover:text-text'
                }`}
              >
                <span className="font-black tabular-nums">{i + 1}</span>
                {s.title}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
            Step {step + 1} of {DEMO_STEPS.length}
          </div>
          <div className="mt-3 flex items-center justify-center gap-3 lg:justify-start">
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-white">
              <Icon name={active.icon} className="h-5 w-5" />
            </span>
            <h3 className="text-2xl font-extrabold text-text">{active.title}</h3>
          </div>
          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-text-muted lg:mx-0">{active.caption}</p>

          <div className="mt-5 h-1 overflow-hidden rounded-full bg-border max-w-md mx-auto lg:mx-0" aria-hidden="true">
            <div className="h-full origin-left bg-primary" style={{ transform: `scaleX(${progress})` }} />
          </div>

          <div className="mt-5 flex items-center justify-center gap-3 lg:justify-start">
            <button
              type="button"
              onClick={prev}
              className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-text hover:border-primary/50"
            >
              ← Previous
            </button>
            <button
              type="button"
              onClick={next}
              className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
            >
              Next →
            </button>
          </div>
        </div>
        <div className="order-1 flex justify-center lg:order-2">{phone}</div>
      </div>
    </div>
  );
}
