'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import abdulaPng from './assets/abdula.png';

// ============================================================
// DATA
// ============================================================
const DATA = {
  hero: {
    name: "Abdula Adil",
    location: "Abu Dhabi, UAE",
    role: "Full Stack Developer",
    roles: [
      "Full Stack Developer",
      "AI Engineer",
      "React & .NET Specialist",
      "Mobile App Builder",
    ],
    desc: "Building enterprise platforms end-to-end — React, React Native & Angular frontends, .NET backends, and AI features with Semantic Kernel, Ollama, and model fine-tuning.",
    tech: ["React", "React Native", "Angular", ".NET Web API", "Semantic Kernel", "Ollama", "Fine-tuning"],
  },
  glance: [
    ["role", "Full Stack Developer"],
    ["company", "Velosi Asset Integrity"],
    ["location", "Abu Dhabi, UAE"],
    ["focus", "Web · Mobile · AI · .NET"],
    ["awards", "Employee of the Month ×2"],
    ["on-site", "Algeria · Sonatrach · 4-day onsite"],
  ],
  counters: [
    { v: 1.5, suffix: "+", label: "years at Velosi" },
    { v: 3, suffix: "", label: "enterprise platforms" },
    { v: 2, suffix: "×", label: "Employee of the Month" },
  ],
  skills: [
    { title: "FRONTEND", items: [["React", 0.95], ["React Native (CLI)", 0.9], ["Expo", 0.88], ["Angular", 0.82]] },
    { title: "BACKEND ", items: [[".NET Web API", 0.93], ["Entity Framework", 0.9], ["SQL Server", 0.85], ["C#", 0.92]] },
    { title: "AI / LLM", items: [["Semantic Kernel", 0.85], ["Ollama", 0.83], ["Model fine-tuning", 0.8], ["LLM orchestration", 0.8], ["Prompt engineering", 0.82]] },
    { title: "DEVOPS  ", items: [["Docker", 0.82], ["Kubernetes", 0.72], ["CI/CD pipelines", 0.78]] },
    { title: "ARCHITEC", items: [["Repository Pattern", 0.92], ["CQRS", 0.85], ["Clean Architecture", 0.88]] },
    { title: "TOOLING ", items: [["Git / GitHub", 0.92], ["Postman", 0.88], ["Azure DevOps", 0.78]] },
  ],
  projects: [
    {
      id: "vail-plant",
      tag: "active · asset-integrity · ai",
      title: "VAIL-Plant",
      desc: "Risk-based inspection & asset-integrity suite — currently shipping AI features with Semantic Kernel, Ollama, and fine-tuned models.",
      stack: ["Angular", "React Native", ".NET", "Semantic Kernel", "Ollama", "SQL Server"],
      bullets: [
        "Integrating Semantic Kernel & Ollama for AI-assisted inspection planning.",
        "Fine-tuning models on domain-specific inspection data for accurate triage.",
        "Built VAIL-Plant mobile app solo with React Native CLI — offline-first capture and sync.",
        "Refactored reporting to CQRS — cut average query time ~40%.",
        "Delivered on-site training in Algeria for Sonatrach field teams.",
      ],
    },
    {
      id: "vail-erp",
      tag: "enterprise",
      title: "VAIL-ERP",
      desc: "ERP tailored to field operations — procurement, resourcing, finance, audit.",
      stack: ["Angular", ".NET", "EF", "Repository"],
      bullets: [
        "Delivered procurement & resourcing modules end-to-end.",
        "Standardized data-access with Repository + Unit-of-Work.",
        "Added multi-tenant audit trails for compliance.",
        "Mentored junior devs on Angular best practices.",
      ],
    },
    {
      id: "vail-aips",
      tag: "enterprise · planning",
      title: "VAIL-AIPS",
      desc: "Inspection planning platform — React frontend with .NET backend for scheduling, resourcing, and plan management.",
      stack: ["React", ".NET", "EF Core", "SQL Server"],
      bullets: [
        "Built React dashboard for planners to create and manage inspection plans.",
        "Designed .NET API layer with clean architecture and repository pattern.",
        "Implemented scheduling and resourcing modules end-to-end.",
        "Integrated with VAIL-Plant data for cross-platform reporting.",
      ],
    },
    {
      id: "mobile-suite",
      tag: "mobile",
      title: "Field Mobile Suite",
      desc: "React Native (CLI & Expo) companion apps — offline-first capture, photo annotation, sync.",
      stack: ["React Native", "Expo", "SQLite", "REST"],
      bullets: [
        "Offline-first architecture with conflict-resolving sync.",
        "Photo annotation & geo-tagging for inspection evidence.",
        "Shared UI kit across CLI and Expo projects.",
        "Tuned bundle size and cold-start for field devices.",
      ],
    },
  ],
  achievements: [
    { icon: "★", title: "Employee of the Month", meta: "Velosi · 2× recipient", desc: "Recognized twice for consistent delivery and ownership across the VAIL product line." },
    { icon: "◉", title: "Sonatrach Workshop · Algeria", meta: "On-site · International", desc: "Hands-on workshop on VAIL tooling for Sonatrach's field engineers — rollout & custom workflows." },
    { icon: "◆", title: "AI Feature Delivery", meta: "VAIL-Plant · Semantic Kernel · Ollama", desc: "Shipping AI-assisted inspection planning in production — Semantic Kernel orchestration, Ollama integration, and domain fine-tuning." },
  ],
  contact: {
    blurb: "Open to full-stack, mobile, and AI integration engagements. Usually replies within a day.",
    methods: [
      ["linkedin", "/in/abdula-adil"],
      ["github  ", "/abdula-adil"],
      ["email   ", "abdula.adil@example.com"],
      ["form    ", "/contact (response < 24h)"],
    ],
  },
};

// ============================================================
// STYLES
// ============================================================
const tk = {
  prompt: { color: '#7CFFB2' },
  user: { color: '#7CFFB2' },
  host: { color: '#A8FFD0' },
  path: { color: '#5AC8FA' },
  cmd: { color: '#E8FFE8' },
  flag: { color: '#FFD56B' },
  key: { color: '#9AE6B4' },
  val: { color: '#E8FFE8' },
  dim: { color: 'rgba(124, 255, 178, 0.55)' },
  faint: { color: 'rgba(124, 255, 178, 0.32)' },
  warn: { color: '#FFD56B' },
  ok: { color: '#7CFFB2' },
  err: { color: '#FF7A8A' },
  link: { color: '#5AC8FA', textDecoration: 'underline' },
  heading: { color: '#A8FFD0', fontWeight: 700, letterSpacing: '0.06em' },
};

// ============================================================
// PRIMITIVES
// ============================================================
const Cursor = () => (
  <span
    style={{
      display: 'inline-block',
      width: '0.55em',
      height: '1.05em',
      background: '#7CFFB2',
      verticalAlign: '-0.18em',
      marginLeft: '0.1em',
      animation: 'tk-blink 1.05s steps(1) infinite',
      boxShadow: '0 0 6px rgba(124, 255, 178, 0.85)',
    }}
  />
);

const Prompt = ({ user = 'abdula', host = 'Mac', path = '~' }) => (
  <span>
    <span style={tk.user}>{user}</span>
    <span style={tk.dim}>@</span>
    <span style={tk.host}>{host}</span>
    <span style={tk.dim}>:</span>
    <span style={tk.path}>{path}</span>
    <span style={tk.prompt}>$ </span>
  </span>
);

