import './ElectricalAnimation.css';

/* Each diagram is broken into "stages" so the step list below it can
   highlight the matching part of the animation via the activeStep prop. */

function stageClass(i, activeStep) {
  return `stage${activeStep === i ? ' stage--active' : ''}`;
}

function CircuitDiagram({ activeStep }) {
  return (
    <svg viewBox="0 0 600 240" className="diagram">
      <g className={stageClass(0, activeStep)}>
        <rect x="40" y="95" width="50" height="50" rx="6" className="node-fill" />
        <text x="65" y="123" className="node-label" textAnchor="middle">🔋</text>
        <text x="65" y="165" className="cap-label" textAnchor="middle">Battery</text>
      </g>
      <path className="wire" d="M90 100 H260" />
      <g className={stageClass(1, activeStep)}>
        <rect x="260" y="88" width="60" height="24" rx="4" className="resistor" />
        <text x="290" y="70" className="cap-label" textAnchor="middle">Resistor</text>
      </g>
      <path className="wire" d="M320 100 H480" />
      <g className={stageClass(2, activeStep)}>
        <circle cx="510" cy="100" r="30" className="node-fill" />
        <text x="510" y="108" className="node-label" textAnchor="middle">💡</text>
        <text x="510" y="150" className="cap-label" textAnchor="middle">Bulb</text>
      </g>
      <path className="wire" d="M510 130 V190 H65 V145" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} r="4" className="electron" style={{ animationDelay: `${i * 0.5}s` }}>
          <animateMotion dur="2s" repeatCount="indefinite" begin={`${i * 0.5}s`}
            path="M90 100 H480 A30 30 0 1 1 480 100.01 V190 H65 V100 Z" />
        </circle>
      ))}
    </svg>
  );
}

function WaveDiagram({ activeStep }) {
  return (
    <svg viewBox="0 0 600 240" className="diagram">
      <line x1="30" y1="120" x2="570" y2="120" className="axis" />
      <path className={`sine ${activeStep === 0 ? 'stage--active' : ''}`}
        d="M30 120 C 80 30, 130 30, 180 120 S 280 210, 330 120 S 430 30, 480 120 S 550 120, 570 120" />
      <g className={stageClass(1, activeStep)}>
        <circle cx="180" cy="120" r="5" className="wave-dot" />
        <text x="180" y="145" className="cap-label" textAnchor="middle">Peak +</text>
      </g>
      <g className={stageClass(2, activeStep)}>
        <circle cx="330" cy="120" r="5" className="wave-dot" />
        <text x="330" y="230" className="cap-label" textAnchor="middle">Peak −</text>
      </g>
      <text x="300" y="30" textAnchor="middle" className="cap-label">One complete cycle = 1/frequency</text>
    </svg>
  );
}

function GenerationChain({ activeStep }) {
  const stops = [
    { x: 60, icon: '🏭', label: 'Generator' },
    { x: 190, icon: '🔺', label: 'Step-Up Transformer' },
    { x: 320, icon: '🗼', label: 'Transmission Line' },
    { x: 450, icon: '🏢', label: 'Substation' },
    { x: 560, icon: '🏠', label: 'Home' },
  ];
  return (
    <svg viewBox="0 0 620 220" className="diagram">
      <path className="wire" d="M60 110 H560" />
      {[0, 1, 2].map((i) => (
        <circle key={i} r="4" className="electron">
          <animateMotion dur="3s" repeatCount="indefinite" begin={`${i}s`} path="M60 110 H560" />
        </circle>
      ))}
      {stops.map((s, i) => (
        <g key={s.label} className={stageClass(i, activeStep)}>
          <circle cx={s.x} cy="110" r="34" className="node-fill" />
          <text x={s.x} y="120" className="node-label" textAnchor="middle">{s.icon}</text>
          <text x={s.x} y="170" className="cap-label" textAnchor="middle">{s.label}</text>
        </g>
      ))}
    </svg>
  );
}

