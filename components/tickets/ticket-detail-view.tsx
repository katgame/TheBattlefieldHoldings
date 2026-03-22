"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Edit3,
  HardHat,
  ListTree,
  Timer,
  Trash2,
  User,
  UserPlus,
} from "lucide-react";
import { useTicketsMock } from "@/components/tickets/tickets-provider";
import { CURRENT_USER_ID } from "@/lib/tickets/constants";
import { formatTicketDate } from "@/lib/tickets/format";
import { priorityBadgeClass, statusBadgeClass } from "@/lib/tickets/badge-styles";
import { SLA_PRESETS, findPresetByHours } from "@/lib/tickets/sla-presets";
import {
  formatResolveDueLabel,
  formatSlaSummary,
  getSlaResolveHealth,
  slaHealthBadgeClass,
  slaHealthLabel,
} from "@/lib/tickets/sla";
import { CONTRACTORS, formatContractorLabel, getContractor } from "@/lib/tickets/contractors";
import { formatResponseDuration } from "@/lib/tickets/format-duration";
import type { TicketPriority, TicketStatus } from "@/lib/tickets/types";

const inputClass =
  "w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm text-[var(--color-foreground)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/25";

const CUSTOM_SLA = "custom";

type Props = { id: string };

type EditForm = {
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  clientName: string;
  slaPresetId: string;
  slaResponseHours: number;
  slaResolveHours: number;
};