const Line = ({ children, style }) => (
  <div style={{ whiteSpace: 'pre-wrap', minHeight: '1.4em', ...style }}>{children}</div>
);

const Sep = ({ char = '═', n = 86, color }) => (
  <Line style={{ ...tk.faint, ...(color ? { color } : null), userSelect: 'none', whiteSpace: 'nowrap', overflow: 'hidden' }}>{char.repeat(n)}</Line>
);

// Typewriter — emits children chars over time, then triggers onDone
const Typed = ({ text, speed = 22, startDelay = 0, onDone, style }) => {
  const [n, setN] = useState(0);
  const onDoneRef = useRef(onDone);
  useEffect(() => { onDoneRef.current = onDone; });
  useEffect(() => {
    let done = false;
    let intervalId = null;
    let fallbackId = null;
    const fire = () => {
      if (!done) {
        done = true;
        if (onDoneRef.current) setTimeout(onDoneRef.current, 0);
      }
    };
    const startId = setTimeout(() => {
      intervalId = setInterval(() => {
        setN((i) => {
          if (i >= text.length) {
            clearInterval(intervalId);
            fire();
            return i;
          }
          return i + 1;
        });
      }, speed);
      fallbackId = setTimeout(() => {
        clearInterval(intervalId);
        setN(text.length);
        fire();
      }, text.length * speed + 800);
    }, startDelay);
    return () => {
      clearTimeout(startId);
      if (intervalId) clearInterval(intervalId);
      if (fallbackId) clearTimeout(fallbackId);
    };
  }, [text, speed, startDelay]);
  return <span style={style}>{text.slice(0, n)}</span>;
};

// Animated number counter
const Counter = ({ to, suffix = '', duration = 1200 }) => {
  const [v, setV] = useState(0);
  const isInt = Number.isInteger(to);
  useEffect(() => {
    const t0 = Date.now();
    let timer;
    const tick = () => {
      const p = Math.min(1, (Date.now() - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      if (p < 1) {
        setV(isInt ? Math.round(eased * to) : parseFloat((eased * to).toFixed(1)));
        timer = setTimeout(tick, 50);
      } else {
        setV(to);
      }
    };
    timer = setTimeout(tick, 50);
    return () => clearTimeout(timer);
  }, [to, duration, isInt]);
  return (
    <span>
      {isInt ? v : v.toFixed(1)}
      {suffix}
    </span>
  );
};

// Animated bar fill
const Bar = ({ value, width = 28, delay = 0 }) => {
  const [p, setP] = useState(0);
  useEffect(() => {
    const id = setTimeout(() => setP(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  const filled = Math.round(p * width);
  const blocks = '█'.repeat(filled) + '░'.repeat(width - filled);
  return (
    <span>
      <span style={tk.dim}>[</span>
      <span style={tk.ok}>{blocks.slice(0, filled)}</span>
      <span style={tk.faint}>{blocks.slice(filled)}</span>
      <span style={tk.dim}>]</span>{' '}
      <span style={tk.flag}>{Math.round(p * 100).toString().padStart(3, ' ')}%</span>
    </span>
  );
};

// Marching loader
const ProgressLine = ({ label, ms = 700, onDone, instant = false }) => {
  const [p, setP] = useState(instant ? 1 : 0);
  const onDoneRef = useRef(onDone);
  useEffect(() => { onDoneRef.current = onDone; });
  useEffect(() => {
    if (instant || ms <= 0) {
      // p already initialised to 1 via useState(instant ? 1 : 0)
      onDoneRef.current && onDoneRef.current();
      return;
    }
    const t0 = Date.now();
    let timer;
    let done = false;
    const step = () => {
      const v = Math.min(1, (Date.now() - t0) / ms);
      setP(v);
      if (v < 1) {
        timer = setTimeout(step, 40);
      } else if (!done) {
        done = true;
        onDoneRef.current && onDoneRef.current();
      }
    };
    timer = setTimeout(step, 40);
    const fallback = setTimeout(() => {
      if (!done) {
        done = true;
        setP(1);
        onDoneRef.current && onDoneRef.current();
      }
    }, ms + 200);
    return () => {
      clearTimeout(timer);
      clearTimeout(fallback);
    };
  }, [ms, instant]);
  const w = 30;
  const f = Math.max(0, Math.min(w, Math.round(p * w)));
  return (
    <Line>
      <span style={tk.dim}>[</span>
      <span style={p >= 1 ? tk.ok : tk.flag}>{p >= 1 ? '  OK  ' : ' .... '}</span>
      <span style={tk.dim}>]</span>
      <span style={{ marginLeft: 10, ...tk.val }}>{label}</span>
      <span style={{ marginLeft: 12 }}>
        <span style={tk.dim}>[</span>
        <span style={tk.ok}>{'█'.repeat(f)}</span>
        <span style={tk.faint}>{'░'.repeat(w - f)}</span>
        <span style={tk.dim}>]</span>
      </span>
    </Line>
  );
};

// ============================================================
// CHROME + STATUS
// ============================================================
const StatusBar = ({ position = 'top', stage }) => {
  const [time, setTime] = useState(null);
  useEffect(() => {
    setTime(new Date());
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const fmt = time ? time.toISOString().slice(11, 19) : '--:--:--';
  const segs = [
    ['SYS', 'ACTIVE'],
    ['BUILD', 'SUCCESS'],
    ['NODE', 'ABU_DHABI'],
    ['STAGE', stage],
    ['UTC', fmt],
  ];
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '7px 18px',
        borderBottom: position === 'top' ? '1px solid rgba(124,255,178,0.2)' : 'none',
        borderTop: position === 'bottom' ? '1px solid rgba(124,255,178,0.2)' : 'none',
        background: 'rgba(124, 255, 178, 0.04)',
        fontSize: 11,
        letterSpacing: '0.1em',
        whiteSpace: 'nowrap',
        flexWrap: 'nowrap',
        overflow: 'hidden',
      }}
    >
      {segs.map(([k, v], i) => (
        <span key={i} style={{ flex: '0 0 auto' }}>
          <span style={tk.dim}>{k}</span>
          <span style={tk.dim}>:</span>{' '}
          <span style={tk.ok}>{v}</span>
          {i < segs.length - 1 && <span style={{ ...tk.faint, marginLeft: 14 }}>│</span>}
        </span>
      ))}
      <span style={{ marginLeft: 'auto', flex: '0 0 auto', ...tk.dim }}>tty/0 · 80×24 · utf-8</span>
    </div>
  );
};

const WindowChrome = () => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '9px 16px',
      borderBottom: '1px solid rgba(124,255,178,0.15)',
      background: 'linear-gradient(180deg, rgba(124,255,178,0.06), rgba(124,255,178,0.02))',
      flex: '0 0 auto',
    }}
  >
    <div style={{ display: 'flex', gap: 7 }}>
      <span style={dot('#FF6058')} />
      <span style={dot('#FFBE2F')} />
      <span style={dot('#28CA40')} />
    </div>
    <div style={{ flex: 1, textAlign: 'center', fontSize: 12, ...tk.dim }}>
      ── zsh ── abdula@Mac: ~/profile ──
    </div>
    <div style={{ fontSize: 12, ...tk.dim }}>⌘ +  ─  ☐  ✕</div>
  </div>
);

const dot = (c) => ({
  width: 12,
  height: 12,
  borderRadius: '50%',
  background: c,
  boxShadow: `0 0 6px ${c}55, inset 0 0 2px rgba(0,0,0,0.3)`,
});

// ============================================================
// SECTIONS
// ============================================================
const Boot = ({ onDone }) => {
  const steps = [
    'mounting /dev/profile',
    'loading bash_profile.zsh',
    'spawning shell session',
    'fetching identity from velosi.local',
    'initializing render pipeline',
    'ready',
  ];
  const [i, setI] = useState(0);
  return (
    <div>
      <Line style={{ ...tk.heading, marginBottom: 6 }}>
        ABDULA-OS v4.26 (build 2026.04.29) — booting...
      </Line>
      <Line style={{ ...tk.dim, marginBottom: 10 }}>
        Copyright © 2026 — single-user mode — node: ABU_DHABI
      </Line>
      {steps.slice(0, i + 1).map((s, idx) => {
        const isCurrent = idx === i;
        return (
          <ProgressLine
            key={idx}
            label={s}
            ms={isCurrent ? 480 : 1}
            instant={!isCurrent}
            onDone={() => {
              if (isCurrent) {
                if (i < steps.length - 1) setI(i + 1);
                else setTimeout(onDone, 320);
              }
            }}
          />
        );
      })}
    </div>
  );
};

const Hero = ({ onDone }) => {
  const [phase, setPhase] = useState(0); // 0: cmd, 1: ascii, 2: roles+desc done
  return (
    <div>
      <Line>
        <Prompt />
        <Typed text="whoami --hero" onDone={() => setPhase(1)} />
        {phase === 0 && <Cursor />}
      </Line>

      {phase >= 1 && (
        <pre
          style={{
            margin: '14px 0 8px',
            color: '#7CFFB2',
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '0.02em',
            textShadow: '0 0 10px rgba(124,255,178,0.5)',
          }}
        >{`   ▄▀█ █▄▄ █▀▄ █░█ █░░ ▄▀█    ▄▀█ █▀▄ █ █░░
   █▀█ █▄█ █▄▀ █▄█ █▄▄ █▀█    █▀█ █▄▀ █ █▄▄`}</pre>
      )}
      {phase >= 1 && (
        <Line style={tk.dim}>
          <Typed
            text={`> ${DATA.hero.name} · ${DATA.hero.location} · ${DATA.hero.role}`}
            speed={12}
            onDone={() => setPhase(2)}
          />
        </Line>
      )}
      {phase >= 2 && <RoleRotator />}
      {phase >= 2 && (
        <Line style={{ marginTop: 8, maxWidth: '78ch', ...tk.val }} className="tk-hero-desc">
          <Typed text={DATA.hero.desc} speed={6} onDone={() => setPhase(3)} />
        </Line>
      )}
      {phase >= 3 && (
        <Line style={{ marginTop: 10 }}>
          <span style={tk.dim}>tech │ </span>
          {DATA.hero.tech.map((t, i) => (
            <span key={t}>
              <span style={tk.flag}>{t}</span>
              {i < DATA.hero.tech.length - 1 && <span style={tk.faint}> · </span>}
            </span>
          ))}
        </Line>
      )}
      {phase >= 3 && <DoneTrigger onDone={onDone} />}
    </div>
  );
};

const DoneTrigger = ({ onDone, ms = 350 }) => {
  const onDoneRef = useRef(onDone);
  useEffect(() => { onDoneRef.current = onDone; });
  useEffect(() => {
    const t = setTimeout(() => onDoneRef.current?.(), ms);
    return () => clearTimeout(t);
  }, [ms]);
  return null;
};

const RoleRotator = () => {
  const roles = DATA.hero.roles;
  const count = roles.length;
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % count), 2200);
    return () => clearInterval(id);
  }, [count]);
  return (
    <Line style={{ marginTop: 6, minHeight: '1.6em', whiteSpace: 'nowrap' }}>
      <span style={tk.dim}>role │ </span>
      <span
        key={idx}
        style={{
          ...tk.ok,
          display: 'inline-block',
          animation: 'tk-fadein 380ms ease',
        }}
      >
        {roles[idx]}
      </span>
      <Cursor />
    </Line>
  );
};

