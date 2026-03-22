import { TicketsProvider } from "@/components/tickets/tickets-provider";
import { TicketsShell } from "@/components/tickets/tickets-shell";

export default function TicketsLayout({ children }: { children: React.ReactNode }) {
  return (
    <TicketsProvider>
      <TicketsShell>{children}</TicketsShell>
    </TicketsProvider>
  );
}
