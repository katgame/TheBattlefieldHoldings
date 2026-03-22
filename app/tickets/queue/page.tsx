import { TicketsListView } from "@/components/tickets/tickets-list-view";

export const metadata = {
  title: "Ticket queue",
};

export default function TicketsQueuePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <TicketsListView />
    </div>
  );
}