function TransformerDiagram({ activeStep }) {
  return (
    <svg viewBox="0 0 600 240" className="diagram">
      <rect x="270" y="40" width="60" height="160" rx="6" className="core" />
      <g className={stageClass(0, activeStep)}>
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M240 ${55 + i * 32} q30 -14 30 0 q0 14 -30 0`} className="coil primary" />
        ))}
        <text x="200" y="220" className="cap-label" textAnchor="middle">Primary (AC in)</text>
      </g>
      <g className={stageClass(1, activeStep)}>
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx="300" cy={70 + i * 40} r="14" className="field-ring" style={{ animationDelay: `${i * 0.2}s` }} />
        ))}
      </g>
      <g className={stageClass(2, activeStep)}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M360 ${45 + i * 22} q30 -10 30 0 q0 10 -30 0`} className="coil secondary" />
        ))}
        <text x="400" y="220" className="cap-label" textAnchor="middle">Secondary (AC out)</text>
      </g>
    </svg>
  );
}

function MotorDiagram({ activeStep }) {
  return (
    <svg viewBox="0 0 600 240" className="diagram">
      <g className={stageClass(0, activeStep)}>
        <rect x="40" y="95" width="46" height="46" rx="6" className="node-fill" />
        <text x="63" y="122" className="node-label" textAnchor="middle">⚡</text>
        <text x="63" y="165" className="cap-label" textAnchor="middle">Current</text>
      </g>
      <path className="wire" d="M86 118 H190" />
      <g className={stageClass(1, activeStep)}>
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx="230" cy="118" rx={40 + i * 16} ry={26 + i * 10} className="field-ring" style={{ animationDelay: `${i * 0.25}s` }} />
        ))}
        <text x="230" y="185" className="cap-label" textAnchor="middle">Magnetic Field</text>
      </g>
      <g className={`stage ${stageClass(2, activeStep)}`}>
        <g className="rotor-spin" style={{ transformOrigin: '420px 118px' }}>
          <circle cx="420" cy="118" r="48" className="node-fill" />
          <path d="M420 78 V158 M382 118 H458 M394 90 L446 146 M394 146 L446 90" className="rotor-blade" />
        </g>
        <text x="420" y="185" className="cap-label" textAnchor="middle">Rotor Spins</text>
      </g>
    </svg>
  );
}

