export const hero = {
  eyebrow: "§ 01 — The Operations Desk",
  headline: {
    // Three beats. Rhythm matters.
    core: "Institutional infrastructure",
    coreB: "for every protocol —",
    agentic: "operated like it's Tuesday.",
  },
  sub: "Validator operations, low-latency RPC, and agent-native endpoints for 50+ mainnets. 99.99% SLA. Zero slashing on record.",
  primaryCta: { label: "Talk to the operations desk", href: "/contact" },
  secondaryCta: { label: "See live SLA", href: "#proof" },
  // Live telemetry strings — displayed in OpsDesk panel.
  // All values are seeded server-side; the "last block" line
  // increments client-side as a gentle ticker.
  telemetry: {
    heading: "LIVE · OPS DESK",
    rows: [
      { label: "Networks online",       value: "52 / 52",        tone: "live" as const },
      { label: "Validators signing",    value: "1,284",          tone: "ink" as const },
      { label: "RPC p50 (global)",      value: "37 ms",          tone: "ink" as const },
      { label: "Incidents (90d)",       value: "0",              tone: "ink" as const },
    ],
    tickerLabel: "Last block signed",
    tickerNetwork: "Ethereum",
  },
};

export const protocolOps = {
  eyebrow: "Primary Product",
  title: "Validators, operated as a production system.",
  sub: "L1s, L2s, and AVSs contract us to run their validators so their networks decentralize without regressing on uptime, signer security, or attestation performance. Genesis-set eligible across every major protocol family.",
  capabilities: [
    {
      headline: "We ship before mainnet does.",
      title: "Genesis-set ready",
      body: "Validator clusters stood up before mainnet launch, carrying the same keys and operational posture through day one. No migration window. No reset of history.",
    },
    {
      headline: "Zero slashing. Not a goal. A record.",
      title: "Zero slashing, by design",
      body: "HSM-backed keys, double-sign guards, remote-signer isolation. Zero slashing incidents across every mainnet we've ever operated — read that again.",
    },
    {
      headline: "We vote the way your community asks us to.",
      title: "Aligned with governance",
      body: "On upgrades and incidents, you get protocol engineers on call — not a ticket queue. Voting policy published in advance; deviations require written approval.",
    },
    {
      headline: "A public dashboard. Not a quarterly PDF.",
      title: "Audit-ready reporting",
      body: "Uptime, rewards, attestation rates, missed blocks — exposed live. SOC 2 Type II audited; full report available under NDA.",
    },
    {
      headline: "Keys stay in the HSM. Always.",
      title: "Signer custody",
      body: "SOC 2-aligned operations. Third-party audited infrastructure. Signing keys isolated in hardware across multi-region clusters, with remote signers in front of every validator.",
    },
  ],
  ctas: [
    { label: "Partner with us", href: "/contact", variant: "primary" as const },
    { label: "Read the security brief", href: "/security", variant: "secondary" as const },
  ],
};

export const infraPlatform = {
  eyebrow: "Infrastructure Platform",
  title: "Four products. One operations team.",
  sub: "Validator clusters, managed nodes, low-latency RPC, and dedicated environments — each running on the same on-call engineers and the same SLAs.",
  products: [
    {
      slug: "validator",
      title: "Validator Infrastructure",
      summary: "Validator clusters across 50+ networks with automated failover and signer isolation.",
      bullets: [
        "99.99% uptime SLAs",
        "Bare-metal, multi-region deployments",
        "Genesis-set eligible across major protocols",
      ],
      href: "/infrastructure/validator",
    },
    {
      slug: "naas",
      title: "Node-as-a-Service",
      summary: "Managed full nodes on dedicated or shared hardware — we run the ops, you consume the endpoints.",
      bullets: [
        "Multi-chain from one control plane",
        "Dedicated or shared, your call",
        "Archive, trace, and WebSocket support",
      ],
      href: "/infrastructure/node-as-a-service",
    },
    {
      slug: "rpc",
      title: "RPC Infrastructure",
      summary: "40ms median RPC from 12 regions, with dedicated throughput lanes for production workloads.",
      bullets: [
        "40ms median response from 12 regions",
        "Dedicated throughput tiers or shared pools",
        "WebSocket, archive, and trace RPCs",
      ],
      href: "/infrastructure/rpc",
    },
    {
      slug: "clusters",
      title: "Dedicated Clusters",
      summary: "Isolated, multi-region infrastructure sized to the workload — private networking and negotiated SLAs.",
      bullets: [
        "Private networking, negotiated SLAs",
        "Auto-scales under peak load",
        "Isolated from shared-tenant noise",
      ],
      href: "/infrastructure/clusters",
    },
  ],
};

