export type SlaPreset = {
  id: string;
  label: string;
  responseHours: number;
  resolveHours: number;
};

export const SLA_PRESETS: SlaPreset[] = [
  { id: "critical", label: "Critical — 1h response / 8h resolve", responseHours: 1, resolveHours: 8 },
  { id: "priority", label: "Priority — 4h response / 24h resolve", responseHours: 4, resolveHours: 24 },
  { id: "standard", label: "Standard — 8h response / 48h resolve", responseHours: 8, resolveHours: 48 },
  { id: "enterprise", label: "Enterprise — 24h response / 5d resolve", responseHours: 24, resolveHours: 120 },
];

export function findPresetByHours(responseHours: number, resolveHours: number): string | undefined {
  return SLA_PRESETS.find((p) => p.responseHours === responseHours && p.resolveHours === resolveHours)?.id;
}