function InductionDiagram({ activeStep }) {
  return (
    <svg viewBox="0 0 600 240" className="diagram">
      <g className={stageClass(0, activeStep)}>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M120 ${140 - i * 6} q120 -${20 + i * 4} 240 0`} className="flux-line" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
        <text x="240" y="60" className="cap-label" textAnchor="middle">Moving Magnetic Field</text>
      </g>
      <g className={stageClass(1, activeStep)}>
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M420 ${60 + i * 24} q26 -12 26 0 q0 12 -26 0`} className="coil secondary" />
        ))}
        <text x="440" y="200" className="cap-label" textAnchor="middle">Coil (Induced EMF)</text>
      </g>
      {[0, 1].map((i) => (
        <circle key={i} r="4" className="electron">
          <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${i * 1.2}s`} path="M420 60 V180" />
        </circle>
      ))}
    </svg>
  );
}

function DiodeDiagram({ activeStep }) {
  const forward = activeStep !== 1;
  return (
    <svg viewBox="0 0 600 240" className="diagram">
      <path className="wire" d="M60 120 H240" />
      <g>
        <path d="M240 90 L240 150 L300 120 Z" className={forward ? 'diode-body diode-on' : 'diode-body diode-off'} />
        <line x1="300" y1="90" x2="300" y2="150" className={forward ? 'diode-band diode-on' : 'diode-band diode-off'} strokeWidth="6" />
      </g>
      <path className="wire" d="M300 120 H480" />
      {forward
        ? [0, 1, 2].map((i) => (
            <circle key={i} r="4" className="electron">
              <animateMotion dur="1.6s" repeatCount="indefinite" begin={`${i * 0.4}s`} path="M60 120 H480" />
            </circle>
          ))
        : <text x="270" y="190" className="cap-label blocked" textAnchor="middle">✕ Current Blocked (Reverse Bias)</text>}
      {forward && <text x="270" y="190" className="cap-label" textAnchor="middle">✓ Current Flows (Forward Bias)</text>}
    </svg>
  );
}

function CapacitorDiagram({ activeStep }) {
  const charging = activeStep !== 1;
  return (
    <svg viewBox="0 0 600 240" className="diagram">
      <path className="wire" d="M60 120 H240" />
      <rect x="240" y="60" width="10" height="120" className="cap-plate" />
      <rect x="290" y="60" width="10" height="120" className="cap-plate" />
      <rect x="252" y={charging ? 70 : 178} width="36" height={charging ? 100 : 2} className="cap-fill" />
      <path className="wire" d="M300 120 H480" />
      <text x="270" y="210" className="cap-label" textAnchor="middle">{charging ? 'Charging' : 'Discharging'}</text>
      {[0, 1].map((i) => (
        <circle key={i} r="4" className="electron">
          <animateMotion dur="1.8s" repeatCount="indefinite" begin={`${i * 0.5}s`}
            path={charging ? 'M60 120 H235' : 'M305 120 H480'} />
        </circle>
      ))}
    </svg>
  );
}

function InductorDiagram({ activeStep }) {
  const building = activeStep !== 1;
  return (
    <svg viewBox="0 0 600 240" className="diagram">
      <path className="wire" d="M60 120 H210" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${210 + i * 24} 90 q12 30 24 0`} className="coil primary" />
      ))}
      <path className="wire" d="M330 120 H480" />
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx="270" cy="120" rx={30 + i * 18} ry={16 + i * 8}
          className={`field-ring ${building ? '' : 'field-collapse'}`} style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
      <text x="270" y="205" className="cap-label" textAnchor="middle">{building ? 'Magnetic Field Building' : 'Field Collapsing'}</text>
    </svg>
  );
}

function FuseDiagram({ activeStep }) {
  const tripped = activeStep >= 2;
  return (
    <svg viewBox="0 0 600 240" className="diagram">
      <path className="wire" d="M60 120 H240" />
      <g className={stageClass(0, activeStep)}>
        <rect x="240" y="100" width="120" height="40" rx="8" className="fuse-body" />
        <path d={tripped ? 'M250 120 L285 105 L300 130 L360 120' : 'M250 120 H360'} className={tripped ? 'fuse-wire fuse-broken' : 'fuse-wire'} />
      </g>
      <path className={`wire ${tripped ? 'wire-dead' : ''}`} d="M360 120 H480" />
      <text x="300" y="180" className="cap-label" textAnchor="middle">
        {tripped ? '✕ Fuse melted — circuit open' : activeStep === 1 ? 'Overload heats the element' : 'Normal current flow'}
      </text>
      {!tripped && [0, 1, 2].map((i) => (
        <circle key={i} r="4" className="electron">
          <animateMotion dur="1.4s" repeatCount="indefinite" begin={`${i * 0.35}s`} path="M60 120 H480" />
        </circle>
      ))}
    </svg>
  );
}

function McbDiagram({ activeStep }) {
  const tripped = activeStep >= 2;
  return (
    <svg viewBox="0 0 600 240" className="diagram">
      <path className="wire" d="M60 120 H220" />
      <g>
        <rect x="220" y="70" width="100" height="100" rx="10" className="mcb-body" />
        <line x1="270" y1="100" x2={tripped ? '250' : '270'} y2={tripped ? '150' : '140'} className={tripped ? 'mcb-lever tripped' : 'mcb-lever'} strokeWidth="8" />
        <circle cx="270" cy="100" r="6" className="mcb-pivot" />
      </g>
      <path className={`wire ${tripped ? 'wire-dead' : ''}`} d="M320 120 H480" />
      <text x="270" y="205" className="cap-label" textAnchor="middle">
        {tripped ? '✕ Tripped — circuit interrupted' : activeStep === 1 ? 'Overload current rising' : 'Normal load current'}
      </text>
      {!tripped && [0, 1, 2].map((i) => (
        <circle key={i} r="4" className="electron">
          <animateMotion dur="1.4s" repeatCount="indefinite" begin={`${i * 0.35}s`} path="M60 120 H480" />
        </circle>
      ))}
    </svg>
  );
}

