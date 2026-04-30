"use client";

import { useState, useEffect } from "react";

type Variant = "validator" | "naas" | "rpc" | "cluster";

export function InfraVisual({ variant }: { variant: Variant }) {
  switch (variant) {
    case "validator":
      return <ValidatorVisual />;
    case "naas":
      return <NaasVisual />;
    case "rpc":
      return <RpcVisual />;
    case "cluster":
      return <ClusterVisual />;
  }
}

// ─── shared dotted background ────────────────────────────────────────────────
function DottedBg({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.6" fill="rgba(255,255,255,0.07)" />
        </pattern>
      </defs>
      <rect width="400" height="180" fill={`url(#${id})`} />
    </>
  );
}

// ─── 01 Validator — two-region rack with heartbeats ──────────────────────────
function ValidatorVisual() {
  const [tick, setTick] = useState(19482711);
  useEffect(() => {
    const t = setInterval(() => setTick((v) => v + 1), 1200);
    return () => clearInterval(t);
  }, []);

  function Rack({ x, label, primary }: { x: number; label: string; primary: boolean }) {
    return (
      <g>
        {/* rack frame */}
        <rect
          x={x} y={32} width={132} height={132} rx={6}
          fill="#161616"
          stroke={primary ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.15)"}
        />
        {/* region label */}
        <text x={x} y={22} fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#A1A1AA" letterSpacing="1">
          {label}
        </text>
        {/* PRIMARY / STANDBY badge */}
        <g transform={`translate(${x + 132}, 20)`}>
          <rect
            x="-58" y="-10" width="58" height="14" rx="2"
            fill={primary ? "rgba(134,239,172,0.14)" : "rgba(255,255,255,0.04)"}
            stroke={primary ? "rgba(134,239,172,0.4)" : "rgba(255,255,255,0.2)"}
          />
          <circle cx="-48" cy="-3" r="2" fill={primary ? "#86EFAC" : "rgba(255,255,255,0.35)"} />
          <text x="-40" y="0" fontFamily="JetBrains Mono, monospace" fontSize="7" fill={primary ? "#86EFAC" : "#71717A"} letterSpacing="0.6">
            {primary ? "PRIMARY" : "STANDBY"}
          </text>
        </g>
        {/* rack units */}
        {[0, 1, 2, 3].map((i) => {
          const active = primary ? i < 3 : i === 0;
          return (
            <g key={i} transform={`translate(${x + 8}, ${44 + i * 28})`}>
              <rect width={116} height={22} rx={3} fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.12)" />
              <circle cx={9} cy={11} r={2.5} fill={active ? "#86EFAC" : "rgba(255,255,255,0.2)"} />
              {active && primary && (
                <circle cx={9} cy={11} r={2.5} fill="#86EFAC" opacity="0.25">
                  <animate attributeName="r" from="2.5" to="8" dur="1.6s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.4" to="0" dur="1.6s" repeatCount="indefinite" />
                </circle>
              )}
              <text x={18} y={14} fontFamily="JetBrains Mono, monospace" fontSize="8" fill={active ? "#FAFAFA" : "#52525B"}>
                {["val-001", "val-002", "val-003", "val-004"][i]}
              </text>
              <rect x={66} y={9} width={38} height={4} rx={1} fill="rgba(255,255,255,0.06)" />
              <rect x={66} y={9} width={active ? 38 - i * 2 : 6} height={4} rx={1} fill={active ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.15)"} />
            </g>
          );
        })}
      </g>
    );
  }

  return (
    <svg
      viewBox="0 0 400 180"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      aria-hidden
    >
      <DottedBg id="validator-dots" />
      <Rack x={22} label="us-east-1" primary={true} />
      <Rack x={246} label="eu-central-1" primary={false} />

      {/* sync link */}
      <g>
        <line x1={154} y1={100} x2={246} y2={100} stroke="rgba(255,255,255,0.2)" strokeDasharray="3 4" strokeWidth="1" />
        <circle r="2.5" fill="#fff">
          <animateMotion dur="2s" repeatCount="indefinite" path="M154 100 L246 100" />
        </circle>
        <text x={200} y={92} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#71717A">sync</text>
      </g>

      {/* block height ticker + uptime */}
      <g>
        <text x={22} y={172} fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A">
          {"block "}
          <tspan fill="#FAFAFA">{tick.toLocaleString()}</tspan>
        </text>
        <text x={378} y={172} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A">
          {"uptime "}
          <tspan fill="#86EFAC">99.997%</tspan>
        </text>
      </g>
    </svg>
  );
}