export function TicketDetailView({ id }: Props) {
  const router = useRouter();
  const {
    getTicket,
    ready,
    updateTicket,
    deleteTicket,
    addComment,
    pickUpTicket,
    releaseTicket,
    reassignContractor,
    addProgressUpdate,
  } = useTicketsMock();
  const ticket = getTicket(id);

  const [isEditing, setIsEditing] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [pickContractorId, setPickContractorId] = useState(CONTRACTORS[0]?.id ?? "");
  const [reassignToId, setReassignToId] = useState(CONTRACTORS[0]?.id ?? "");
  const [reassignResetClock, setReassignResetClock] = useState(false);
  const [progressNote, setProgressNote] = useState("");
  const [editForm, setEditForm] = useState<EditForm>({
    title: "",
    description: "",
    status: "Open",
    priority: "Low",
    clientName: "",
    slaPresetId: CUSTOM_SLA,
    slaResponseHours: 8,
    slaResolveHours: 48,
  });

  useEffect(() => {
    if (!ticket) return;
    const first = CONTRACTORS[0]?.id ?? "";
    setPickContractorId(ticket.contractorId ?? first);
    setReassignToId(ticket.contractorId ?? first);
    setReassignResetClock(false);
    const pid = findPresetByHours(ticket.sla.responseHours, ticket.sla.resolveHours) ?? CUSTOM_SLA;
    setEditForm({
      title: ticket.title,
      description: ticket.description,
      status: ticket.status,
      priority: ticket.priority,
      clientName: ticket.clientName,
      slaPresetId: pid,
      slaResponseHours: ticket.sla.responseHours,
      slaResolveHours: ticket.sla.resolveHours,
    });
  }, [ticket]);

  if (!ready) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-accent)] border-t-transparent" />
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center">
        <p className="text-[var(--color-foreground)]">Ticket not found.</p>
        <Link href="/tickets/queue" className="mt-4 inline-block text-sm font-medium text-[var(--color-accent)] hover:underline">
          Back to queue
        </Link>
      </div>
    );
  }

  const isOwner = ticket.userId === CURRENT_USER_ID;
  const slaHealth = getSlaResolveHealth(ticket);
  const assigned = getContractor(ticket.contractorId);
  const progressSorted = [...ticket.progressUpdates].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  );

  const resetFormFromTicket = () => {
    if (!ticket) return;
    const pid = findPresetByHours(ticket.sla.responseHours, ticket.sla.resolveHours) ?? CUSTOM_SLA;
    setEditForm({
      title: ticket.title,
      description: ticket.description,
      status: ticket.status,
      priority: ticket.priority,
      clientName: ticket.clientName,
      slaPresetId: pid,
      slaResponseHours: ticket.sla.responseHours,
      slaResolveHours: ticket.sla.resolveHours,
    });
  };

  const handleSave = () => {
    if (!editForm.title.trim() || !editForm.description.trim() || !editForm.clientName.trim()) return;
    const resp = Math.max(1, Math.min(720, Math.round(editForm.slaResponseHours)));
    const resv = Math.max(1, Math.min(720, Math.round(editForm.slaResolveHours)));
    updateTicket(id, {
      title: editForm.title.trim(),
      description: editForm.description.trim(),
      status: editForm.status,
      priority: editForm.priority,
      clientName: editForm.clientName.trim(),
      sla: { responseHours: resp, resolveHours: resv },
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (!window.confirm("Delete this ticket? This cannot be undone (demo data only in this browser).")) return;
    deleteTicket(id);
    router.push("/tickets/queue");
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    addComment(id, newComment);
    setNewComment("");
  };

  const onSlaPresetChange = (presetId: string) => {
    if (presetId === CUSTOM_SLA) {
      setEditForm((f) => ({ ...f, slaPresetId: CUSTOM_SLA }));
      return;
    }
    const p = SLA_PRESETS.find((x) => x.id === presetId);
    if (p) {
      setEditForm((f) => ({
        ...f,
        slaPresetId: presetId,
        slaResponseHours: p.responseHours,
        slaResolveHours: p.resolveHours,
      }));
    }
  };

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/tickets/queue"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-muted)] transition hover:text-[var(--color-accent)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to queue
        </Link>
        {isOwner ? (
          <div className="flex flex-wrap gap-2">
            {!isEditing ? (
              <>
                <button type="button" onClick={() => setIsEditing(true)} className="btn-ghost inline-flex items-center gap-2 px-4 py-2 text-sm">
                  <Edit3 className="h-4 w-4" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/20"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="border-b border-[var(--color-border)] p-6">
          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label htmlFor="edit-client" className="mb-1.5 block text-sm font-medium text-[var(--color-foreground)]">
                  Client
                </label>
                <input
                  id="edit-client"
                  value={editForm.clientName}
                  onChange={(e) => setEditForm((f) => ({ ...f, clientName: e.target.value }))}
                  className={inputClass}
                  placeholder="Organisation or account"
                />
              </div>
              <div>
                <label htmlFor="edit-sla-preset" className="mb-1.5 block text-sm font-medium text-[var(--color-foreground)]">
                  SLA
                </label>
                <select
                  id="edit-sla-preset"
                  value={editForm.slaPresetId}
                  onChange={(e) => onSlaPresetChange(e.target.value)}
                  className={inputClass}
                >
                  {SLA_PRESETS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                  <option value={CUSTOM_SLA}>Custom (set hours below)</option>
                </select>
              </div>
              {editForm.slaPresetId === CUSTOM_SLA ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="edit-sla-resp" className="mb-1.5 block text-xs text-[var(--color-muted)]">
                      Response (hours)
                    </label>
                    <input
                      id="edit-sla-resp"
                      type="number"
                      min={1}
                      max={720}
                      value={editForm.slaResponseHours}
                      onChange={(e) =>
                        setEditForm((f) => ({ ...f, slaResponseHours: Number(e.target.value) || 1 }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-sla-resolve" className="mb-1.5 block text-xs text-[var(--color-muted)]">
                      Resolve (hours)
                    </label>
                    <input
                      id="edit-sla-resolve"
                      type="number"
                      min={1}
                      max={720}
                      value={editForm.slaResolveHours}
                      onChange={(e) =>
                        setEditForm((f) => ({ ...f, slaResolveHours: Number(e.target.value) || 1 }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              ) : null}
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm((f) => ({ ...f, title: e.target.value }))}
                className={inputClass}
                placeholder="Title"
              />
              <div className="flex flex-wrap gap-3">
                <select
                  value={editForm.status}
                  onChange={(e) => setEditForm((f) => ({ ...f, status: e.target.value as TicketStatus }))}
                  className={`${inputClass} max-w-[200px]`}
                >
                  <option value="Open">Open</option>
                  <option value="In-Progress">In progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
                <select
                  value={editForm.priority}
                  onChange={(e) => setEditForm((f) => ({ ...f, priority: e.target.value as TicketPriority }))}
                  className={`${inputClass} max-w-[200px]`}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={handleSave} className="btn-primary px-4 py-2 text-sm">
                  Save changes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    resetFormFromTicket();
                  }}
                  className="btn-ghost px-4 py-2 text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--color-foreground)] lg:text-3xl">{ticket.title}</h1>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityBadgeClass(ticket.priority)}`}>
                  {ticket.priority}
                </span>
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusBadgeClass(ticket.status)}`}>
                  {ticket.status}
                </span>
              </div>
            </div>
          )}
        </div>

        {!isEditing ? (
          <div className="grid gap-3 border-b border-[var(--color-border)] p-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)]/60 p-3">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[var(--color-muted)]">
                <Building2 className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden />
                Client
              </div>
              <p className="text-sm font-medium text-[var(--color-foreground)]">{ticket.clientName}</p>
            </div>
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)]/60 p-3">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[var(--color-muted)]">
                <Timer className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden />
                SLA
              </div>
              <p className="text-sm text-[var(--color-foreground)]">{formatSlaSummary(ticket.sla)}</p>
            </div>
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)]/60 p-3">
              <div className="mb-1 text-xs font-medium uppercase tracking-wider text-[var(--color-muted)]">Resolve by</div>
              <p className="text-sm text-[var(--color-foreground)]">
                {formatResolveDueLabel(ticket.createdAt, ticket.sla.resolveHours)}
              </p>
            </div>
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)]/60 p-3">
              <div className="mb-1 text-xs font-medium uppercase tracking-wider text-[var(--color-muted)]">SLA status</div>
              <p className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${slaHealthBadgeClass(slaHealth)}`}>
                {slaHealthLabel(slaHealth)}
              </p>
            </div>
          </div>
        ) : null}

        <div className="p-6">
          <section className="mb-10">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">Description</h2>
            {isEditing ? (
              <textarea
                value={editForm.description}
                onChange={(e) => setEditForm((f) => ({ ...f, description: e.target.value }))}
                rows={5}
                className={`${inputClass} resize-y`}
              />
            ) : (
              <p className="whitespace-pre-wrap text-[var(--color-muted)]">{ticket.description}</p>
            )}
          </section>

          {!isEditing ? (
            <section className="mb-10 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/50 p-5">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                <HardHat className="h-4 w-4 text-[var(--color-accent)]" aria-hidden />
                Field partner
              </h2>
              {assigned ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-medium text-[var(--color-foreground)]">{formatContractorLabel(assigned)}</p>
                      <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        <div>
                          <dt className="text-xs text-[var(--color-muted)]">Response time</dt>
                          <dd className="font-mono text-[var(--color-foreground)]">
                            {formatResponseDuration(ticket.createdAt, ticket.pickedUpAt)}
                            <span className="ml-1 text-xs font-sans text-[var(--color-muted)]">(created → pick-up)</span>
                          </dd>
                        </div>
                        {ticket.pickedUpAt ? (
                          <div>
                            <dt className="text-xs text-[var(--color-muted)]">Picked up</dt>
                            <dd className="text-[var(--color-foreground)]">{formatTicketDate(ticket.pickedUpAt)}</dd>
                          </div>
                        ) : null}
                      </dl>
                    </div>
                    <button
                      type="button"
                      onClick={() => releaseTicket(id)}
                      className="btn-ghost shrink-0 px-3 py-2 text-sm"
                    >
                      Release assignment
                    </button>
                  </div>
                  <div className="flex flex-wrap items-end gap-3 border-t border-[var(--color-border)] pt-4">
                    <div className="min-w-[200px] flex-1">
                      <label htmlFor="reassign" className="mb-1 block text-xs text-[var(--color-muted)]">
                        Reassign to
                      </label>
                      <select
                        id="reassign"
                        value={reassignToId}
                        onChange={(e) => setReassignToId(e.target.value)}
                        className={inputClass}
                      >
                        {CONTRACTORS.map((c) => (
                          <option key={c.id} value={c.id}>
                            {formatContractorLabel(c)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <label className="flex cursor-pointer items-center gap-2 text-sm text-[var(--color-muted)]">
                      <input
                        type="checkbox"
                        checked={reassignResetClock}
                        onChange={(e) => setReassignResetClock(e.target.checked)}
                        className="rounded border-[var(--color-border)]"
                      />
                      Reset response clock
                    </label>
                    <button
                      type="button"
                      onClick={() => reassignContractor(id, reassignToId, reassignResetClock)}
                      disabled={reassignToId === ticket.contractorId}
                      className="btn-primary px-4 py-2 text-sm disabled:pointer-events-none disabled:opacity-40"
                    >
                      Reassign
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-end gap-3">
                  <div className="min-w-[220px] flex-1">
                    <label htmlFor="pickup" className="mb-1 block text-xs text-[var(--color-muted)]">
                      Any contractor can claim this ticket
                    </label>
                    <select
                      id="pickup"
                      value={pickContractorId}
                      onChange={(e) => setPickContractorId(e.target.value)}
                      className={inputClass}
                    >
                      {CONTRACTORS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {formatContractorLabel(c)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={() => pickContractorId && pickUpTicket(id, pickContractorId)}
                    className="inline-flex items-center gap-2 btn-primary px-4 py-2 text-sm"
                  >
                    <UserPlus className="h-4 w-4" aria-hidden />
                    Pick up ticket
                  </button>
                </div>
              )}
            </section>
          ) : null}

          {!isEditing ? (
            <section className="mb-10">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                <ListTree className="h-4 w-4 text-[var(--color-accent)]" aria-hidden />
                Progress updates
              </h2>
              {progressSorted.length === 0 ? (
                <p className="rounded-lg border border-dashed border-[var(--color-border)] p-4 text-sm text-[var(--color-muted)]">
                  {assigned
                    ? "No progress notes yet. Add an update below."
                    : "Assign a field partner to log progress updates."}
                </p>
              ) : (
                <ul className="relative space-y-0 border-l border-[var(--color-border)] pl-6">
                  {progressSorted.map((u) => (
                    <li key={u.id} className="relative pb-8 last:pb-0">
                      <span className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-background)]" />
                      <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)]/80 p-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-sm font-medium text-[var(--color-foreground)]">{u.contractorName}</span>
                          <time className="text-xs text-[var(--color-muted)]">{formatTicketDate(u.createdAt)}</time>
                        </div>
                        <p className="mt-2 whitespace-pre-wrap text-sm text-[var(--color-muted)]">{u.message}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {assigned ? (
                <div className="mt-6">
                  <textarea
                    value={progressNote}
                    onChange={(e) => setProgressNote(e.target.value)}
                    placeholder="Log a short status update for the client…"
                    rows={3}
                    className={`${inputClass} resize-y`}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      addProgressUpdate(id, progressNote);
                      setProgressNote("");
                    }}
                    disabled={!progressNote.trim()}
                    className="btn-primary mt-3 px-4 py-2 text-sm disabled:pointer-events-none disabled:opacity-40"
                  >
                    Add progress update
                  </button>
                </div>
              ) : null}
            </section>
          ) : null}

          <section>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">Comments</h2>
            <ul className="space-y-4">
              {ticket.comments.map((c) => (
                <li
                  key={c.id}
                  className="flex gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)]/80 p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-muted-bg)] text-[var(--color-muted)]">
                    <User className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-medium capitalize text-[var(--color-foreground)]">{c.username}</span>
                      <time className="text-xs text-[var(--color-muted)]">{formatTicketDate(c.createdAt)}</time>
                    </div>
                    <p className="mt-1 text-sm text-[var(--color-muted)]">{c.comment}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment…"
                rows={3}
                className={`${inputClass} resize-y`}
              />
              <button
                type="button"
                onClick={handleAddComment}
                disabled={!newComment.trim()}
                className="btn-primary mt-3 px-4 py-2 text-sm disabled:pointer-events-none disabled:opacity-40"
              >
                Add comment
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
