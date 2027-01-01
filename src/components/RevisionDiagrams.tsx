import React from 'react';
import type { LogicGateKey } from '../data/revisionSheetExam';

/**
 * Clean IEEE/ANSI Logic Gate SVG symbols (NO gate name leaked inside the graphic!).
 */
export const LogicGateSvg: React.FC<{ gate: LogicGateKey; className?: string }> = ({
  gate,
  className = 'w-40 h-20',
}) => {
  const isUnary = gate === 'NOT';
  const hasBubble = gate === 'NOT' || gate === 'NAND' || gate === 'NOR' || gate === 'XNOR';

  return (
    <svg
      viewBox="0 0 180 90"
      className={`${className} text-slate-800 dark:text-cyan-300`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label="Logic gate symbol"
    >
      {/* Input wires & labels */}
      {isUnary ? (
        <>
          <line x1="18" y1="45" x2="55" y2="45" />
          <text x="6" y="50" fill="currentColor" stroke="none" fontSize="14" fontWeight="bold" fontFamily="monospace">
            A
          </text>
        </>
      ) : (
        <>
          <line x1="18" y1="30" x2={gate === 'OR' || gate === 'NOR' || gate === 'XOR' || gate === 'XNOR' ? 58 : 52} y2="30" />
          <line x1="18" y1="60" x2={gate === 'OR' || gate === 'NOR' || gate === 'XOR' || gate === 'XNOR' ? 58 : 52} y2="60" />
          <text x="5" y="35" fill="currentColor" stroke="none" fontSize="14" fontWeight="bold" fontFamily="monospace">
            A
          </text>
          <text x="5" y="65" fill="currentColor" stroke="none" fontSize="14" fontWeight="bold" fontFamily="monospace">
            B
          </text>
        </>
      )}

      {/* Gate Body */}
      {(gate === 'AND' || gate === 'NAND') && (
        <path
          d="M 52 18 L 86 18 A 27 27 0 0 1 86 72 L 52 72 Z"
          className="fill-cyan-500/10"
        />
      )}

      {(gate === 'OR' || gate === 'NOR' || gate === 'XOR' || gate === 'XNOR') && (
        <>
          {(gate === 'XOR' || gate === 'XNOR') && (
            <path d="M 44 18 Q 58 45 44 72" />
          )}
          <path
            d="M 52 18 Q 66 45 52 72 L 76 72 Q 106 72 118 45 Q 106 18 76 18 Z"
            className="fill-cyan-500/10"
          />
        </>
      )}

      {gate === 'NOT' && (
        <polygon points="55,18 55,72 108,45" className="fill-cyan-500/10" />
      )}

      {/* Output inversion bubble */}
      {hasBubble && (
        <circle
          cx={gate === 'NOT' ? 115 : gate === 'NAND' ? 120 : 125}
          cy="45"
          r="6"
          className="fill-white dark:fill-slate-950"
        />
      )}

      {/* Output wire & Y label */}
      <line
        x1={
          gate === 'NOT'
            ? 121
            : gate === 'NAND'
            ? 126
            : gate === 'AND'
            ? 113
            : gate === 'NOR' || gate === 'XNOR'
            ? 131
            : 118
        }
        y1="45"
        x2="158"
        y2="45"
      />
      <text x="163" y="50" fill="currentColor" stroke="none" fontSize="14" fontWeight="bold" fontFamily="monospace">
        Y
      </text>
    </svg>
  );
};

/**
 * Exact SVG Logic Circuit diagrams for Section E Q2 (a), (b), (c).
 */
export const RevisionCircuitSvg: React.FC<{ circuitId: 'a' | 'b' | 'c' }> = ({ circuitId }) => {
  if (circuitId === 'a') {
    // X1 = A + B (OR), X2 = (B·C)' (NAND), Y = X1 · X2 (AND)
    return (
      <svg
        viewBox="0 0 420 185"
        className="w-full max-w-md h-auto text-slate-800 dark:text-cyan-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Inputs A, B, C */}
        <text x="10" y="39" fill="currentColor" stroke="none" fontSize="14" fontWeight="bold" fontFamily="monospace">A</text>
        <text x="10" y="94" fill="currentColor" stroke="none" fontSize="14" fontWeight="bold" fontFamily="monospace">B</text>
        <text x="10" y="149" fill="currentColor" stroke="none" fontSize="14" fontWeight="bold" fontFamily="monospace">C</text>

        {/* Wires from A, B to OR */}
        <line x1="28" y1="34" x2="106" y2="34" />
        <line x1="28" y1="89" x2="62" y2="89" />
        <circle cx="62" cy="89" r="3.5" fill="currentColor" />
        <polyline points="62,89 62,56 106,56" />
        {/* Wire from B, C to NAND */}
        <polyline points="62,89 62,122 100,122" />
        <line x1="28" y1="144" x2="100" y2="144" />

        {/* OR Gate (top) */}
        <path d="M 100 22 Q 114 45 100 68 L 124 68 Q 152 68 164 45 Q 152 22 124 22 Z" className="fill-cyan-500/10" />
        <text x="122" y="49" fill="currentColor" stroke="none" fontSize="10" fontWeight="bold" fontFamily="monospace">OR</text>

        {/* NAND Gate (bottom) */}
        <path d="M 100 110 L 132 110 A 23 23 0 0 1 132 156 L 100 156 Z" className="fill-cyan-500/10" />
        <circle cx="161" cy="133" r="5.5" className="fill-white dark:fill-slate-950" />
        <text x="111" y="137" fill="currentColor" stroke="none" fontSize="10" fontWeight="bold" fontFamily="monospace">NAND</text>

        {/* X1 & X2 wires into final AND */}
        <polyline points="164,45 215,45 215,78 260,78" />
        <text x="176" y="38" fill="#f59e0b" stroke="none" fontSize="13" fontWeight="bold" fontFamily="monospace">X1</text>

        <polyline points="167,133 215,133 215,104 260,104" />
        <text x="176" y="126" fill="#f59e0b" stroke="none" fontSize="13" fontWeight="bold" fontFamily="monospace">X2</text>

        {/* Final AND Gate */}
        <path d="M 260 66 L 296 66 A 25 25 0 0 1 296 116 L 260 116 Z" className="fill-emerald-500/10" />
        <text x="275" y="95" fill="currentColor" stroke="none" fontSize="10" fontWeight="bold" fontFamily="monospace">AND</text>

        {/* Output Y */}
        <line x1="321" y1="91" x2="385" y2="91" />
        <text x="392" y="96" fill="#10b981" stroke="none" fontSize="15" fontWeight="bold" fontFamily="monospace">Y</text>
      </svg>
    );
  }

  if (circuitId === 'b') {
    // X1 = A XOR B, X2 = NOT C, Y = X1 OR X2
    return (
      <svg
        viewBox="0 0 420 185"
        className="w-full max-w-md h-auto text-slate-800 dark:text-cyan-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <text x="10" y="39" fill="currentColor" stroke="none" fontSize="14" fontWeight="bold" fontFamily="monospace">A</text>
        <text x="10" y="69" fill="currentColor" stroke="none" fontSize="14" fontWeight="bold" fontFamily="monospace">B</text>
        <text x="10" y="138" fill="currentColor" stroke="none" fontSize="14" fontWeight="bold" fontFamily="monospace">C</text>

        {/* Wires to XOR */}
        <line x1="28" y1="34" x2="106" y2="34" />
        <line x1="28" y1="64" x2="106" y2="64" />
        {/* Wire to NOT */}
        <line x1="28" y1="133" x2="102" y2="133" />

        {/* XOR Gate */}
        <path d="M 92 22 Q 106 49 92 76" />
        <path d="M 100 22 Q 114 49 100 76 L 124 76 Q 152 76 164 49 Q 152 22 124 22 Z" className="fill-cyan-500/10" />
        <text x="119" y="53" fill="currentColor" stroke="none" fontSize="10" fontWeight="bold" fontFamily="monospace">XOR</text>

        {/* NOT Gate */}
        <polygon points="102,110 102,156 148,133" className="fill-cyan-500/10" />
        <circle cx="154" cy="133" r="5.5" className="fill-white dark:fill-slate-950" />
        <text x="107" y="137" fill="currentColor" stroke="none" fontSize="9" fontWeight="bold" fontFamily="monospace">NOT</text>

        {/* X1 & X2 wires into OR */}
        <polyline points="164,49 215,49 215,78 266,78" />
        <text x="176" y="42" fill="#f59e0b" stroke="none" fontSize="13" fontWeight="bold" fontFamily="monospace">X1</text>

        <polyline points="160,133 215,133 215,104 266,104" />
        <text x="176" y="126" fill="#f59e0b" stroke="none" fontSize="13" fontWeight="bold" fontFamily="monospace">X2</text>

        {/* Final OR Gate */}
        <path d="M 260 66 Q 274 91 260 116 L 284 116 Q 312 116 324 91 Q 312 66 284 66 Z" className="fill-emerald-500/10" />
        <text x="282" y="95" fill="currentColor" stroke="none" fontSize="10" fontWeight="bold" fontFamily="monospace">OR</text>

        {/* Output Y */}
        <line x1="324" y1="91" x2="385" y2="91" />
        <text x="392" y="96" fill="#10b981" stroke="none" fontSize="15" fontWeight="bold" fontFamily="monospace">Y</text>
      </svg>
    );
  }

  // Circuit (c): X1 = A·B (AND), X2 = X1 XOR C (XOR), Y = NOT X2
  return (
    <svg
      viewBox="0 0 430 175"
      className="w-full max-w-md h-auto text-slate-800 dark:text-cyan-300"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <text x="8" y="41" fill="currentColor" stroke="none" fontSize="14" fontWeight="bold" fontFamily="monospace">A</text>
      <text x="8" y="71" fill="currentColor" stroke="none" fontSize="14" fontWeight="bold" fontFamily="monospace">B</text>
      <text x="8" y="132" fill="currentColor" stroke="none" fontSize="14" fontWeight="bold" fontFamily="monospace">C</text>

      {/* Wires A, B to AND */}
      <line x1="26" y1="36" x2="74" y2="36" />
      <line x1="26" y1="66" x2="74" y2="66" />

      {/* AND Gate */}
      <path d="M 74 24 L 106 24 A 27 27 0 0 1 106 78 L 74 78 Z" className="fill-cyan-500/10" />
      <text x="87" y="55" fill="currentColor" stroke="none" fontSize="10" fontWeight="bold" fontFamily="monospace">AND</text>

      {/* X1 wire to XOR */}
      <polyline points="133,51 168,51 168,85 198,85" />
      <text x="142" y="44" fill="#f59e0b" stroke="none" fontSize="13" fontWeight="bold" fontFamily="monospace">X1</text>

      {/* Wire C to XOR */}
      <polyline points="26,127 168,127 168,113 198,113" />

      {/* XOR Gate */}
      <path d="M 185 73 Q 199 99 185 125" />
      <path d="M 193 73 Q 207 99 193 125 L 217 125 Q 245 125 257 99 Q 245 73 217 73 Z" className="fill-cyan-500/10" />
      <text x="212" y="103" fill="currentColor" stroke="none" fontSize="10" fontWeight="bold" fontFamily="monospace">XOR</text>

      {/* X2 wire to NOT */}
      <line x1="257" y1="99" x2="300" y2="99" />
      <text x="268" y="91" fill="#f59e0b" stroke="none" fontSize="13" fontWeight="bold" fontFamily="monospace">X2</text>

      {/* NOT Gate */}
      <polygon points="300,76 300,122 346,99" className="fill-emerald-500/10" />
      <circle cx="352" cy="99" r="5.5" className="fill-white dark:fill-slate-950" />
      <text x="305" y="103" fill="currentColor" stroke="none" fontSize="9" fontWeight="bold" fontFamily="monospace">NOT</text>

      {/* Output Y */}
      <line x1="358" y1="99" x2="396" y2="99" />
      <text x="403" y="104" fill="#10b981" stroke="none" fontSize="15" fontWeight="bold" fontFamily="monospace">Y</text>
    </svg>
  );
};

/**
 * Visual Flowchart solution diagrams for Section H1 (shown upon grading).
 */
export const FlowchartSolutionDiagram: React.FC<{ id: 'rect' | 'max2' | 'evenodd' }> = ({ id }) => {
  if (id === 'rect') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 py-2 ltr-code text-[11px]">
        <span className="px-4 py-1.5 rounded-full border-2 border-emerald-500 bg-emerald-500/15 font-bold">Start</span>
        <span>→</span>
        <span className="px-3 py-1.5 -skew-x-12 border-2 border-cyan-500 bg-cyan-500/15 font-bold">
          <span className="inline-block skew-x-12">Read length, width</span>
        </span>
        <span>→</span>
        <span className="px-3 py-1.5 border-2 border-violet-500 bg-violet-500/15 font-bold">
          perimeter = 2*(L+W)<br />area = L*W
        </span>
        <span>→</span>
        <span className="px-3 py-1.5 -skew-x-12 border-2 border-cyan-500 bg-cyan-500/15 font-bold">
          <span className="inline-block skew-x-12">Print perimeter, area</span>
        </span>
        <span>→</span>
        <span className="px-4 py-1.5 rounded-full border-2 border-rose-500 bg-rose-500/15 font-bold">End</span>
      </div>
    );
  }

  const isMax = id === 'max2';
  const readText = isMax ? 'Read x, y' : 'Read n';
  const condText = isMax ? 'x > y ?' : 'n % 2 == 0 ?';
  const yesText = isMax ? 'Print x' : 'Print EVEN';
  const noText = isMax ? 'Print y' : 'Print ODD';

  return (
    <div className="flex flex-col items-center gap-1.5 py-2 ltr-code text-[11px]">
      <span className="px-4 py-1 rounded-full border-2 border-emerald-500 bg-emerald-500/15 font-bold">Start</span>
      <span>↓</span>
      <span className="px-3 py-1 -skew-x-12 border-2 border-cyan-500 bg-cyan-500/15 font-bold">
        <span className="inline-block skew-x-12">{readText}</span>
      </span>
      <span>↓</span>
      <div className="px-4 py-1.5 border-2 border-amber-500 bg-amber-500/15 font-bold rounded-md rotate-0">
        ◆ {condText}
      </div>
      <div className="grid grid-cols-2 gap-6 w-full max-w-xs text-center pt-1">
        <div className="flex flex-col items-center gap-1">
          <span className="text-emerald-500 font-bold">Yes ↓</span>
          <span className="px-3 py-1 -skew-x-12 border-2 border-cyan-500 bg-cyan-500/15 font-bold">
            <span className="inline-block skew-x-12">{yesText}</span>
          </span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-rose-500 font-bold">No ↓</span>
          <span className="px-3 py-1 -skew-x-12 border-2 border-cyan-500 bg-cyan-500/15 font-bold">
            <span className="inline-block skew-x-12">{noText}</span>
          </span>
        </div>
      </div>
      <span>↓</span>
      <span className="px-4 py-1 rounded-full border-2 border-rose-500 bg-rose-500/15 font-bold">End</span>
    </div>
  );
};