// ─── 02 NaaS — chain constellation with live data ────────────────────────────
const NAAS_CHAINS = [
  { k: "ETH",  tps: "18",   x: 80,  y: 58,  r: 22 },
  { k: "SOL",  tps: "2.4k", x: 200, y: 42,  r: 26 },
  { k: "ARB",  tps: "42",   x: 320, y: 58,  r: 20 },
  { k: "AZT",  tps: "6",    x: 60,  y: 130, r: 18 },
  { k: "COS",  tps: "84",   x: 170, y: 128, r: 20 },
  { k: "CANT", tps: "22",   x: 280, y: 128, r: 19 },
  { k: "SYM",  tps: "—",    x: 355, y: 132, r: 14 },
];

function NaasVisual() {
  return (
    <svg
      viewBox="0 0 400 180"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      aria-hidden
    >
      <DottedBg id="naas-dots" />

      {/* connecting mesh */}
      <g stroke="rgba(255,255,255,0.08)" strokeWidth="0.7" fill="none">
        <path d="M80 58 L200 42 L320 58 M80 58 L170 128 M200 42 L170 128 L280 128 M320 58 L280 128 M280 128 L360 130 M60 130 L170 128" />
      </g>

      {/* center hub */}
      <g>
        <circle cx={200} cy={90} r={5} fill="#fff" />
        <circle cx={200} cy={90} r={5} fill="#fff" opacity="0.3">
          <animate attributeName="r" from="5" to="26" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" from="0.35" to="0" dur="2.8s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* spokes from hub to chain nodes */}
      {NAAS_CHAINS.map((c) => (
        <line
          key={`l-${c.k}`}
          x1={200} y1={90} x2={c.x} y2={c.y}
          stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" strokeDasharray="2 3"
        />
      ))}

      {/* chain node pills */}
      {NAAS_CHAINS.map((c) => (
        <g key={c.k} transform={`translate(${c.x}, ${c.y})`}>
          <circle r={c.r} fill="#161616" stroke="rgba(255,255,255,0.25)" />
          <text y="-2" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="500" fill="#fff">{c.k}</text>
          <text y="9" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#71717A">{c.tps}</text>
        </g>
      ))}

      {/* footer readout */}
      <g>
        <text x={22} y={172} fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A">
          <tspan fill="#FAFAFA">50+ networks</tspan>
          {" · archive · indexed"}
        </text>
        <text x={378} y={172} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A">
          <tspan fill="#86EFAC">{"● "}</tspan>
          {" in sync"}
        </text>
      </g>
    </svg>
  );
}

// ─── 03 RPC — global edge map with latency rings ─────────────────────────────
const RPC_POPS = [
  { k: "NYC", x: 110, y: 70,  ms: "4ms"   },
  { k: "LON", x: 205, y: 58,  ms: "36ms"  },
  { k: "FRA", x: 230, y: 72,  ms: "42ms"  },
  { k: "SIN", x: 310, y: 100, ms: "78ms"  },
  { k: "TYO", x: 340, y: 78,  ms: "92ms"  },
  { k: "SAO", x: 150, y: 130, ms: "58ms"  },
  { k: "SYD", x: 345, y: 130, ms: "105ms" },
  { k: "SFO", x: 65,  y: 85,  ms: "22ms"  },
];

function RpcVisual() {
  const [hi, setHi] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setHi((h) => (h + 1) % RPC_POPS.length), 1100);
    return () => clearInterval(t);
  }, []);

  return (
    <svg
      viewBox="0 0 400 180"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      aria-hidden
    >
      <DottedBg id="rpc-dots" />

      {/* faint continent shapes */}
      <g fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.07)" strokeWidth="0.5">
        <path d="M20 60 Q70 50 120 58 T200 65 L200 100 Q160 105 120 100 T40 95 Z" />
        <path d="M205 55 Q250 48 290 60 T370 70 L370 105 Q320 108 280 100 T215 95 Z" />
        <path d="M100 115 Q140 110 170 125 T210 140 L210 155 Q170 155 140 150 T100 145 Z" />
        <path d="M300 115 Q330 115 355 128 T380 145 L380 155 Q345 150 320 140 Z" />
      </g>

      {/* connection arcs from NYC origin */}
      <g>
        {RPC_POPS.slice(1).map((p, i) => (
          <path
            key={p.k}
            d={`M 110 70 Q ${(110 + p.x) / 2} ${Math.min(110, p.y) - 28} ${p.x} ${p.y}`}
            stroke={i === hi - 1 ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.14)"}
            strokeWidth="0.8"
            fill="none"
          />
        ))}
      </g>

      {/* PoP nodes */}
      {RPC_POPS.map((p, i) => {
        const isActive = i === hi;
        return (
          <g key={p.k} transform={`translate(${p.x}, ${p.y})`}>
            {isActive && (
              <circle r="4" fill="#fff" opacity="0.3">
                <animate attributeName="r" from="4" to="18" dur="1.1s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.4" to="0" dur="1.1s" repeatCount="indefinite" />
              </circle>
            )}
            <circle
              r={i === 0 ? 4 : 3}
              fill={isActive ? "#fff" : i === 0 ? "#fff" : "rgba(255,255,255,0.55)"}
              stroke={i === 0 ? "rgba(255,255,255,0.4)" : "none"}
              strokeWidth={i === 0 ? 3 : 0}
            />
            <text
              x={i === 0 ? 8 : 6} y={-5}
              fontFamily="JetBrains Mono, monospace" fontSize="7.5"
              fill={isActive ? "#FAFAFA" : "#71717A"}
              letterSpacing="0.4"
            >
              {p.k}
            </text>
            {isActive && (
              <text x={i === 0 ? 8 : 6} y={5} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#86EFAC">
                {p.ms}
              </text>
            )}
          </g>
        );
      })}

      {/* bottom latency readout bar */}
      <g>
        <rect x={20} y={152} width={360} height={18} rx={3} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" />
        <text x={28} y={164} fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A">
          {"p50 "}<tspan fill="#FAFAFA">38ms</tspan>
        </text>
        <text x={110} y={164} fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A">
          {"p99 "}<tspan fill="#FAFAFA">92ms</tspan>
        </text>
        <text x={195} y={164} fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A">
          {"edges "}<tspan fill="#FAFAFA">28</tspan>
        </text>
        <text x={372} y={164} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#86EFAC">
          ● live
        </text>
      </g>
    </svg>
  );
}