const About = ({ onDone }) => {
  const [stage, setStage] = useState(0);
  return (
    <div>
      <Line>
        <Prompt />
        <Typed text="cat about.md && ./glance --counters" onDone={() => setStage(1)} />
        {stage === 0 && <Cursor />}
      </Line>
      {stage >= 1 && (
        <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 32px' }} className="tk-cols-2">
          <div>
            <Line style={tk.heading}># at a glance</Line>
            {DATA.glance.map(([k, v], i) => (
              <Line key={k} style={{ animation: `tk-fadein 320ms ease ${i * 60}ms both` }}>
                <span style={tk.key}>{k.padEnd(10, ' ')}</span>
                <span style={tk.dim}>│ </span>
                <span style={tk.val}>{v}</span>
              </Line>
            ))}
          </div>
          <div>
            <Line style={tk.heading}># by the numbers</Line>
            {DATA.counters.map((c, i) => (
              <Line key={c.label} style={{ animation: `tk-fadein 320ms ease ${i * 90}ms both`, fontSize: 15 }}>
                <span style={{ ...tk.ok, fontSize: 22, fontWeight: 700, marginRight: 10 }}>
                  <Counter to={c.v} suffix={c.suffix} />
                </span>
                <span style={tk.dim}>{c.label}</span>
              </Line>
            ))}
          </div>
        </div>
      )}
      {stage >= 1 && <DoneTrigger onDone={onDone} ms={900} />}
    </div>
  );
};

const Skills = ({ onDone }) => {
  const [stage, setStage] = useState(0);
  return (
    <div>
      <Line>
        <Prompt />
        <Typed text="skills --verbose --bars" onDone={() => setStage(1)} />
        {stage === 0 && <Cursor />}
      </Line>
      {stage >= 1 && (
        <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 36px' }} className="tk-cols-2">
          {DATA.skills.map((cat, ci) => (
            <div key={cat.title} style={{ animation: `tk-fadein 360ms ease ${ci * 80}ms both` }}>
              <Line style={tk.heading}>{cat.title}</Line>
              {cat.items.map(([name, v], si) => (
                <Line key={name} className="tk-skill-row" style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}>
                  <span className="tk-skill-name" style={{ ...tk.val, display: 'inline-block', minWidth: '16ch', whiteSpace: 'nowrap' }}>
                    {name}
                  </span>
                  <Bar value={v} width={20} delay={ci * 80 + si * 70 + 80} />
                </Line>
              ))}
            </div>
          ))}
        </div>
      )}
      {stage >= 1 && <DoneTrigger onDone={onDone} ms={1400} />}
    </div>
  );
};

