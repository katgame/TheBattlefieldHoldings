"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { TicketPriority } from "@/lib/tickets/types";
import { SLA_PRESETS } from "@/lib/tickets/sla-presets";

const defaultSlaPresetId = SLA_PRESETS.find((p) => p.id === "standard")?.id ?? SLA_PRESETS[0]!.id;

const inputClass =
  "w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/25";

type Props = {
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    description: string;
    priority: TicketPriority;
    clientName: string;
    sla: { responseHours: number; resolveHours: number };
  }) => void;
};

export function CreateTicketModal({ onClose, onSubmit }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TicketPriority>("Low");
  const [clientName, setClientName] = useState("");
  const [slaPresetId, setSlaPresetId] = useState(defaultSlaPresetId);
  const [error, setError] = useState("");

  const selectedPreset = SLA_PRESETS.find((p) => p.id === slaPresetId) ?? SLA_PRESETS[0]!;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }
    if (!clientName.trim()) {
      setError("Client name is required.");
      return;
    }
    setError("");
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      clientName: clientName.trim(),
      sla: {
        responseHours: selectedPreset.responseHours,
        resolveHours: selectedPreset.resolveHours,
      },
    });
    setTitle("");
    setDescription("");
    setPriority("Low");
    setClientName("");
    setSlaPresetId(defaultSlaPresetId);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-ticket-title"
    >
      <div className="max-h-[min(90vh,780px)] w-full max-w-2xl overflow-y-auto rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] shadow-2xl shadow-black/50 ring-1 ring-white/5">
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-6 py-4">
          <h2 id="create-ticket-title" className="text-lg font-semibold text-[var(--color-foreground)]">
            Create new ticket
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-muted-bg)] hover:text-[var(--color-foreground)]"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6">
          {error ? (
            <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p>
          ) : null}

          <div>
            <label htmlFor="ticket-client" className="mb-1.5 block text-sm font-medium text-[var(--color-foreground)]">
              Client <span className="text-red-400">*</span>
            </label>
            <input
              id="ticket-client"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className={inputClass}
              placeholder="Organisation or account this work is for"
              autoComplete="organization"
            />
          </div>

          <div>
            <label htmlFor="ticket-sla" className="mb-1.5 block text-sm font-medium text-[var(--color-foreground)]">
              SLA
            </label>
            <select
              id="ticket-sla"
              value={slaPresetId}
              onChange={(e) => setSlaPresetId(e.target.value)}
              className={inputClass}
            >
              {SLA_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-[var(--color-muted)]">Targets for first response and resolution (demo).</p>
          </div>

          <div>
            <label htmlFor="ticket-title" className="mb-1.5 block text-sm font-medium text-[var(--color-foreground)]">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              id="ticket-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputClass}
              placeholder="Brief summary"
              autoComplete="off"
            />
          </div>

          <div>
            <label htmlFor="ticket-desc" className="mb-1.5 block text-sm font-medium text-[var(--color-foreground)]">
              Description <span className="text-red-400">*</span>
            </label>
            <textarea
              id="ticket-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className={`${inputClass} resize-y`}
              placeholder="What do you need help with?"
            />
          </div>

          <div>
            <label htmlFor="ticket-priority" className="mb-1.5 block text-sm font-medium text-[var(--color-foreground)]">
              Priority
            </label>
            <select
              id="ticket-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TicketPriority)}
              className={inputClass}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="flex flex-wrap justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost px-5 py-2.5 text-sm">
              Cancel
            </button>
            <button type="submit" className="btn-primary px-5 py-2.5 text-sm">
              Create ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
