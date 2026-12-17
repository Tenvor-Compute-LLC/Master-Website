export type Stat = { value: string; label: string; accent?: boolean };

export const stats: Stat[] = [
  { value: "$0.06", label: "Input per 1M tokens", accent: true },
  { value: "$0.00", label: "Billed for failed node attempts" },
  { value: "64K", label: "Context window, in tokens" },
  { value: "10 GB+", label: "NVIDIA memory to run a node" },
];