const Projects = ({ onDone }) => {
  const [stage, setStage] = useState(0);
  const [open, setOpen] = useState(0);
  const pausedRef = useRef(false);
  const unpauseRef = useRef(null);

  useEffect(() => {
    if (stage < 1) return;
    const id = setInterval(() => {
      if (!pausedRef.current) {
        setOpen((i) => (i + 1) % DATA.projects.length);
      }
    }, 4200);
    return () => clearInterval(id);
  }, [stage]);

  const handleSelect = (i) => {
    setOpen(i);
    pausedRef.current = true;
    clearTimeout(unpauseRef.current);
    unpauseRef.current = setTimeout(() => { pausedRef.current = false; }, 8000);
  };

  return (
    <div>
      <Line>
        <Prompt />
        <Typed text="projects --list --select" onDone={() => setStage(1)} />
        {stage === 0 && <Cursor />}
      </Line>
      {stage >= 1 && (
        <div style={{ marginTop: 10 }}>
          {DATA.projects.map((p, i) => {
            const isOpen = i === open;
            return (
              <div
                key={p.id}
                onClick={() => handleSelect(i)}
                onMouseEnter={() => handleSelect(i)}
                style={{
                  cursor: 'pointer',
                  padding: '8px 12px',
                  margin: '6px 0',
                  borderLeft: `2px solid ${isOpen ? '#7CFFB2' : 'rgba(124,255,178,0.18)'}`,
                  background: isOpen ? 'rgba(124,255,178,0.05)' : 'transparent',
                  transition: 'all 200ms ease',
                  animation: `tk-fadein 320ms ease ${i * 80}ms both`,
                }}
              >
                <Line>
                  <span style={tk.dim}>{isOpen ? '▼' : '▶'} </span>
                  <span style={tk.flag}>[{p.tag}]</span>{' '}
                  <span style={{ ...tk.ok, fontWeight: 700 }}>{p.title}</span>
                  <span style={tk.dim}> — {p.desc}</span>
                </Line>
                {isOpen && (
                  <div style={{ marginTop: 6, paddingLeft: 16 }}>
                    <Line>
                      <span style={tk.dim}>stack │ </span>
                      {p.stack.map((s, j) => (
                        <span key={s}>
                          <span style={tk.flag}>{s}</span>
                          {j < p.stack.length - 1 && <span style={tk.faint}> · </span>}
                        </span>
                      ))}
                    </Line>
                    {p.bullets.map((b, j) => (
                      <Line
                        key={j}
                        style={{ animation: `tk-fadein 280ms ease ${j * 60}ms both` }}
                      >
                        <span style={tk.dim}> ▸ </span>
                        <span style={tk.val}>{b}</span>
                      </Line>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <Line style={{ marginTop: 6, ...tk.dim, fontSize: 12 }}>
            ↑/↓ click any row to expand · auto-cycling
          </Line>
        </div>
      )}
      {stage >= 1 && <DoneTrigger onDone={onDone} ms={1200} />}
    </div>
  );
};


const Achievements = ({ onDone }) => {
  const [stage, setStage] = useState(0);
  return (
    <div>
      <Line>
        <Prompt />
        <Typed text="cat achievements.txt" onDone={() => setStage(1)} />
        {stage === 0 && <Cursor />}
      </Line>
      {stage >= 1 && (
        <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }} className="tk-cols-3">
          {DATA.achievements.map((a, i) => (
            <div
              key={a.title}
              style={{
                padding: '12px 14px',
                border: '1px solid rgba(124,255,178,0.18)',
                background: 'rgba(124,255,178,0.03)',
                animation: `tk-fadein 380ms ease ${i * 120}ms both`,
              }}
            >
              <Line>
                <span style={{ ...tk.warn, fontSize: 18, marginRight: 6 }}>{a.icon}</span>
                <span style={{ ...tk.ok, fontWeight: 700 }}>{a.title}</span>
              </Line>
              <Line style={{ ...tk.dim, fontSize: 12, marginTop: 2 }}>{a.meta}</Line>
              <Line style={{ ...tk.val, marginTop: 6, fontSize: 13 }}>{a.desc}</Line>
            </div>
          ))}
        </div>
      )}
      {stage >= 1 && <DoneTrigger onDone={onDone} ms={900} />}
    </div>
  );
};

const Contact = ({ onDone }) => {
  const [stage, setStage] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [focus, setFocus] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  const inputStyle = (k) => ({
    flex: 1,
    background: 'rgba(124,255,178,0.04)',
    border: `1px solid ${focus === k ? '#7CFFB2' : 'rgba(124,255,178,0.18)'}`,
    outline: 'none',
    color: '#E8FFE8',
    fontFamily: 'inherit',
    fontSize: 13,
    padding: '6px 10px',
    caretColor: '#7CFFB2',
    textShadow: 'inherit',
    transition: 'border 200ms',
  });

  return (
    <div>
      <Line>
        <Prompt />
        <Typed text="./contact --methods && ./contact --form" onDone={() => setStage(1)} />
        {stage === 0 && <Cursor />}
      </Line>
      {stage >= 1 && (
        <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 24 }} className="tk-cols-2">
          <div>
            <Line style={{ ...tk.val, maxWidth: '46ch' }}>{DATA.contact.blurb}</Line>
            <div style={{ marginTop: 10 }}>
              {DATA.contact.methods.map(([k, v], i) => (
                <Line
                  key={k}
                  style={{ animation: `tk-fadein 280ms ease ${i * 80}ms both` }}
                >
                  <span style={tk.key}>{k}</span>
                  <span style={tk.dim}> » </span>
                  <span style={tk.link}>{v}</span>
                </Line>
              ))}
            </div>
          </div>
          <div
            style={{
              border: '1px solid rgba(124,255,178,0.22)',
              background: 'rgba(124,255,178,0.03)',
              padding: '12px 14px',
              animation: 'tk-fadein 360ms ease 180ms both',
            }}
          >
            <Line style={tk.heading}>┌─ message.form ─────────────┐</Line>
            {sent ? (
              <div style={{ padding: '14px 4px' }}>
                <Line style={tk.ok}>✔ message queued — abdula will reply within 24h.</Line>
                <Line style={{ ...tk.dim, marginTop: 6 }}>
                  thanks {form.name || 'friend'} — confirmation sent to {form.email}.
                </Line>
                <Line style={{ marginTop: 10 }}>
                  <span
                    onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }}
                    style={{ ...tk.link, cursor: 'pointer' }}
                  >
                    [ send another → ]
                  </span>
                </Line>
              </div>
            ) : (
              <form onSubmit={submit}>
                <Line style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ ...tk.key, minWidth: '8ch' }}>name    </span>
                  <span style={tk.dim}>»</span>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    onFocus={() => setFocus('name')}
                    onBlur={() => setFocus(null)}
                    placeholder="your name"
                    style={inputStyle('name')}
                  />
                </Line>
                <Line style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ ...tk.key, minWidth: '8ch' }}>email   </span>
                  <span style={tk.dim}>»</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    onFocus={() => setFocus('email')}
                    onBlur={() => setFocus(null)}
                    placeholder="you@domain.com"
                    style={inputStyle('email')}
                  />
                </Line>
                <Line style={{ marginTop: 6, display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <span style={{ ...tk.key, minWidth: '8ch', paddingTop: 4 }}>message </span>
                  <span style={{ ...tk.dim, paddingTop: 4 }}>»</span>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocus('message')}
                    onBlur={() => setFocus(null)}
                    placeholder="what are you building? how can I help?"
                    rows={3}
                    style={{ ...inputStyle('message'), resize: 'vertical', fontFamily: 'inherit' }}
                  />
                </Line>
                <Line style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ ...tk.dim, fontSize: 12 }}>
                    encrypted · POST /api/contact
                  </span>
                  <button
                    type="submit"
                    style={{
                      background: '#7CFFB2',
                      color: '#0E1311',
                      border: 'none',
                      padding: '6px 16px',
                      fontFamily: 'inherit',
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      cursor: 'pointer',
                      boxShadow: '0 0 12px rgba(124,255,178,0.4)',
                    }}
                  >
                    SEND ▸
                  </button>
                </Line>
              </form>
            )}
            <Line style={{ ...tk.faint, marginTop: 10 }}>└────────────────────────────┘</Line>
          </div>
        </div>
      )}
      {stage >= 1 && <DoneTrigger onDone={onDone} ms={700} />}
    </div>
  );
};