export const agentic = {
  eyebrow: "Private beta · limited partners",
  title: "The round trip, done in one call.",
  sub: "Atlas, an autonomous agent, wants to swap 50,000 USDC to wETH on Base. On a legacy stack that's nine sequential calls. On ours it's one — intent in, receipt out, 214 ms.",
  // "vs. the legacy stack" comparison data — used by the LegacyStackCompare viz.
  legacyCalls: [
    "eth_gasPrice",
    "eth_estimateGas",
    "eth_getBalance",
    "eth_getTransactionCount",
    "wallet.signTransaction",
    "eth_sendRawTransaction",
    "eth_getTransactionReceipt (poll)",
    "eth_getTransactionReceipt (poll)",
    "eth_getTransactionReceipt (poll)",
  ],
  ours: {
    label: "POST /v1/intents",
    body: "Intent in. Signed receipt out.",
    latencyMs: 214,
  },
  blocks: [
    {
      title: "Agentic RPC",
      body: "One endpoint per intent. Nonce, gas, retries, and chain selection happen on our side — your agent gets a signed transaction back.",
      status: "Private beta",
      statusTone: "agentic" as const,
    },
    {
      title: "Agent Payments API",
      body: "Metered per request. Agents settle in stablecoins as they execute — no invoices, no API keys to rotate, no plan tiers.",
      status: "Coming soon",
      statusTone: "neutral" as const,
    },
    {
      title: "Agent-to-Agent Execution",
      body: "A settlement layer for agents that transact with each other: discovery, signing, dispute, finality.",
      status: "Research",
      statusTone: "neutral" as const,
    },
  ],
  cta: { label: "Join the agentic infrastructure waitlist", href: "#waitlist" },
};

export const builtFor = {
  title: "Built for the teams Web3 runs on.",
  segments: [
    {
      audience: "Protocols",
      descriptor: "L1s · L2s · AVSs",
      problem:
        "You need a validator partner that can decentralize your network and go from testnet to mainnet without a migration.",
      outcomes: [
        "Testnet-to-mainnet continuity",
        "Genesis-set eligible",
        "Dedicated protocol engineering",
      ],
      cta: { label: "Partner with us", href: "/contact?type=protocol" },
    },
    {
      audience: "Foundations & DAOs",
      descriptor: "Treasuries · Councils · Grants",
      problem:
        "You need transparent operators, auditable reporting, and a partner aligned with your governance — not their own book.",
      outcomes: [
        "Slashing-insured validator ops",
        "Audit-ready performance reports",
        "Dedicated support channel, named engineer",
      ],
      cta: { label: "Talk to us", href: "/contact" },
    },
    {
      audience: "Developers & AI Builders",
      descriptor: "Indie · Startups · Agent devs",
      problem:
        "You need RPC that doesn't rate-limit and infrastructure your agents can call directly.",
      outcomes: [
        "High-throughput RPC, pay-as-you-go",
        "Agentic RPC early access",
        "SDKs and drop-in endpoints",
      ],
      cta: { label: "Start building", href: "/docs" },
    },
  ],
};

export const finalCta = {
  title: "Put your workload on infrastructure that's built to run it.",
  sub: "One conversation. A named engineer. A reply within one business day.",
  ctas: [
    { label: "Talk to the operations team", href: "/contact", variant: "primary" as const },
  ],
};

type TrustMetric = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
};