// ─── 04 Clusters — isolated private topology ─────────────────────────────────
const CLUSTER_COLS = [
  { r: "us-east",      x: 42,  nodes: 4, active: [0, 1, 2] },
  { r: "eu-central",   x: 154, nodes: 4, active: [0, 1, 2, 3] },
  { r: "ap-southeast", x: 266, nodes: 3, active: [0, 1] },
];

function ClusterVisual() {
  return (
    <svg
      viewBox="0 0 400 180"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      aria-hidden
    >
      <DottedBg id="cluster-dots" />

      {/* private network boundary */}
      <rect x={22} y={22} width={356} height={136} rx={10} fill="none" stroke="rgba(255,255,255,0.22)" strokeDasharray="4 5" strokeWidth="1" />
      <g transform="translate(32, 12)">
        <rect width="110" height="18" rx="3" fill="#0A0A0A" stroke="rgba(255,255,255,0.22)" />
        <text x="8" y="12" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#A1A1AA" letterSpacing="0.5">PRIVATE · acme-prod</text>
      </g>

      {/* control plane bar */}
      <g transform="translate(42, 38)">
        <rect width={316} height={22} rx={4} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" />
        <text x="10" y="15" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#71717A" letterSpacing="0.6">CONTROL PLANE</text>
        <circle cx={250} cy={11} r={2} fill="#86EFAC" />
        <text x={258} y={14} fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#71717A">autoscale</text>
      </g>

      {/* region columns */}
      {CLUSTER_COLS.map((col) => (
        <g key={col.r} transform={`translate(${col.x}, 68)`}>
          <text x={56} y={8} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#71717A" letterSpacing="0.6">
            {col.r.toUpperCase()}
          </text>
          <rect y={12} width={112} height={72} rx={4} fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" />
          {Array.from({ length: col.nodes }).map((_, i) => {
            const isActive = col.active.includes(i);
            const y = 20 + i * 14;
            return (
              <g key={i} transform={`translate(8, ${y})`}>
                <rect
                  width={96} height={10} rx={2}
                  fill={isActive ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.02)"}
                  stroke={isActive ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.1)"}
                />
                <circle cx={6} cy={5} r={2} fill={isActive ? "#86EFAC" : "rgba(255,255,255,0.2)"} />
                <text x={14} y={7.5} fontFamily="JetBrains Mono, monospace" fontSize="6.5" fill={isActive ? "#A1A1AA" : "#52525B"}>
                  {`node-${(i + 1).toString().padStart(2, "0")}`}
                </text>
                {isActive && (
                  <>
                    <rect x={58} y={3.5} width={32} height={3} rx={1} fill="rgba(255,255,255,0.06)" />
                    <rect x={58} y={3.5} width={32 - i * 4} height={3} rx={1} fill="rgba(255,255,255,0.5)" />
                  </>
                )}
              </g>
            );
          })}
        </g>
      ))}

      {/* inter-region peering links */}
      <g stroke="rgba(255,255,255,0.16)" strokeWidth="0.8" fill="none" strokeDasharray="2 3">
        <line x1={154} y1={104} x2={196} y2={104} />
        <line x1={266} y1={104} x2={308} y2={104} />
      </g>

      {/* footer */}
      <text x={28} y={172} fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#71717A">
        isolated VPC · private peering · no shared tenancy
      </text>
    </svg>
  );
}
