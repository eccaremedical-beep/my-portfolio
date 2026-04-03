"use client";

import { useFormStatus } from "react-dom";
import { useActionState } from "react";

import { submitLead, type LeadSubmitState } from "@/app/actions/submit-lead";

type Props = {
  systemChoices: { value: string; label: string }[];
};

const initialState: LeadSubmitState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-neonBlue via-neonPurple to-neonPink px-6 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(45,125,255,0.25)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Sending…" : "Book a live demo"}
    </button>
  );
}

export function ContactForm({ systemChoices }: Props) {
  const [state, formAction] = useActionState(submitLead, initialState);

  return (
    <form
      action={formAction}
      className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-sm"
    >
      <div className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="mb-1 block text-sm font-semibold text-white/80"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-neonBlue/50 focus:ring-2 focus:ring-neonBlue/30"
            placeholder="Your name"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-sm font-semibold text-white/80"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-neonBlue/50 focus:ring-2 focus:ring-neonBlue/30"
            placeholder="you@company.com"
          />
        </div>

        <div>
          <label
            htmlFor="systemOfInterest"
            className="mb-1 block text-sm font-semibold text-white/80"
          >
            System of interest
          </label>
          <select
            id="systemOfInterest"
            name="systemOfInterest"
            required
            defaultValue=""
            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none transition focus:border-neonBlue/50 focus:ring-2 focus:ring-neonBlue/30"
          >
            <option value="" disabled>
              Select a system
            </option>
            {systemChoices.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <SubmitButton />

        {state.status !== "idle" && state.message ? (
          <p
            className={
              state.status === "success"
                ? "text-sm text-neonPink"
                : "text-sm text-white/70"
            }
            role="status"
          >
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}

