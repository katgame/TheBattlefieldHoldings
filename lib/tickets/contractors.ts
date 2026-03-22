export type Contractor = {
  id: string;
  /** Primary contact / lead */
  name: string;
  company: string;
};

export const CONTRACTORS: Contractor[] = [
  { id: "cx-bluebird", name: "Thabo Molefe", company: "Bluebird ICT" },
  { id: "cx-vertex", name: "Sarah van der Berg", company: "Vertex Digital Partners" },
  { id: "cx-atlantic", name: "Lungi Nkosi", company: "Atlantic Cloudworks" },
  { id: "cx-capestack", name: "Marcus Chen", company: "CapeStack Engineering" },
  { id: "cx-pulse", name: "Priya Naidoo", company: "Pulse Creative Ops" },
  { id: "cx-frontier", name: "André Dlamini", company: "Frontier Field Services" },
];

const byId = new Map(CONTRACTORS.map((c) => [c.id, c]));

export function getContractor(id: string | undefined): Contractor | undefined {
  if (!id) return undefined;
  return byId.get(id);
}

export function formatContractorLabel(c: Contractor): string {
  return `${c.name} · ${c.company}`;
}
