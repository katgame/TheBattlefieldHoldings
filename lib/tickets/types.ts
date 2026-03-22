export type TicketPriority = "Low" | "Medium" | "High";
export type TicketStatus = "Open" | "In-Progress" | "Resolved";

/** Business-hour style targets (demo — not enforced by a backend). */
export type TicketSla = {
  responseHours: number;
  resolveHours: number;
};

export type TicketComment = {
  id: string;
  userId: string;
  username: string;
  comment: string;
  createdAt: string;
};

/** Status update from the assigned field partner / contractor */
export type ProgressUpdate = {
  id: string;
  contractorId: string;
  contractorName: string;
  message: string;
  createdAt: string;
};

export type Ticket = {
  id: string;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  userId: string;
  username: string;
  /** Organisation / account the work is for */
  clientName: string;
  sla: TicketSla;
  /** External contractor who picked up the work */
  contractorId?: string;
  /** When the contractor claimed the ticket (drives response-time metric) */
  pickedUpAt?: string;
  progressUpdates: ProgressUpdate[];
  comments: TicketComment[];
};
