export type ProductDetail = {
  slug: "validator" | "node-as-a-service" | "rpc" | "clusters";
  eyebrow: string;
  title: string;
  sub: string;
  features: { title: string; body: string }[];
  specs: { label: string; value: string }[];
  ctaPrimary: { label: string; href: string };
};

export const productDetails: Record<ProductDetail["slug"], ProductDetail> = {
  validator: {
    slug: "validator",
    eyebrow: "Validator Infrastructure",
    title: "Validators run as production systems, not side projects.",
    sub: "Multi-region validator clusters across 50+ mainnet networks. Signer isolation, genesis-set eligibility, zero slashing incidents across every network we've run.",
    features: [
      { title: "Multi-region failover", body: "Automated fallback across three geographies per validator. No single point of failure." },
      { title: "Slashing protection", body: "Double-sign prevention, key isolation, and real-time monitoring on every signer." },
      { title: "HSM-backed keys", body: "Hardware security modules for every production key. Audited by third parties." },
      { title: "Governance-first", body: "Your keys, your votes. We never custody assets or vote on your behalf." },
    ],
    specs: [
      { label: "Uptime SLA", value: "99.99%" },
      { label: "Regions", value: "12" },
      { label: "Networks", value: "50+" },
      { label: "Slashing incidents", value: "0" },
    ],
    ctaPrimary: { label: "Talk to the validator team", href: "/contact" },
  },
  "node-as-a-service": {
    slug: "node-as-a-service",
    eyebrow: "Node-as-a-Service",
    title: "Managed nodes you never have to page someone about.",
    sub: "Full, archive, or trace nodes on any supported network — dedicated or shared, one control plane, on-call engineers included.",
    features: [
      { title: "Multi-chain control plane", body: "Single dashboard across every network we support. API and web." },
      { title: "Dedicated or shared", body: "Predictable dedicated capacity, or scale-on-demand shared pools." },
      { title: "Archive + trace", body: "Full archive and trace support where the network provides it." },
      { title: "Auto-healing", body: "Nodes that fall behind are rotated out automatically." },
    ],
    specs: [
      { label: "Networks", value: "50+" },
      { label: "Node types", value: "Full · Archive · Trace" },
      { label: "Deployment", value: "Dedicated / Shared" },
      { label: "Sync monitoring", value: "24/7" },
    ],
    ctaPrimary: { label: "Start with a managed node", href: "/contact" },
  },
  rpc: {
    slug: "rpc",
    eyebrow: "RPC Infrastructure",
    title: "RPC sized to your throughput, not the free tier.",
    sub: "Edge-cached endpoints with WebSocket, archive, and trace support. Dedicated throughput lanes for production workloads, shared pools for everything else.",
    features: [
      { title: "40ms median response", body: "Edge-cached from 12 regions. Latency metrics public." },
      { title: "Dedicated throughput", body: "Reserved capacity so a noisy neighbor can't slow you down." },
      { title: "WebSocket + archive", body: "Full method coverage including pub/sub and historical state." },
      { title: "Pay-as-you-go", body: "Per-request pricing for dev teams, committed contracts for scale." },
    ],
    specs: [
      { label: "Median latency", value: "40ms" },
      { label: "Regions", value: "12" },
      { label: "Uptime", value: "99.99%" },
      { label: "Methods", value: "All standard + trace" },
    ],
    ctaPrimary: { label: "Get an API key", href: "/contact?type=rpc" },
  },
  clusters: {
    slug: "clusters",
    eyebrow: "Dedicated Clusters",
    title: "Isolated infrastructure for workloads that can't share tenants.",
    sub: "Private, multi-region deployments that auto-scale with your workload — and SLAs negotiated against the contract, not a marketing page.",
    features: [
      { title: "Private networking", body: "VPC peering and private endpoints. No public ingress required." },
      { title: "Auto-scaling", body: "Scale under peak load, scale back during quiet hours." },
      { title: "Custom SLAs", body: "Negotiated availability, response, and incident commitments." },
      { title: "Dedicated engineering", body: "Named protocol engineers on-call, not a ticket queue." },
    ],
    specs: [
      { label: "Deployment", value: "Dedicated" },
      { label: "Networking", value: "Private / VPC" },
      { label: "SLAs", value: "Custom" },
      { label: "Support", value: "Named engineer" },
    ],
    ctaPrimary: { label: "Request a cluster", href: "/contact" },
  },
};
