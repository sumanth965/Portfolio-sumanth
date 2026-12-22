import React, { useCallback, useEffect, useRef, useState } from 'react';

const TOUR_PROFILE = {
  name: 'Sumanth',
  role: 'Full Stack Developer · MERN Specialist',
  contactHref: '#contact',
};

const IDLE_TIMEOUT_MS = 8000;
const YAWN_DURATION_MS = 900;
const CONFETTI_DURATION_MS = 2600;
const DESKTOP_BREAKPOINT_PX = 768;

const TOUR_PROJECTS = [
  {
    id: 'semaphore-2026',
    name: 'Semaphore 2026',
    summary: 'Official 3D-animated frontend web experience for NMAMIT’s national-level IT & cultural fest.',
    accent: '#22d3ee',
    prop: 'rocket',
  },
  {
    id: 'swar-music-player',
    name: 'Swar Music Player',
    summary: 'Responsive web music player featuring smooth audio playback controls and track navigation.',
    accent: '#ec4899',
    prop: 'headphones',
  },
  {
    id: 'emergency-sos',
    name: 'Emergency SOS & Safety App',
    summary: 'Personal safety mobile app built to trigger rapid SOS alerts and instant emergency access.',
    accent: '#ef4444',
    prop: 'siren',
  },
  {
    id: 'animation-showcase',
    name: 'Interactive Animation Showcase',
    summary: 'Motion-UI playground exploring smooth choreography, visual transitions, and dynamic effects.',
    accent: '#8b5cf6',
    prop: 'sparkle',
  },
  {
    id: 'ai-hand-rehab',
    name: 'AI Hand Rehabilitation System',
    summary: 'Computer-vision tool using MediaPipe and OpenCV to track hand exercises and recovery progress.',
    accent: '#14b8a6',
    prop: 'visor',
  },
  {
    id: 'online-art-auction',
    name: 'Online Art Auction',
    summary: 'MERN-stack auction platform connecting artists, buyers, artworks, and live bidding workflows.',
    accent: '#a855f7',
    prop: 'beret',
  },
  {
    id: 'student-productivity',
    name: 'Smart Student Productivity System',
    summary: 'Full-stack academic planner for organizing tasks, schedules, and coursework deadlines.',
    accent: '#22c55e',
    prop: 'glasses',
  },
  {
    id: 'leave-management',
    name: 'Employee Leave Management System',
    summary: 'Role-based leave workflow app with approval tracking, sessions, and MySQL persistence.',
    accent: '#0ea5e9',
    prop: 'tie',
  },
  {
    id: 'mern-excel-analytics',
    name: 'MERN Excel Analytics',
    summary: 'Data analytics app that converts uploaded Excel spreadsheets into interactive charts and tables.',
    accent: '#3b9eff',
    prop: 'chart',
  },
  {
    id: 'foodify',
    name: 'Foodify',
    summary: 'Full-stack food ordering platform with JWT auth, cart management, live tracking, and admin controls.',
    accent: '#f97316',
    prop: 'chef',
  },
];

// Fixed sticker coordinates along the lower body rim so stickers never cover eyes or mouth.
const STICKER_SLOTS = [
  { x: 31, y: 103, rot: -14 },
  { x: 37, y: 114, rot: -8 },
  { x: 47, y: 123, rot: -4 },
  { x: 59, y: 128, rot: -2 },
  { x: 73, y: 130, rot: 0 },
  { x: 87, y: 130, rot: 2 },
  { x: 101, y: 128, rot: 4 },
  { x: 113, y: 123, rot: 6 },
  { x: 123, y: 114, rot: 10 },
  { x: 129, y: 103, rot: 14 },
];

const CONFETTI_PIECES = [
  { id: 1, x: '8%', color: '#fbbf24', delay: '0ms', drift: '-18px', rot: '220deg' },
  { id: 2, x: '16%', color: '#22d3ee', delay: '80ms', drift: '14px', rot: '-190deg' },
  { id: 3, x: '24%', color: '#a855f7', delay: '40ms', drift: '-12px', rot: '260deg' },
  { id: 4, x: '33%', color: '#22c55e', delay: '120ms', drift: '20px', rot: '-240deg' },
  { id: 5, x: '42%', color: '#ec4899', delay: '20ms', drift: '-22px', rot: '180deg' },
  { id: 6, x: '51%', color: '#3b9eff', delay: '100ms', drift: '16px', rot: '-210deg' },
  { id: 7, x: '60%', color: '#fbbf24', delay: '60ms', drift: '-14px', rot: '240deg' },
  { id: 8, x: '69%', color: '#22d3ee', delay: '140ms', drift: '22px', rot: '-170deg' },
  { id: 9, x: '78%', color: '#f97316', delay: '30ms', drift: '-16px', rot: '200deg' },
  { id: 10, x: '86%', color: '#a855f7', delay: '90ms', drift: '12px', rot: '-250deg' },
  { id: 11, x: '93%', color: '#22c55e', delay: '50ms', drift: '-10px', rot: '190deg' },
];

function getInitialReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Renders the single active SVG prop matching the selected project's real theme.
 */
function ProjectPropSvg({ prop }) {
  switch (prop) {
    case 'rocket': // Semaphore 2026 (3D Web / Rocket)
      return (
        <g transform="translate(80, 14)">
          <path d="M0 -13 C6 -6, 7 3, 5 10 L-5 10 C-7 3, -6 -6, 0 -13 Z" fill="#f8fafc" stroke="#22d3ee" strokeWidth="1.6" />
          <path d="M-5 4 L-11 11 L-4 10 Z" fill="#22d3ee" />
          <path d="M5 4 L11 11 L4 10 Z" fill="#22d3ee" />
          <circle cx="0" cy="-2" r="2.6" fill="#060d1a" stroke="#38bdf8" strokeWidth="1" />
        </g>
      );
    case 'headphones': // Swar Music Player
      return (
        <g>
          <path d="M26 70 C27 32, 133 32, 134 70" fill="none" stroke="#ec4899" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="17" y="59" width="12" height="24" rx="6" fill="#060d1a" stroke="#ec4899" strokeWidth="2" />
          <rect x="131" y="59" width="12" height="24" rx="6" fill="#060d1a" stroke="#ec4899" strokeWidth="2" />
        </g>
      );
    case 'siren': // Emergency SOS & Safety App
      return (
        <g transform="translate(80, 16)">
          <rect x="-11" y="4" width="22" height="6" rx="2.5" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.2" />
          <path d="M-8 4 L-6 -7 C-5 -10, 5 -10, 6 -7 L8 4 Z" fill="#ef4444" stroke="#fecaca" strokeWidth="1.2" />
          <line x1="-15" y1="-4" x2="-11" y2="-2" stroke="#fca5a5" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="15" y1="-4" x2="11" y2="-2" stroke="#fca5a5" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );
    case 'sparkle': // Interactive Animation Showcase
      return (
        <g transform="translate(80, 14)">
          <path d="M0 -13 L3 -3 L13 0 L3 3 L0 13 L-3 3 L-13 0 L-3 -3 Z" fill="#c4b5fd" stroke="#8b5cf6" strokeWidth="1.5" />
          <circle cx="-15" cy="4" r="2.2" fill="#22d3ee" />
          <circle cx="15" cy="4" r="2.2" fill="#fde047" />
        </g>
      );
    case 'visor': // AI Hand Rehabilitation System (Computer Vision / OpenCV)
      return (
        <g>
          <rect x="81" y="52" width="37" height="36" rx="10" fill="rgba(20, 184, 166, 0.22)" stroke="#14b8a6" strokeWidth="2.2" />
          <path d="M87 59 H93 M107 59 H113 M87 81 H93 M107 81 H113" stroke="#5eead4" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="118" y1="68" x2="133" y2="62" stroke="#14b8a6" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    case 'beret': // Online Art Auction
      return (
        <g transform="translate(78, 22) rotate(-8)">
          <path d="M-28 5 C-26 -10, 26 -12, 30 4 C16 9, -14 9, -28 5 Z" fill="#a855f7" stroke="#e9d5ff" strokeWidth="1.5" />
          <path d="M0 -7 L3 -13" stroke="#f5d0fe" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case 'glasses': // Smart Student Productivity System
      return (
        <g>
          <rect x="42" y="54" width="35" height="32" rx="9" fill="rgba(34, 197, 94, 0.1)" stroke="#22c55e" strokeWidth="2.4" />
          <rect x="83" y="54" width="35" height="32" rx="9" fill="rgba(34, 197, 94, 0.1)" stroke="#22c55e" strokeWidth="2.4" />
          <line x1="77" y1="68" x2="83" y2="68" stroke="#22c55e" strokeWidth="2.4" />
        </g>
      );
    case 'tie': // Employee Leave Management System
      return (
        <g transform="translate(80, 114)">
          <polygon points="-5,0 5,0 3,6 -3,6" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1" />
          <polygon points="-3,6 3,6 6,18 0,24 -6,18" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.1" />
        </g>
      );
    case 'chart': // MERN Excel Analytics
      return (
        <g transform="translate(80, 18)">
          <rect x="-14" y="-8" width="28" height="17" rx="4" fill="#060d1a" stroke="#3b9eff" strokeWidth="1.5" />
          <rect x="-9" y="0" width="4" height="6" rx="1" fill="#38bdf8" />
          <rect x="-2" y="-4" width="4" height="10" rx="1" fill="#22d3ee" />
          <rect x="5" y="-2" width="4" height="8" rx="1" fill="#a855f7" />
        </g>
      );
    case 'chef': // Foodify
      return (
        <g transform="translate(80, 18)">
          <path d="M-16 6 C-22 1, -18 -10, -8 -9 C-5 -16, 5 -16, 8 -9 C18 -10, 22 1, 16 6 Z" fill="#f8fafc" stroke="#f97316" strokeWidth="1.6" />
          <rect x="-15" y="4" width="30" height="6" rx="2" fill="#fed7aa" stroke="#f97316" strokeWidth="1.4" />
        </g>
      );
    default:
      return null;
  }
}

/**
 * Renders a tiny badge sticker for each visited project along the blob's lower rim.
 */
function ProjectSticker({ project, slot }) {
  return (
    <g transform={`translate(${slot.x}, ${slot.y}) rotate(${slot.rot})`}>
      <circle cx="0" cy="0" r="5.6" fill="#060d1a" stroke={project.accent} strokeWidth="1.5" />
      <circle cx="0" cy="0" r="2.2" fill={project.accent} />
    </g>
  );
}

/**
 * Mango-yellow SVG mascot styled to match the portfolio's cyber-glass dark theme.
 */
function MangoBlobMascot({
  svgRef,
  mood,
  activeProp,
  tickedProjects,
  eyeOffset,
  reacting,
  sleepState,
  reducedMotion,
  onWake,
}) {
  const isComplete = mood === 'complete';
  const isYawning = sleepState === 'yawning';
  const isDozing = sleepState === 'dozing';
  const isAsleepOrYawning = isYawning || isDozing;

  const mascotClasses = [
    'blob-mascot-wrap',
    !reducedMotion ? 'blob-drop-in' : '',
    reacting && !reducedMotion ? 'blob-react' : '',
    isDozing && !reducedMotion ? 'blob-doze-breathe' : '',
    !reacting && !isDozing && !reducedMotion ? 'blob-float' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      onClick={onWake}
      aria-label={isDozing ? 'Wake up the blob tour guide' : 'Blob tour guide mascot'}
      className={`${mascotClasses} bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 rounded-full`}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 160 160"
        className="w-24 h-24 sm:w-28 sm:h-28 overflow-visible select-none block"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="blobMangoGrad" cx="38%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="32%" stopColor="#fbbf24" />
            <stop offset="76%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </radialGradient>

          <linearGradient id="blobCyberRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#3b9eff" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="blobGlassSheen" x1="15%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.58" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="blobAuraGrad" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#22d3ee" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#060d1a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient portfolio aura */}
        <circle cx="80" cy="84" r="70" fill="url(#blobAuraGrad)" />

        {/* Cyber HUD orbit ring */}
        <ellipse
          cx="80"
          cy="86"
          rx="66"
          ry="58"
          fill="none"
          stroke="url(#blobCyberRim)"
          strokeWidth="1.25"
          strokeDasharray="10 8 3 8"
          opacity={isComplete ? '0.85' : '0.45'}
          className={!reducedMotion ? 'blob-hud-orbit' : ''}
        />
        <circle cx="22" cy="54" r="3" fill="#22d3ee" opacity="0.85" />
        <circle cx="138" cy="112" r="2.5" fill="#a855f7" opacity="0.85" />

        {/* Ground shadow */}
        <ellipse cx="80" cy="144" rx="40" ry="7" fill="#020617" opacity="0.55" />

        {/* Organic mango-yellow blob silhouette */}
        <path
          d="M80 22 C110 21, 134 40, 137 71 C140 103, 126 131, 82 134 C38 136, 21 112, 23 76 C25 43, 49 23, 80 22 Z"
          fill="url(#blobMangoGrad)"
          stroke="url(#blobCyberRim)"
          strokeWidth="2.5"
        />

        {/* Glassy top-left sheen */}
        <path
          d="M44 43 C58 29, 86 27, 104 37 C91 45, 62 50, 42 66 C39 58, 40 49, 44 43 Z"
          fill="url(#blobGlassSheen)"
        />

        {/* Subtle cheek accents */}
        <ellipse cx="43" cy="92" rx="7" ry="4" fill="#fb7185" opacity="0.4" />
        <ellipse cx="117" cy="92" rx="7" ry="4" fill="#fb7185" opacity="0.4" />

        {/* Stickers collected from opened projects */}
        {tickedProjects.map((project, idx) => {
          const slot = STICKER_SLOTS[idx];
          if (!slot) return null;
          return <ProjectSticker key={project.id} project={project} slot={slot} />;
        })}

        {/* Eyes */}
        {isAsleepOrYawning ? (
          <g>
            {/* Sleepy curved closed eyes */}
            <path
              d="M48 74 Q60 82 72 74"
              fill="none"
              stroke="#060d1a"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M88 74 Q100 82 112 74"
              fill="none"
              stroke="#060d1a"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </g>
        ) : (
          <g className={!reducedMotion && !isComplete ? 'blob-eyes-blink' : ''}>
            <ellipse
              cx="60"
              cy="72"
              rx="15"
              ry="17"
              fill="#f8fafc"
              stroke="#060d1a"
              strokeWidth="2.5"
            />
            <ellipse
              cx="100"
              cy="72"
              rx="15"
              ry="17"
              fill="#f8fafc"
              stroke="#060d1a"
              strokeWidth="2.5"
            />

            {/* Pointer-tracking pupils */}
            <g transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}>
              <circle cx="60" cy="72" r="8.4" fill="#060d1a" />
              <circle cx="100" cy="72" r="8.4" fill="#060d1a" />
              <circle
                cx="60"
                cy="72"
                r="6.7"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.2"
                opacity="0.72"
              />
              <circle
                cx="100"
                cy="72"
                r="6.7"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.2"
                opacity="0.72"
              />
              <circle cx="63.5" cy="67.8" r="3.1" fill="#ffffff" />
              <circle cx="103.5" cy="67.8" r="3.1" fill="#ffffff" />
              <circle cx="56.5" cy="76" r="1.4" fill="#22d3ee" />
              <circle cx="96.5" cy="76" r="1.4" fill="#22d3ee" />
            </g>
          </g>
        )}

        {/* Mouth expression */}
        {isYawning ? (
          <ellipse
            cx="80"
            cy="102"
            rx="8"
            ry="10"
            fill="#060d1a"
            stroke="#fb7185"
            strokeWidth="1.5"
          />
        ) : isDozing ? (
          <path
            d="M75 101 Q80 104 85 101"
            fill="none"
            stroke="#060d1a"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        ) : isComplete ? (
          <path
            d="M66 98 Q80 115 94 98 Z"
            fill="#060d1a"
            stroke="#060d1a"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        ) : reacting ? (
          <ellipse cx="80" cy="102" rx="7" ry="6" fill="#060d1a" />
        ) : (
          <path
            d="M69 99 Q80 109 91 99"
            fill="none"
            stroke="#060d1a"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        )}

        {/* Single active project prop (newest replaces previous) */}
        {activeProp && <ProjectPropSvg prop={activeProp} />}

        {/* Floating Zzz while dozing */}
        {isDozing && (
          <g className={!reducedMotion ? 'blob-zzz-float' : ''} fill="#38bdf8" fontFamily="monospace" fontWeight="800">
            <text x="122" y="42" fontSize="11" opacity="0.75">z</text>
            <text x="131" y="30" fontSize="14" opacity="0.9">z</text>
            <text x="142" y="17" fontSize="17">Z</text>
          </g>
        )}

        {/* Celebration sparkles at all 10 */}
        {isComplete && !isAsleepOrYawning && (
          <g fill="#22d3ee">
            <path d="M25 28 L27 34 L33 36 L27 38 L25 44 L23 38 L17 36 L23 34 Z" />
            <path d="M136 24 L138 29 L143 31 L138 33 L136 38 L134 33 L129 31 L134 29 Z" fill="#fde047" />
          </g>
        )}
      </svg>
    </button>
  );
}

/**
 * Active tour body; unmounts cleanly when skipped so all timers and listeners are removed.
 */
function BlobTourStage({
  tickedIds,
  activeProject,
  hasCelebrated,
  reducedMotion,
  onSelectProject,
  onMarkCelebrated,
  onReset,
  onSkip,
}) {
  const tourRef = useRef(null);
  const hopStageRef = useRef(null);
  const blobSvgRef = useRef(null);
  const boxRefs = useRef({});

  const reactTimeoutRef = useRef(null);
  const idleTimeoutRef = useRef(null);
  const yawnTimeoutRef = useRef(null);
  const hopTimeoutRef = useRef(null);
  const confettiTimeoutRef = useRef(null);

  const [isOnScreen, setIsOnScreen] = useState(true);
  const [reacting, setReacting] = useState(false);
  const [sleepState, setSleepState] = useState('awake'); // 'awake' | 'yawning' | 'dozing'
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [hopX, setHopX] = useState(0);
  const [isHopping, setIsHopping] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const tickedProjects = TOUR_PROJECTS.filter((p) => tickedIds.includes(p.id));
  const allTicked = tickedIds.length === TOUR_PROJECTS.length;
  const showTalkButton = tickedIds.length >= 3;
  const mood = allTicked ? 'complete' : activeProject ? 'explaining' : 'idle';

  const clearSleepTimers = useCallback(() => {
    if (idleTimeoutRef.current) {
      clearTimeout(idleTimeoutRef.current);
      idleTimeoutRef.current = null;
    }
    if (yawnTimeoutRef.current) {
      clearTimeout(yawnTimeoutRef.current);
      yawnTimeoutRef.current = null;
    }
  }, []);

  const wakeAndResetIdle = useCallback(() => {
    setSleepState('awake');
  }, []);

  // Measure desktop horizontal hop target aligned directly over the tapped box column.
  const computeHopX = useCallback((projectId) => {
    if (typeof window === 'undefined' || window.innerWidth < DESKTOP_BREAKPOINT_PX) {
      return 0;
    }
    const stageEl = hopStageRef.current;
    const boxEl = projectId ? boxRefs.current[projectId] : null;
    const blobEl = blobSvgRef.current;
    if (!stageEl || !boxEl || !blobEl) return 0;

    const stageRect = stageEl.getBoundingClientRect();
    const boxRect = boxEl.getBoundingClientRect();
    const blobWidth = blobEl.getBoundingClientRect().width || 112;
    const target = boxRect.left + boxRect.width / 2 - stageRect.left - blobWidth / 2;
    const maxOffset = Math.max(0, stageRect.width - blobWidth);
    return Math.max(0, Math.min(maxOffset, target));
  }, []);

  // Track whether the tour guide is visible in the viewport.
  useEffect(() => {
    const el = tourRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOnScreen(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keep desktop hop X synced on window resize; snap back to 0 on mobile.
  useEffect(() => {
    const handleResize = () => {
      setHopX(computeHopX(activeProject?.id));
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [activeProject?.id, computeHopX]);

  // Eye tracking for mouse movement and touch taps without blocking scrolling.
  useEffect(() => {
    if (reducedMotion || sleepState !== 'awake' || !isOnScreen) {
      return undefined;
    }

    const updateEyesFromPoint = (clientX, clientY) => {
      const svgEl = blobSvgRef.current;
      if (!svgEl) return;
      const rect = svgEl.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = clientX - centerX;
      const dy = clientY - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance < 1) {
        setEyeOffset({ x: 0, y: 0 });
        return;
      }

      const strength = Math.min(1, distance / 220);
      const nx = (dx / distance) * strength * 4.2;
      const ny = (dy / distance) * strength * 3.4;
      setEyeOffset({
        x: Number(nx.toFixed(2)),
        y: Number(ny.toFixed(2)),
      });
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      updateEyesFromPoint(event.clientX, event.clientY);
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === 'touch' || event.pointerType === 'pen') {
        updateEyesFromPoint(event.clientX, event.clientY);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [reducedMotion, sleepState, isOnScreen]);

  // 8-second idle yawn -> doze timer, active ONLY while on screen and awake.
  useEffect(() => {
    if (!isOnScreen || sleepState !== 'awake') {
      clearSleepTimers();
      return undefined;
    }

    const scheduleIdleSleep = () => {
      clearSleepTimers();
      idleTimeoutRef.current = setTimeout(() => {
        if (reducedMotion) {
          setSleepState('dozing');
          setEyeOffset({ x: 0, y: 0 });
          return;
        }
        setSleepState('yawning');
        setEyeOffset({ x: 0, y: 0 });
        yawnTimeoutRef.current = setTimeout(() => {
          setSleepState('dozing');
        }, YAWN_DURATION_MS);
      }, IDLE_TIMEOUT_MS);
    };

    scheduleIdleSleep();

    const el = tourRef.current;
    const handleActivity = () => {
      scheduleIdleSleep();
    };

    el?.addEventListener('pointerdown', handleActivity, { passive: true });
    el?.addEventListener('pointermove', handleActivity, { passive: true });
    el?.addEventListener('keydown', handleActivity);

    return () => {
      clearSleepTimers();
      el?.removeEventListener('pointerdown', handleActivity);
      el?.removeEventListener('pointermove', handleActivity);
      el?.removeEventListener('keydown', handleActivity);
    };
  }, [isOnScreen, sleepState, reducedMotion, clearSleepTimers]);

  // Cleanup one-shot animation timeouts on unmount.
  useEffect(() => () => {
    if (reactTimeoutRef.current) clearTimeout(reactTimeoutRef.current);
    if (hopTimeoutRef.current) clearTimeout(hopTimeoutRef.current);
    if (confettiTimeoutRef.current) clearTimeout(confettiTimeoutRef.current);
    clearSleepTimers();
  }, [clearSleepTimers]);

  const handleBoxClick = (project) => {
    wakeAndResetIdle();
    const isCompletingAll =
      !tickedIds.includes(project.id) &&
      tickedIds.length + 1 === TOUR_PROJECTS.length &&
      !hasCelebrated;

    onSelectProject(project);

    if (isCompletingAll) {
      onMarkCelebrated();
      if (!reducedMotion) {
        setShowConfetti(true);
        if (confettiTimeoutRef.current) clearTimeout(confettiTimeoutRef.current);
        confettiTimeoutRef.current = setTimeout(() => {
          setShowConfetti(false);
        }, CONFETTI_DURATION_MS);
      }
    }

    const nextHopX = computeHopX(project.id);
    setHopX(nextHopX);

    if (!reducedMotion) {
      setReacting(false);
      setIsHopping(false);
      requestAnimationFrame(() => {
        setReacting(true);
        if (typeof window !== 'undefined' && window.innerWidth >= DESKTOP_BREAKPOINT_PX) {
          setIsHopping(true);
        }
      });

      if (reactTimeoutRef.current) clearTimeout(reactTimeoutRef.current);
      reactTimeoutRef.current = setTimeout(() => setReacting(false), 450);

      if (hopTimeoutRef.current) clearTimeout(hopTimeoutRef.current);
      hopTimeoutRef.current = setTimeout(() => setIsHopping(false), 460);
    }
  };

  const handleResetClick = () => {
    wakeAndResetIdle();
    setHopX(0);
    setIsHopping(false);
    setShowConfetti(false);
    onReset();
  };

  const displayedEyeOffset =
    reducedMotion || sleepState !== 'awake' ? { x: 0, y: 0 } : eyeOffset;

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-10 relative z-10">
      <style>{`
        @keyframes blobDropIn {
          0% { opacity: 0; transform: translateY(-48px) scale(0.84); }
          65% { opacity: 1; transform: translateY(6px) scale(1.04, 0.94); }
          85% { transform: translateY(-3px) scale(0.98, 1.02); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes blobFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes blobReact {
          0% { transform: scale(1, 1) rotate(0deg); }
          30% { transform: scale(1.1, 0.9) rotate(-4deg); }
          65% { transform: scale(0.95, 1.07) rotate(3deg); }
          100% { transform: scale(1, 1) rotate(0deg); }
        }
        @keyframes blobHopArc {
          0% { transform: translateY(0); }
          45% { transform: translateY(-20px); }
          100% { transform: translateY(0); }
        }
        @keyframes blobBlink {
          0%, 92%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(0.1); }
        }
        @keyframes blobOrbitSpin {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -58; }
        }
        @keyframes blobDozeBreathe {
          0%, 100% { transform: scale(1, 1); }
          50% { transform: scale(1.03, 0.97); }
        }
        @keyframes blobZzzFloat {
          0%, 100% { transform: translate(0, 0); opacity: 0.75; }
          50% { transform: translate(3px, -5px); opacity: 1; }
        }
        @keyframes blobConfettiFall {
          0% { opacity: 1; transform: translate(0, -10px) rotate(0deg); }
          100% { opacity: 0; transform: translate(var(--drift, 12px), 170px) rotate(var(--rot, 200deg)); }
        }
        .blob-drop-in {
          animation: blobDropIn 0.72s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .blob-float {
          animation: blobFloat 3.4s ease-in-out infinite;
        }
        .blob-react {
          animation: blobReact 0.42s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .blob-hop-arc {
          animation: blobHopArc 0.46s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .blob-eyes-blink {
          transform-box: fill-box;
          transform-origin: center;
          animation: blobBlink 4.8s ease-in-out infinite;
        }
        .blob-hud-orbit {
          animation: blobOrbitSpin 9s linear infinite;
        }
        .blob-doze-breathe {
          animation: blobDozeBreathe 3.2s ease-in-out infinite;
        }
        .blob-zzz-float {
          animation: blobZzzFloat 2.4s ease-in-out infinite;
        }
        .blob-confetti-piece {
          animation: blobConfettiFall 2.2s cubic-bezier(0.2, 0.8, 0.4, 1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .blob-drop-in,
          .blob-float,
          .blob-react,
          .blob-hop-arc,
          .blob-eyes-blink,
          .blob-hud-orbit,
          .blob-doze-breathe,
          .blob-zzz-float,
          .blob-confetti-piece {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <aside
        ref={tourRef}
        aria-label="Interactive project tour guide"
        className="relative rounded-3xl border border-white/15 bg-[#060d1a]/65 backdrop-blur-2xl p-4 sm:p-6 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.2)]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {/* One-time confetti overlay when all 10 are ticked */}
        {showConfetti && !reducedMotion && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-48 rounded-t-3xl overflow-hidden z-20" aria-hidden="true">
            {CONFETTI_PIECES.map((piece) => (
              <span
                key={piece.id}
                className="blob-confetti-piece absolute top-2 w-2.5 h-2.5 rounded-sm"
                style={{
                  left: piece.x,
                  backgroundColor: piece.color,
                  animationDelay: piece.delay,
                  '--drift': piece.drift,
                  '--rot': piece.rot,
                }}
              />
            ))}
          </div>
        )}

        {/* Corner HUD ticks matching Home photo frame */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-6 h-[2px] w-16 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-6 h-[2px] w-16 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-80"
        />

        {/* Top bar: identity, badge, progress & skip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
            <span className="text-[11px] font-mono font-bold tracking-[0.16em] uppercase text-cyan-300">
              TOUR.GUIDE // {TOUR_PROFILE.name}
            </span>
            <span className="hidden sm:inline text-xs text-slate-400">
              · {TOUR_PROFILE.role}
            </span>
            {allTicked && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.25)]">
                ★ Full-stack blob
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <span
              className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300"
              aria-live="polite"
            >
              {tickedIds.length} / {TOUR_PROJECTS.length} ticked
            </span>
            {tickedIds.length > 0 && (
              <button
                type="button"
                onClick={handleResetClick}
                className="text-xs font-mono text-slate-400 hover:text-cyan-300 px-2.5 py-1 rounded-full border border-white/10 bg-white/5 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                Reset
              </button>
            )}
            <button
              type="button"
              onClick={onSkip}
              aria-label="Skip portfolio tour"
              className="text-xs font-semibold text-slate-300 hover:text-white px-3 py-1 rounded-full border border-white/15 bg-slate-900/60 hover:border-cyan-400/40 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              Skip
            </button>
          </div>
        </div>

        {/* Speech bubble + early "Shall we talk?" CTA after 3 projects */}
        <div
          className="rounded-2xl border border-cyan-400/20 bg-slate-950/55 px-4 py-3.5 sm:px-5 sm:py-4 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          aria-live="polite"
        >
          <div className="text-center sm:text-left">
            {sleepState === 'yawning' ? (
              <div>
                <p className="text-sm sm:text-base font-bold text-amber-300 mb-0.5">
                  *Yawn*... getting sleepy.
                </p>
                <p className="text-xs text-slate-400">
                  Tap the blob or any project to wake me up.
                </p>
              </div>
            ) : sleepState === 'dozing' ? (
              <div>
                <p className="text-sm sm:text-base font-bold text-sky-300 mb-0.5">
                  Zzz... dozing off.
                </p>
                <p className="text-xs text-slate-400">
                  Tap me or any box below to wake me up!
                </p>
              </div>
            ) : allTicked ? (
              <div>
                <p className="text-base sm:text-lg font-bold text-amber-300 mb-0.5">
                  All {TOUR_PROJECTS.length} explored — Full-stack blob unlocked!
                </p>
                <p className="text-xs sm:text-sm text-slate-200">
                  {activeProject
                    ? `${activeProject.name}: ${activeProject.summary}`
                    : 'Ready to chat about building together?'}
                </p>
              </div>
            ) : activeProject ? (
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-1">
                  {activeProject.name}
                </p>
                <p className="text-sm sm:text-base text-slate-100 leading-snug">
                  {activeProject.summary}
                </p>
              </div>
            ) : (
              <div>
                <p className="text-base sm:text-lg font-bold text-amber-300 mb-0.5">
                  Want a quick tour?
                </p>
                <p className="text-xs sm:text-sm text-slate-300">
                  Tap any project box below — I’ll hop over and sum it up in one line.
                </p>
              </div>
            )}
          </div>

          {showTalkButton && (
            <a
              href={TOUR_PROFILE.contactHref}
              onClick={wakeAndResetIdle}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-cyan-400 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-[0_10px_25px_rgba(251,191,36,0.28)] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 no-underline flex-shrink-0 self-center sm:self-auto"
            >
              <span>Shall we talk?</span>
              <span aria-hidden="true">→</span>
            </a>
          )}
        </div>

        {/* Dedicated blob lane directly above the grid (hops horizontally on md+, stays centered above grid on mobile) */}
        <div
          ref={hopStageRef}
          className="relative h-32 sm:h-36 mb-2 flex items-end justify-center md:justify-start"
        >
          <div
            className={!reducedMotion ? 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]' : ''}
            style={{
              transform: `translateX(${hopX}px)`,
            }}
          >
            <div className={isHopping && !reducedMotion ? 'blob-hop-arc' : ''}>
              <MangoBlobMascot
                svgRef={blobSvgRef}
                mood={mood}
                activeProp={activeProject?.prop || null}
                tickedProjects={tickedProjects}
                eyeOffset={displayedEyeOffset}
                reacting={reacting}
                sleepState={sleepState}
                reducedMotion={reducedMotion}
                onWake={wakeAndResetIdle}
              />
            </div>
          </div>
        </div>

        {/* One box per project (up to 10) */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5"
          role="group"
          aria-label="Portfolio project tour checklist"
        >
          {TOUR_PROJECTS.map((project, index) => {
            const isTicked = tickedIds.includes(project.id);
            const isActive = activeProject?.id === project.id;

            return (
              <button
                key={project.id}
                ref={(el) => {
                  boxRefs.current[project.id] = el;
                }}
                type="button"
                onClick={() => handleBoxClick(project)}
                aria-pressed={isTicked}
                className={`group relative flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                  isActive
                    ? 'border-cyan-400/70 bg-cyan-500/15 shadow-[0_0_20px_rgba(34,211,238,0.18)]'
                    : isTicked
                      ? 'border-emerald-400/40 bg-emerald-500/10 hover:border-cyan-400/50'
                      : 'border-white/12 bg-white/[0.04] hover:border-amber-400/50 hover:bg-white/[0.08]'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <span className="block font-mono text-[9px] tracking-widest text-slate-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="block text-xs font-semibold text-slate-100 truncate">
                    {project.name}
                  </span>
                </div>

                {/* Tick indicator */}
                <span
                  aria-hidden="true"
                  className={`flex-shrink-0 w-5 h-5 rounded-md border flex items-center justify-center transition ${
                    isTicked
                      ? 'border-emerald-400 bg-emerald-400/20 text-emerald-300'
                      : 'border-white/20 bg-slate-900/50 text-transparent group-hover:border-amber-300/60'
                  }`}
                >
                  <svg
                    viewBox="0 0 16 16"
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3.5 8.5 L6.5 11.5 L12.5 4.5" />
                  </svg>
                </span>
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}

export default function BlobTourGuide() {
  const [skipped, setSkipped] = useState(false);
  const [tickedIds, setTickedIds] = useState([]);
  const [activeProject, setActiveProject] = useState(null);
  const [hasCelebrated, setHasCelebrated] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(getInitialReducedMotion);

  useEffect(() => {
    if (skipped) return undefined;
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setReducedMotion(event.matches);

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [skipped]);

  const handleSelectProject = useCallback((project) => {
    setActiveProject(project);
    setTickedIds((prev) => (prev.includes(project.id) ? prev : [...prev, project.id]));
  }, []);

  const handleReset = useCallback(() => {
    setTickedIds([]);
    setActiveProject(null);
    setHasCelebrated(false);
  }, []);

  const handleMarkCelebrated = useCallback(() => {
    setHasCelebrated(true);
  }, []);

  if (skipped) {
    return (
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8 relative z-10 flex justify-center lg:justify-start">
        <button
          type="button"
          onClick={() => setSkipped(false)}
          className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/35 bg-[#060d1a]/75 backdrop-blur-xl px-4 py-2 text-xs font-semibold text-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition hover:border-cyan-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 cursor-pointer"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span
            className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]"
            aria-hidden="true"
          />
          <span>Open Blob Tour Guide</span>
          <span className="font-mono text-[10px] text-cyan-400">
            {tickedIds.length}/{TOUR_PROJECTS.length}
          </span>
        </button>
      </div>
    );
  }

  return (
    <BlobTourStage
      tickedIds={tickedIds}
      activeProject={activeProject}
      hasCelebrated={hasCelebrated}
      reducedMotion={reducedMotion}
      onSelectProject={handleSelectProject}
      onMarkCelebrated={handleMarkCelebrated}
      onReset={handleReset}
      onSkip={() => setSkipped(true)}
    />
  );
}
