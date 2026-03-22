"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Ticket, TicketComment, TicketPriority, TicketStatus, TicketSla } from "@/lib/tickets/types";
import { CURRENT_USER_ID, CURRENT_USERNAME } from "@/lib/tickets/constants";
import { getContractor, formatContractorLabel } from "@/lib/tickets/contractors";
import { SEED_TICKETS } from "@/lib/tickets/seed";
import { normalizeTickets } from "@/lib/tickets/normalize";

const STORAGE_KEY = "bf-tickets-mock-v4";

type NewTicketInput = {
  title: string;
  description: string;
  priority: TicketPriority;
  clientName: string;
  sla: TicketSla;
};

type TicketsContextValue = {
  tickets: Ticket[];
  ready: boolean;
  addTicket: (input: NewTicketInput) => Ticket;
  updateTicket: (
    id: string,
    patch: Partial<Pick<Ticket, "title" | "description" | "status" | "priority" | "clientName" | "sla">>,
  ) => void;
  deleteTicket: (id: string) => void;
  addComment: (ticketId: string, text: string) => void;
  /** Contractor claims the ticket — sets In-Progress if Open */
  pickUpTicket: (ticketId: string, contractorId: string) => void;
  /** Remove contractor assignment (ticket stays otherwise unchanged) */
  releaseTicket: (ticketId: string) => void;
  /** Reassign to another contractor; optional reset of pickedUpAt for response metrics */
  reassignContractor: (ticketId: string, contractorId: string, resetPickedUp?: boolean) => void;
  /** Progress note from the assigned contractor */
  addProgressUpdate: (ticketId: string, message: string) => void;
  getTicket: (id: string) => Ticket | undefined;
};

const TicketsContext = createContext<TicketsContextValue | null>(null);

export function TicketsProvider({ children }: { children: ReactNode }) {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown[];
        const list = normalizeTickets(parsed);
        setTickets(list.length ? list : SEED_TICKETS);
      } else {
        setTickets(SEED_TICKETS);
      }
    } catch {
      setTickets(SEED_TICKETS);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
    } catch {
      /* ignore quota */
    }
  }, [tickets, ready]);

  const addTicket = useCallback((input: NewTicketInput) => {
    const id = `${Date.now()}`;
    const ticket: Ticket = {
      id,
      title: input.title.trim(),
      description: input.description.trim(),
      priority: input.priority,
      status: "Open",
      createdAt: new Date().toISOString(),
      userId: CURRENT_USER_ID,
      username: CURRENT_USERNAME,
      clientName: input.clientName.trim(),
      sla: {
        responseHours: input.sla.responseHours,
        resolveHours: input.sla.resolveHours,
      },
      progressUpdates: [],
      comments: [],
    };
    setTickets((prev) => [ticket, ...prev]);
    return ticket;
  }, []);

  const updateTicket = useCallback(
    (
      id: string,
      patch: Partial<Pick<Ticket, "title" | "description" | "status" | "priority" | "clientName" | "sla">>,
    ) => {
      setTickets((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...patch } : t)),
      );
    },
    [],
  );

  const deleteTicket = useCallback((id: string) => {
    setTickets((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pickUpTicket = useCallback((ticketId: string, contractorId: string) => {
    const c = getContractor(contractorId);
    if (!c) return;
    const now = new Date().toISOString();
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== ticketId) return t;
        return {
          ...t,
          contractorId,
          pickedUpAt: now,
          status: t.status === "Open" ? "In-Progress" : t.status,
        };
      }),
    );
  }, []);

  const releaseTicket = useCallback((ticketId: string) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId ? { ...t, contractorId: undefined, pickedUpAt: undefined } : t,
      ),
    );
  }, []);

  const reassignContractor = useCallback((ticketId: string, contractorId: string, resetPickedUp = false) => {
    const c = getContractor(contractorId);
    if (!c) return;
    const now = new Date().toISOString();
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== ticketId) return t;
        return {
          ...t,
          contractorId,
          pickedUpAt: resetPickedUp ? now : t.pickedUpAt ?? now,
        };
      }),
    );
  }, []);

  const addProgressUpdate = useCallback((ticketId: string, message: string) => {
    const trimmed = message.trim();
    if (!trimmed) return;
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== ticketId || !t.contractorId) return t;
        const c = getContractor(t.contractorId);
        if (!c) return t;
        const update = {
          id: `pu-${Date.now()}`,
          contractorId: t.contractorId,
          contractorName: formatContractorLabel(c),
          message: trimmed,
          createdAt: new Date().toISOString(),
        };
        return { ...t, progressUpdates: [...t.progressUpdates, update] };
      }),
    );
  }, []);

  const addComment = useCallback((ticketId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const comment: TicketComment = {
      id: `c-${Date.now()}`,
      userId: CURRENT_USER_ID,
      username: CURRENT_USERNAME,
      comment: trimmed,
      createdAt: new Date().toISOString(),
    };
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId ? { ...t, comments: [...t.comments, comment] } : t,
      ),
    );
  }, []);

  const getTicket = useCallback(
    (id: string) => tickets.find((t) => t.id === id),
    [tickets],
  );

  const value = useMemo(
    () => ({
      tickets,
      ready,
      addTicket,
      updateTicket,
      deleteTicket,
      addComment,
      pickUpTicket,
      releaseTicket,
      reassignContractor,
      addProgressUpdate,
      getTicket,
    }),
    [
      tickets,
      ready,
      addTicket,
      updateTicket,
      deleteTicket,
      addComment,
      pickUpTicket,
      releaseTicket,
      reassignContractor,
      addProgressUpdate,
      getTicket,
    ],
  );

  return <TicketsContext.Provider value={value}>{children}</TicketsContext.Provider>;
}

export function useTicketsMock() {
  const ctx = useContext(TicketsContext);
  if (!ctx) {
    throw new Error("useTicketsMock must be used within TicketsProvider");
  }
  return ctx;
}