export const trust: { eyebrow: string; metrics: TrustMetric[]; footnote?: string } = {
  eyebrow: "Last 90 days · live",
  metrics: [
    { label: "Validator uptime", value: 99.994, suffix: "%", decimals: 3 },
    { label: "RPC response · p50", value: 37, suffix: "ms" },
    { label: "Slashing events", value: 0, suffix: "" },
  ],
  footnote:
    "Aggregated across all mainnet clusters operated by InfraSingularity. Raw metrics published at status.infrasingularity.com. Independently audited Q4 2025.",
};

export type PartnerBadge = {
  label: string;
  sub: string;
  href?: string;
  logo?: string;
  /** "wide" for wordmarks (Canton), "square" for square marks (Circle). */
  logoAspect?: "square" | "wide";
};

export const partnerBadges: PartnerBadge[] = [
  {
    label: "Circle Alliance Partner",
    sub: "USDC settlement · cross-chain rails",
    href: "https://www.circle.com/",
    logo: "/partners/circle.svg",
  },
  {
    label: "Canton Network NaaS Partner",
    sub: "Official node-as-a-service operator",
    href: "https://www.canton.network/",
    logo: "/partners/canton.svg",
    logoAspect: "square",
  },
  {
    label: "SOC 2 Type II",
    sub: "Current report available under NDA",
    href: "/security",
  },
];

export const security = {
  eyebrow: "§ 04 — Security & Posture",
  title: "Security you can underwrite, not just read about.",
  sub: "We operate to the posture your risk team needs to green-light. Not marketing claims — reports, hardware attestations, and public incident history.",
  blocks: [
    {
      label: "SOC 2 Type II",
      body: "Current report available under NDA. Covers operations, change management, and key custody.",
    },
    {
      label: "HSM-backed keys",
      body: "FIPS 140-2 Level 3 hardware across three geographies. Signing keys never leave the box.",
    },
    {
      label: "Slashing insurance",
      body: "Underwritten coverage per protocol, scoped to delegator stake. Claim path documented in the brief.",
    },
    {
      label: "Public post-mortems",
      body: "Every sev-1 in operating history is published with timeline, root cause, and mitigation.",
    },
  ],
  cta: { label: "Download the security brief", href: "/security" },
};

type ProofRow = {
  network: string;
  category: string;
  validator: boolean;
  node: boolean;
  rpc: boolean;
  cluster: boolean;
};

export const proof: {
  eyebrow: string;
  title: string;
  sub: string;
  rows: ProofRow[];
  quote: { body: string; name: string; role: string };
} = {
  eyebrow: "§ 05 — Proof",
  title: "Operated for the protocols building Web3.",
  sub: "A partial list of the networks we run infrastructure on today. Our commit log is denser than our marketing page — this is the shape of it.",
  rows: [
    { network: "Ethereum",    category: "L1",     validator: true,  node: true,  rpc: true,  cluster: true  },
    { network: "Solana",      category: "L1",     validator: true,  node: true,  rpc: true,  cluster: false },
    { network: "Base",        category: "L2",     validator: true,  node: true,  rpc: true,  cluster: true  },
    { network: "Arbitrum",    category: "L2",     validator: true,  node: true,  rpc: true,  cluster: false },
    { network: "Optimism",    category: "L2",     validator: true,  node: true,  rpc: true,  cluster: false },
    { network: "Polygon",     category: "L2",     validator: true,  node: true,  rpc: true,  cluster: false },
    { network: "Avalanche",   category: "L1",     validator: true,  node: true,  rpc: true,  cluster: false },
    { network: "Cosmos Hub",  category: "L1",     validator: true,  node: true,  rpc: true,  cluster: false },
    { network: "Celestia",    category: "DA",     validator: true,  node: true,  rpc: true,  cluster: true  },
    { network: "EigenLayer",  category: "AVS",    validator: true,  node: true,  rpc: false, cluster: false },
    { network: "Symbiotic",   category: "AVS",    validator: true,  node: true,  rpc: false, cluster: false },
    { network: "Canton",      category: "L1",     validator: true,  node: true,  rpc: true,  cluster: true  },
  ],
  quote: {
    body: "Their operations posture reads like our own internal runbook. On incidents, a protocol engineer picks up the phone — which is not how the rest of the market works.",
    name: "Head of Infrastructure",
    role: "Foundation partner (name under NDA)",
  },
};