function EarthingDiagram({ activeStep }) {
  const faulted = activeStep >= 1;
  return (
    <svg viewBox="0 0 600 240" className="diagram">
      <g className={stageClass(0, activeStep)}>
        <rect x="40" y="60" width="70" height="90" rx="8" className="node-fill" />
        <text x="75" y="112" className="node-label" textAnchor="middle">🧯</text>
        <text x="75" y="170" className="cap-label" textAnchor="middle">Appliance Body</text>
      </g>
      <path className={faulted ? 'wire fault-flow' : 'wire'} d="M110 100 H260" />
      <g className={stageClass(1, activeStep)}>
        <rect x="260" y="80" width="70" height="40" rx="6" className="mcb-body" />
        <text x="295" y="106" className="node-label" textAnchor="middle">🛡️</text>
        <text x="295" y="150" className="cap-label" textAnchor="middle">RCCB/Earth Fault Device</text>
      </g>
      <path className={faulted ? 'wire fault-flow' : 'wire'} d="M330 100 H460" />
      <g className={stageClass(2, activeStep)}>
        <path d="M460 60 V150 M440 150 H480 M448 165 H472 M455 178 H465" className="earth-symbol" />
        <text x="460" y="205" className="cap-label" textAnchor="middle">Earth</text>
      </g>
      {faulted && [0, 1].map((i) => (
        <circle key={i} r="4" className="electron fault-dot">
          <animateMotion dur="1.2s" repeatCount="indefinite" begin={`${i * 0.3}s`} path="M110 100 H460" />
        </circle>
      ))}
    </svg>
  );
}

function PulseDiagram({ activeStep }) {
  /* Generic default: a small network of nodes with traveling pulses —
     used for concept topics that don't need a specialised mechanism diagram. */
  const nodes = [
    { x: 90, y: 120 }, { x: 230, y: 70 }, { x: 230, y: 170 },
    { x: 370, y: 120 }, { x: 510, y: 120 },
  ];
  const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]];
  return (
    <svg viewBox="0 0 600 240" className="diagram">
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} className="wire" />
      ))}
      {edges.map(([a, b], i) => (
        <circle key={i} r="4" className="electron">
          <animateMotion dur="2.2s" repeatCount="indefinite" begin={`${i * 0.3}s`}
            path={`M${nodes[a].x} ${nodes[a].y} L${nodes[b].x} ${nodes[b].y}`} />
        </circle>
      ))}
      {nodes.map((n, i) => (
        <g key={i} className={stageClass(i, activeStep)}>
          <circle cx={n.x} cy={n.y} r="22" className="node-fill" />
          <text x={n.x} y={n.y + 6} className="node-label" textAnchor="middle">⚡</text>
        </g>
      ))}
    </svg>
  );
}

const REGISTRY = {
  circuit: CircuitDiagram,
  wave: WaveDiagram,
  'generation-chain': GenerationChain,
  transformer: TransformerDiagram,
  motor: MotorDiagram,
  induction: InductionDiagram,
  diode: DiodeDiagram,
  capacitor: CapacitorDiagram,
  inductor: InductorDiagram,
  fuse: FuseDiagram,
  mcb: McbDiagram,
  earthing: EarthingDiagram,
  pulse: PulseDiagram,
};

export default function ElectricalAnimation({ type, activeStep = -1 }) {
  const Comp = REGISTRY[type] || PulseDiagram;
  return (
    <div className="diagram-canvas">
      <Comp activeStep={activeStep} />
    </div>
  );
}
