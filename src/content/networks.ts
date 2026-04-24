export type Network = {
  name: string;
  category?: string;
  role?: "Validator" | "Validator + RPC" | "RPC" | "Node";
  uptime?: string;
  since?: string; // launch year on this network
};

export const heroPartners: Network[] = [
  { name: "Circle" },
  { name: "Canton" },
  { name: "Symbiotic" },
  { name: "EigenLayer" },
  { name: "Aztec" },
];

export const supportedNetworks: Network[] = [
  { name: "Canton",      role: "Validator + RPC", uptime: "99.99%", since: "2023" },
  { name: "Symbiotic",   role: "Validator",        uptime: "99.99%", since: "2024" },
  { name: "EigenLayer",  role: "Validator",        uptime: "99.99%", since: "2023" },
  { name: "Aztec",       role: "Node",             uptime: "99.98%", since: "2024" },
  { name: "Starknet",    role: "RPC",              uptime: "99.97%", since: "2023" },
  { name: "Avail",       role: "Validator",        uptime: "99.99%", since: "2024" },
  { name: "Babylon",     role: "Validator",        uptime: "99.99%", since: "2024" },
  { name: "Eigenda",     role: "Node",             uptime: "99.98%", since: "2023" },
  { name: "Mezo",        role: "Validator + RPC",  uptime: "99.97%", since: "2024" },
  { name: "Sunrise",     role: "Validator",        uptime: "99.98%", since: "2024" },
  { name: "IRYS",        role: "Node",             uptime: "99.96%", since: "2024" },
  { name: "Zk Verify",   role: "Validator",        uptime: "99.99%", since: "2024" },
  { name: "Tanssi",      role: "Validator + RPC",  uptime: "99.98%", since: "2024" },
  { name: "Redstone",    role: "Node",             uptime: "99.97%", since: "2023" },
  { name: "Automata",    role: "Validator",        uptime: "99.98%", since: "2024" },
];
