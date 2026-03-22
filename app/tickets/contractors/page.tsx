import { ContractorsOverview } from "@/components/tickets/contractors-overview";

export const metadata = {
  title: "Contractors",
};

export default function ContractorsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <ContractorsOverview />
    </div>
  );
}
