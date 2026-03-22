import { PageShell } from "@/components/layout/page-shell";
import { TicketDetailView } from "@/components/tickets/ticket-detail-view";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return { title: `Ticket ${id}` };
}

export default async function TicketDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <PageShell className="py-8 lg:py-12">
      <TicketDetailView id={id} />
    </PageShell>
  );
}