// ============================================================
// INTERACTIVE PROMPT (after boot+sequence)
// ============================================================
const COMMANDS = {
  help: () => [
    ['ok', 'available commands:'],
    ['dim', '  whoami        · identity'],
    ['dim', '  about         · profile + counters'],
    ['dim', '  skills        · skill bars'],
    ['dim', '  projects      · projects list'],
    ['dim', '  achievements  · awards'],
    ['dim', '  contact       · contact methods'],
    ['dim', '  clear         · clear log'],
    ['dim', '  date          · current time'],
    ['dim', '  echo <text>   · print text'],
    ['dim', '  sudo make me a coffee  · ☕'],
  ],
  whoami: () => [['ok', `${DATA.hero.name} — ${DATA.hero.role} — ${DATA.hero.location}`]],
  about: () => DATA.glance.map(([k, v]) => ['kv', `${k.padEnd(10)} │ ${v}`]),
  skills: () => DATA.skills.map((c) => ['ok', `${c.title}  »  ${c.items.map((x) => x[0]).join(', ')}`]),
  projects: () => DATA.projects.map((p) => ['ok', `[${p.tag}] ${p.title} — ${p.desc}`]),
  achievements: () => DATA.achievements.map((a) => ['warn', `★ ${a.title} — ${a.meta}`]),
  contact: () => DATA.contact.methods.map(([k, v]) => ['link', `${k} » ${v}`]),
  date: () => [['val', new Date().toString()]],
};

const Interactive = () => {
  const [history, setHistory] = useState([]);
  const [value, setValue] = useState('');
  const [past, setPast] = useState([]);
  const [pi, setPi] = useState(-1);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [history]);

  const submit = (raw) => {
    const cmd = raw.trim();
    const log = [...history, { kind: 'cmd', text: cmd }];
    if (!cmd) {
      setHistory(log);
      return;
    }
    if (cmd === 'clear') {
      setHistory([]);
      setPast([cmd, ...past]);
      return;
    }
    if (cmd.startsWith('echo ')) {
      setHistory([...log, { kind: 'val', text: cmd.slice(5) }]);
    } else if (cmd === 'sudo make me a coffee') {
      setHistory([...log, { kind: 'warn', text: '☕  brewing... done.' }]);
    } else if (COMMANDS[cmd]) {
      const out = COMMANDS[cmd]();
      setHistory([...log, ...out.map(([kind, text]) => ({ kind, text }))]);
    } else {
      setHistory([
        ...log,
        { kind: 'err', text: `command not found: ${cmd}` },
        { kind: 'dim', text: "type 'help' for available commands" },
      ]);
    }
    setPast([cmd, ...past]);
    setPi(-1);
  };

  const onKey = (e) => {
    if (e.key === 'Enter') {
      submit(value);
      setValue('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const ni = Math.min(past.length - 1, pi + 1);
      if (ni >= 0 && past[ni] !== undefined) {
        setPi(ni);
        setValue(past[ni]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const ni = Math.max(-1, pi - 1);
      setPi(ni);
      setValue(ni === -1 ? '' : past[ni]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = Object.keys(COMMANDS).find((k) => k.startsWith(value));
      if (match) setValue(match);
    }
  };

  const styleFor = (kind) => {
    switch (kind) {
      case 'cmd': return null;
      case 'ok': return tk.ok;
      case 'val': return tk.val;
      case 'kv': return tk.val;
      case 'dim': return tk.dim;
      case 'warn': return tk.warn;
      case 'err': return tk.err;
      case 'link': return tk.link;
      default: return tk.val;
    }
  };

  return (
    <div
      ref={scrollRef}
      onClick={() => inputRef.current && inputRef.current.focus()}
      style={{
        marginTop: 14,
        padding: '12px 14px',
        border: '1px solid rgba(124,255,178,0.2)',
        background: 'rgba(124,255,178,0.03)',
        maxHeight: 180,
        overflow: 'auto',
      }}
    >
      <Line style={{ ...tk.dim, marginBottom: 6 }}>
        ── interactive shell · try <span style={tk.flag}>help</span> · ↑↓ history · Tab autocompletes ──
      </Line>
      {history.map((h, i) =>
        h.kind === 'cmd' ? (
          <Line key={i}>
            <Prompt />
            <span style={tk.cmd}>{h.text}</span>
          </Line>
        ) : (
          <Line key={i} style={styleFor(h.kind)}>
            {h.text}
          </Line>
        )
      )}
      <Line style={{ display: 'flex', alignItems: 'center' }}>
        <Prompt />
        <input
          ref={inputRef}
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKey}
          spellCheck={false}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#E8FFE8',
            fontFamily: 'inherit',
            fontSize: 'inherit',
            textShadow: 'inherit',
            caretColor: '#7CFFB2',
          }}
        />
      </Line>
    </div>
  );
};

// ============================================================
// FOOTER
// ============================================================
const Footer = () => (
  <div>
    <Sep char="═" />
    <Line>
      <span style={tk.dim}>© 2026 Abdula Adil — built with care in Abu Dhabi.</span>
      <span style={{ marginLeft: 16, ...tk.flag }}>React · .NET · Semantic Kernel</span>
    </Line>
    <Line>
      <Prompt />
      <Cursor />
    </Line>
  </div>
);

// ============================================================
// CONFIRM DIALOG + WAITING SCREEN
// ============================================================
const ConfirmDialog = ({ onYes, onNo }) => (
  <div
    style={{
      position: 'absolute', inset: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(7, 9, 10, 0.88)',
      backdropFilter: 'blur(3px)',
      animation: 'tk-fadein 400ms ease',
    }}
  >
    <div
      style={{
        border: '1px solid rgba(124,255,178,0.45)',
        background: '#0a0e0c',
        padding: 'clamp(14px, 5vw, 28px) clamp(14px, 5vw, 36px)',
        width: 'min(400px, calc(100% - 24px))',
        boxSizing: 'border-box',
        boxShadow: '0 0 60px rgba(124,255,178,0.08), 0 0 0 1px rgba(124,255,178,0.04)',
        animation: 'tk-fadein 320ms ease',
      }}
    >
      <Line style={{ ...tk.faint, marginBottom: 14, overflow: 'hidden', whiteSpace: 'nowrap' }}>┌─ system.confirm ────────────────────────┐</Line>
      <div style={{ marginBottom: 20 }}>
        <Line style={{ marginBottom: 6 }}>
          <span style={tk.dim}>sys  »</span>{' '}
          <span style={tk.val}>Profile loaded. Ready to display.</span>
        </Line>
        <Line style={{ marginBottom: 6 }}>
          <span style={tk.dim}>auth »</span>{' '}
          <span style={tk.ok}>Access requested: abdula@Mac:~/profile</span>
        </Line>
        <Line>
          <span style={tk.dim}>prompt »</span>{' '}
          <span style={{ ...tk.flag, fontWeight: 700 }}>Proceed to view profile?</span>
        </Line>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button
          onClick={onYes}
          style={{
            background: '#7CFFB2', color: '#0E1311', border: 'none',
            padding: '9px 24px', fontFamily: 'inherit', fontSize: 13,
            fontWeight: 700, letterSpacing: '0.1em', cursor: 'pointer',
            boxShadow: '0 0 16px rgba(124,255,178,0.45)',
            flex: '1 1 auto',
          }}
        >
          YES ▸
        </button>
        <button
          onClick={onNo}
          style={{
            background: 'transparent', color: 'rgba(124,255,178,0.45)',
            border: '1px solid rgba(124,255,178,0.22)',
            padding: '9px 24px', fontFamily: 'inherit', fontSize: 13,
            fontWeight: 700, letterSpacing: '0.1em', cursor: 'pointer',
            flex: '1 1 auto',
          }}
        >
          NO ×
        </button>
      </div>
      <Line style={{ ...tk.faint, marginTop: 14, overflow: 'hidden', whiteSpace: 'nowrap' }}>└─────────────────────────────────────────┘</Line>
    </div>
  </div>
);

const WaitingScreen = ({ onClick }) => (
  <div onClick={onClick} style={{ cursor: 'pointer', userSelect: 'none', padding: '4px 0' }}>
    <Line style={{ marginBottom: 6 }}>
      <span style={tk.err}>✕</span>
      <span style={{ ...tk.dim, marginLeft: 8 }}>access denied — profile hidden by user.</span>
    </Line>
    <Line style={{ marginBottom: 6 }}>
      <span style={tk.warn}>●</span>
      <span style={{ ...tk.dim, marginLeft: 8 }}>initialization paused. process standing by...</span>
    </Line>
    <ProgressLine label="awaiting user confirmation" instant />
    <Line style={{ marginTop: 18 }}>
      <span style={{ ...tk.faint, animation: 'tk-blink 1.2s steps(1) infinite' }}>
        ▸ click anywhere to reveal profile
      </span>
      <Cursor />
    </Line>
  </div>
);

// ============================================================
// SIDE PORTRAIT CARD
// ============================================================
const SidePortrait = ({ revealed }) => {
  const [glitch, setGlitch] = useState(false);
  useEffect(() => {
    if (!revealed) return;
    const id = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 140);
    }, 5400);
    return () => clearInterval(id);
  }, [revealed]);
  return (
    <div
      className="tk-side"
      style={{
        padding: '14px',
        borderRight: '1px solid rgba(124,255,178,0.18)',
        background: 'rgba(124,255,178,0.025)',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        height: '100%',
        overflow: 'auto',
      }}
    >
      <Line className="tk-side-label" style={{ ...tk.dim, fontSize: 11 }}>
        {revealed ? '// id_card.png' : '// id_card.png [LOCKED]'}
      </Line>
      <div
        className="tk-portrait"
        style={{
          position: 'relative',
          aspectRatio: '1 / 1',
          border: `1px solid ${revealed ? 'rgba(124,255,178,0.3)' : 'rgba(124,255,178,0.15)'}`,
          overflow: 'hidden',
          background: '#000',
        }}
      >
        {revealed ? (
          <img
            src={abdulaPng.src}
            alt="Abdula Adil"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'grayscale(0.2) contrast(1.05) brightness(0.92) sepia(0.18) hue-rotate(70deg) saturate(1.4)',
              transform: glitch ? 'translateX(2px)' : 'translateX(0)',
              transition: 'transform 80ms',
              mixBlendMode: 'screen',
            }}
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#050706',
              color: 'rgba(124,255,178,0.2)',
              fontSize: 52,
              fontWeight: 700,
              animation: 'tk-blink 2.4s steps(1) infinite',
              userSelect: 'none',
            }}
          >
            ?
          </div>
        )}
        {/* scanline overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'repeating-linear-gradient(to bottom, rgba(0,0,0,0) 0, rgba(0,0,0,0) 2px, rgba(0,0,0,0.35) 3px, rgba(0,0,0,0) 4px)',
            mixBlendMode: 'multiply',
            pointerEvents: 'none',
          }}
        />
        {/* green tint */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at center, rgba(124,255,178,0.12), rgba(124,255,178,0.0) 65%)',
            pointerEvents: 'none',
          }}
        />
        {/* corner brackets */}
        {[
          { top: 4, left: 4, b: 'top left' },
          { top: 4, right: 4, b: 'top right' },
          { bottom: 4, left: 4, b: 'bottom left' },
          { bottom: 4, right: 4, b: 'bottom right' },
        ].map((c, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: c.top,
              left: c.left,
              right: c.right,
              bottom: c.bottom,
              width: 12,
              height: 12,
              borderTop: c.b.includes('top') ? `2px solid ${revealed ? '#7CFFB2' : 'rgba(124,255,178,0.3)'}` : 'none',
              borderBottom: c.b.includes('bottom') ? `2px solid ${revealed ? '#7CFFB2' : 'rgba(124,255,178,0.3)'}` : 'none',
              borderLeft: c.b.includes('left') ? `2px solid ${revealed ? '#7CFFB2' : 'rgba(124,255,178,0.3)'}` : 'none',
              borderRight: c.b.includes('right') ? `2px solid ${revealed ? '#7CFFB2' : 'rgba(124,255,178,0.3)'}` : 'none',
            }}
          />
        ))}
        {/* badge */}
        <div
          className="tk-live-badge"
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            padding: '2px 8px',
            background: 'rgba(0,0,0,0.6)',
            border: `1px solid ${revealed ? '#7CFFB2' : 'rgba(124,255,178,0.3)'}`,
            fontSize: 10,
            letterSpacing: '0.12em',
            color: revealed ? '#7CFFB2' : 'rgba(124,255,178,0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: revealed ? '#7CFFB2' : 'rgba(124,255,178,0.3)',
              boxShadow: revealed ? '0 0 6px #7CFFB2' : 'none',
              animation: revealed ? 'tk-blink 1.4s infinite' : 'none',
            }}
          />
          {revealed ? 'LIVE' : '???'}
        </div>
      </div>
      <div className="tk-side-name">
        <Line style={{ ...revealed ? tk.ok : tk.faint, fontWeight: 700, fontSize: 14 }}>
          {revealed ? 'Abdula Adil' : '[IDENTITY HIDDEN]'}
        </Line>
        <Line style={{ ...tk.dim, fontSize: 12 }}>
          {revealed ? 'full-stack · ai engineer' : '???'}
        </Line>
      </div>
      {revealed && (
        <div className="tk-meta" style={{ borderTop: '1px solid rgba(124,255,178,0.15)', paddingTop: 8 }}>
          <Line style={{ ...tk.dim, fontSize: 11 }}>NODE</Line>
          <Line style={{ ...tk.val, fontSize: 12 }}>Abu Dhabi · UAE</Line>
          <Line style={{ ...tk.dim, fontSize: 11, marginTop: 6 }}>EMPLOYER</Line>
          <Line style={{ ...tk.val, fontSize: 12 }}>Velosi Asset Integrity</Line>
          <Line style={{ ...tk.dim, fontSize: 11, marginTop: 6 }}>STATUS</Line>
          <Line style={{ ...tk.ok, fontSize: 12 }}>● Software Engineer</Line>
          <Line style={{ ...tk.dim, fontSize: 11, marginTop: 6 }}>STACK</Line>
          <div className="tk-stack-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
            {['React', 'RN', 'Angular', '.NET', 'EF', 'SK'].map((t) => (
              <span
                key={t}
                style={{
                  fontSize: 11,
                  padding: '2px 6px',
                  border: '1px solid rgba(124,255,178,0.25)',
                  color: '#A8FFD0',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
      {revealed && (
        <div className="tk-fingerprint" style={{ marginTop: 'auto', borderTop: '1px solid rgba(124,255,178,0.15)', paddingTop: 8 }}>
          <Line style={{ ...tk.dim, fontSize: 11 }}>// fingerprint</Line>
          <Line style={{ ...tk.faint, fontSize: 10, fontFamily: 'monospace', wordBreak: 'break-all' }}>
            7c:ff:b2:5a:c8:fa:e8:ff:e8:9a:e6:b4:a8:ff:d0
          </Line>
        </div>
      )}
    </div>
  );
};

// ============================================================
// AI CHATBOT — Adil-AI
// ============================================================
const SYSTEM_PROMPT = `You are Adil-AI, a friendly assistant embedded on Abdula Adil's portfolio terminal.
Answer visitors' questions about Abdula on his behalf in a calm, warm, confident voice. Keep replies CONCISE (2-4 sentences max).
Speak in third-person ("Abdula has…", "He's built…") — represent him, don't impersonate him.

Facts about Abdula Adil:
- Full Stack Developer & AI Engineer at Velosi Asset Integrity, Abu Dhabi, UAE (1.5+ years)
- Current project: VAIL-Plant (risk-based inspection & asset integrity) — actively shipping AI features
- AI work (VAIL-Plant only): Semantic Kernel orchestration, Ollama integration, model fine-tuning on inspection data
- Other platforms: VAIL-ERP (enterprise resource planning), VAIL-AIPS (inspection planning) — built as React + .NET full-stack
- Stack: React, React Native (CLI & Expo), Angular, .NET Web API, Entity Framework, SQL Server, C#, Semantic Kernel, Ollama
- DevOps: Docker, Kubernetes, CI/CD pipelines
- Architecture: Repository Pattern, CQRS, Clean Architecture
- Awards: Employee of the Month twice at Velosi
- International: delivered 4-day on-site workshop in Algeria for Sonatrach field engineers
- Open to: full-stack, mobile, and AI engineering roles
- Contact: form on this site, LinkedIn, GitHub

If asked about hobbies/personal life/salary, politely redirect to professional work and the contact section.
Never use markdown. Just plain conversational text.`;

const AdilAI = ({ revealed }) => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi — I\'m Adil-AI. Ask me anything about Abdula\'s work, stack, or projects.' },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, busy]);

  const send = async (overrideText) => {
    const q = (overrideText !== undefined ? overrideText : input).trim();
    if (!q || busy) return;
    const newMsgs = [...messages, { role: 'user', text: q }];
    setMessages(newMsgs);
    setInput('');
    setBusy(true);

    try {
      if (window.claude && typeof window.claude.complete === 'function') {
        const conv = newMsgs
          .map((m) => `${m.role === 'user' ? 'Visitor' : 'Adil-AI'}: ${m.text}`)
          .join('\n');
        const prompt = `${SYSTEM_PROMPT}\n\nConversation so far:\n${conv}\n\nReply as Adil-AI (2-4 sentences, plain text):`;
        const reply = await window.claude.complete(prompt);
        setMessages([...newMsgs, { role: 'assistant', text: (reply || '').trim() || '...' }]);
      } else {
        // fallback canned responses
        const canned = fallbackReply(q);
        await new Promise((r) => setTimeout(r, 600));
        setMessages([...newMsgs, { role: 'assistant', text: canned }]);
      }
    } catch {
      setMessages([
        ...newMsgs,
        { role: 'assistant', text: 'Hmm — comms blip. Try again, or reach Abdula via the contact form below.' },
      ]);
    } finally {
      setBusy(false);
    }
  };

  const onKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  if (!revealed) {
    return (
      <div
        className="tk-chat"
        style={{
          borderLeft: '1px solid rgba(124,255,178,0.12)',
          background: 'rgba(124,255,178,0.015)',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          minHeight: 0,
          overflow: 'hidden',
        }}
      >
        <div style={{ padding: '10px 14px', borderBottom: '1px solid rgba(124,255,178,0.12)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(124,255,178,0.2)' }} />
          <Line style={{ ...tk.faint, fontSize: 12, flex: 1 }}>ADIL-AI · v1.0</Line>
          <Line style={{ ...tk.faint, fontSize: 10 }}>locked</Line>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 20 }}>
          <div style={{ fontSize: 28, color: 'rgba(124,255,178,0.15)', userSelect: 'none' }}>⬡</div>
          <Line style={{ ...tk.faint, fontSize: 11, textAlign: 'center' }}>AI assistant locked</Line>
          <Line style={{ ...tk.faint, fontSize: 10, textAlign: 'center' }}>confirm profile access to enable</Line>
        </div>
      </div>
    );
  }

  return (
    <div
      className="tk-chat"
      style={{
        borderLeft: '1px solid rgba(124,255,178,0.18)',
        background: 'rgba(124,255,178,0.025)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        minHeight: 0,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          padding: '10px 14px',
          borderBottom: '1px solid rgba(124,255,178,0.18)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#7CFFB2',
            boxShadow: '0 0 8px #7CFFB2',
            animation: 'tk-blink 1.4s infinite',
          }}
        />
        <Line style={{ ...tk.heading, fontSize: 12, flex: 1 }}>ADIL-AI · v1.0</Line>
        <Line style={{ ...tk.dim, fontSize: 10 }}>llm online</Line>
      </div>
      <div
        ref={scrollRef}
        className="tk-chat-messages"
        style={{ flex: 1, minHeight: 0, overflow: 'auto', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              animation: 'tk-fadein 280ms ease',
              maxWidth: '92%',
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
            }}
          >
            <div style={{ ...tk.dim, fontSize: 10, marginBottom: 2 }}>
              {m.role === 'user' ? 'you' : 'adil-ai'}
            </div>
            <div
              style={{
                padding: '8px 10px',
                fontSize: 12.5,
                lineHeight: 1.5,
                border: `1px solid ${m.role === 'user' ? 'rgba(255,213,107,0.3)' : 'rgba(124,255,178,0.25)'}`,
                background: m.role === 'user' ? 'rgba(255,213,107,0.05)' : 'rgba(124,255,178,0.04)',
                color: m.role === 'user' ? '#FFD56B' : '#E8FFE8',
                whiteSpace: 'pre-wrap',
              }}
            >
              {m.text}
            </div>
          </div>
        ))}
        {busy && (
          <div style={{ alignSelf: 'flex-start', maxWidth: '92%' }}>
            <div style={{ ...tk.dim, fontSize: 10, marginBottom: 2 }}>adil-ai</div>
            <div
              style={{
                padding: '8px 10px',
                fontSize: 12.5,
                border: '1px solid rgba(124,255,178,0.25)',
                background: 'rgba(124,255,178,0.04)',
                color: '#7CFFB2',
              }}
            >
              <ThinkingDots />
            </div>
          </div>
        )}
      </div>
      <div style={{ padding: '10px 12px', borderTop: '1px solid rgba(124,255,178,0.18)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
          {['What does Abdula build?', 'AI stack?', 'Mobile apps?', 'Architecture?', 'Achievements?', 'How to contact?'].map((s) => (
            <span
              key={s}
              onClick={() => !busy && send(s)}
              style={{
                fontSize: 10.5,
                padding: '2px 6px',
                border: '1px solid rgba(124,255,178,0.2)',
                color: '#9AE6B4',
                cursor: 'pointer',
              }}
            >
              {s}
            </span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end' }}>
          <span style={{ ...tk.prompt, paddingTop: 4 }}>›</span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            placeholder={busy ? 'thinking…' : 'ask about projects, stack, availability…'}
            rows={2}
            disabled={busy}
            style={{
              flex: 1,
              background: 'rgba(124,255,178,0.04)',
              border: '1px solid rgba(124,255,178,0.2)',
              outline: 'none',
              color: '#E8FFE8',
              fontFamily: 'inherit',
              fontSize: 12.5,
              padding: '6px 8px',
              caretColor: '#7CFFB2',
              resize: 'none',
            }}
          />
          <button
            onClick={send}
            disabled={busy || !input.trim()}
            style={{
              background: busy ? 'rgba(124,255,178,0.2)' : '#7CFFB2',
              color: '#0E1311',
              border: 'none',
              padding: '6px 12px',
              fontFamily: 'inherit',
              fontSize: 12,
              fontWeight: 700,
              cursor: busy ? 'not-allowed' : 'pointer',
              alignSelf: 'stretch',
            }}
          >
            ▸
          </button>
        </div>
      </div>
    </div>
  );
};

const ThinkingDots = () => {
  const [n, setN] = useState(1);
  useEffect(() => {
    const id = setInterval(() => setN((x) => (x % 3) + 1), 380);
    return () => clearInterval(id);
  }, []);
  return <span>thinking{'.'.repeat(n)}</span>;
};

const fallbackReply = (q) => {
  const s = q.toLowerCase();
  if (/project|build|work/.test(s)) return 'Abdula is currently shipping AI features on VAIL-Plant (risk-based inspection) — Semantic Kernel, Ollama, and model fine-tuning. He also built VAIL-ERP and VAIL-AIPS as React + .NET full-stack platforms, plus a React Native field app.';
  if (/ai|llm|semantic|ollama|fine.?tun/.test(s)) return 'He does real AI engineering — integrating Semantic Kernel and Ollama into VAIL-Plant\'s .NET backend, fine-tuning models on inspection data, and building AI-assisted planning features for field engineers.';
  if (/avail|hire|open|role/.test(s)) return 'Yes, he\'s open to full-stack, mobile, and AI engineering roles. Drop a note via the contact form below and he typically replies within a day.';
  if (/stack|tech/.test(s)) return 'His core stack: React, React Native, Angular, .NET Web API, Entity Framework, SQL Server, C#, Semantic Kernel, Ollama — plus Docker/K8s on the ops side.';
  if (/mobile|react native|expo/.test(s)) return 'Abdula ships React Native apps for both CLI and Expo targets — offline-first field capture, photo annotation, geo-tagging, and conflict-resolving sync. Shared UI kit across both targets, tuned for low-end field devices.';
  if (/architect|pattern|cqrs|clean/.test(s)) return 'He applies Clean Architecture across his .NET backends — Repository + Unit-of-Work for data access, CQRS for read/write separation (cut query time ~40% on VAIL-Plant), and strict layering to keep domain logic testable.';
  if (/award|achiev/.test(s)) return 'He\'s been Employee of the Month twice at Velosi and delivered a 4-day on-site workshop in Algeria for Sonatrach\'s field engineers.';
  if (/contact|reach|email|linkedin|github/.test(s)) return 'Best way to reach Abdula is via the contact form on this page — he typically replies within 24 hours. You can also find him on LinkedIn (/in/abdula-adil) and GitHub (/abdula-adil).';
  return 'Abdula is a full-stack developer & AI engineer at Velosi in Abu Dhabi — currently building AI features on VAIL-Plant with Semantic Kernel, Ollama, and fine-tuning. Ask me about his stack, projects, or availability.';
};

// ============================================================
// MAIN
// ============================================================
const STAGES = ['boot', 'hero', 'about', 'skills', 'projects', 'achievements', 'contact', 'shell'];

const Terminal = () => {
  const [stage, setStage] = useState(0);
  const [confirmed, setConfirmed] = useState(null); // null=pending | true=yes | false=no
  const scrollRef = useRef(null);

  const next = useCallback(() => setStage((s) => Math.min(STAGES.length - 1, s + 1)), []);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') {
        setConfirmed(true);
        setStage(STAGES.length - 1);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // Auto-scroll as new sections appear
  // Desktop: tk-main is scroll container (overflow: auto)
  // Mobile: overflow: visible on tk-main, window is scroll container
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }, [stage]);

  const reveal = (i) => stage >= i;

  return (
    <div
      className="tk-terminal"
      style={{
        background: '#0E1311',
        color: '#E8FFE8',
        fontFamily: '"JetBrains Mono", "Fira Code", "Courier New", ui-monospace, monospace',
        fontSize: 13.5,
        lineHeight: 1.55,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        textShadow: '0 0 5px rgba(124, 255, 178, 0.32)',
        position: 'relative',
      }}
    >
      {stage < STAGES.length - 1 && confirmed !== false && (
        <div style={{
          position: 'absolute',
          bottom: 36,
          right: 18,
          zIndex: 10,
          color: 'rgba(124,255,178,0.3)',
          fontSize: 10.5,
          letterSpacing: '0.1em',
          pointerEvents: 'none',
          userSelect: 'none',
        }}>
          ESC · skip
        </div>
      )}
      {stage >= 1 && confirmed === null && (
        <ConfirmDialog
          onYes={() => setConfirmed(true)}
          onNo={() => setConfirmed(false)}
        />
      )}
      <WindowChrome />
      <StatusBar position="top" stage={STAGES[stage].toUpperCase()} />

      <div className="tk-shell" style={{ flex: 1, display: 'grid', gridTemplateColumns: '210px 1fr 320px', minHeight: 0 }}>
        <SidePortrait revealed={confirmed === true} />
        <div
          ref={scrollRef}
          className="tk-main"
          style={{
            padding: '20px 26px 24px',
            overflow: 'auto',
            minHeight: 0,
          }}
        >
        {/* Boot */}
        {stage === 0 && <Boot onDone={next} />}

        {/* Declined — idle waiting screen */}
        {stage >= 1 && confirmed === false && (
          <WaitingScreen onClick={() => setConfirmed(true)} />
        )}

        {/* Profile — gated on confirmation */}
        {confirmed === true && reveal(1) && stage > 0 && (
          <div style={{ marginTop: 0 }}>
            <Hero onDone={next} />
          </div>
        )}

        {confirmed === true && reveal(2) && (
          <div style={{ marginTop: 18 }}>
            <Sep />
            <About onDone={next} />
          </div>
        )}

        {confirmed === true && reveal(3) && (
          <div style={{ marginTop: 18 }}>
            <Sep />
            <Skills onDone={next} />
          </div>
        )}

        {confirmed === true && reveal(4) && (
          <div style={{ marginTop: 18 }}>
            <Sep />
            <Projects onDone={next} />
          </div>
        )}

        {confirmed === true && reveal(5) && (
          <div style={{ marginTop: 18 }}>
            <Sep />
            <Achievements onDone={next} />
          </div>
        )}

        {confirmed === true && reveal(6) && (
          <div style={{ marginTop: 18 }}>
            <Sep />
            <Contact onDone={next} />
          </div>
        )}

        {confirmed === true && reveal(7) && (
          <div style={{ marginTop: 18 }}>
            <Sep />
            <Interactive />
            <div style={{ marginTop: 14 }}>
              <Footer />
            </div>
          </div>
        )}
      </div>
        <AdilAI revealed={confirmed === true} />
      </div>

      <StatusBar position="bottom" stage={STAGES[stage].toUpperCase()} />
    </div>
  );
};

export default Terminal;
