"use client";

import { useState, type FormEvent } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

type FieldErrors = Partial<Record<"name" | "email" | "message", string[]>>;

const inputStyles =
  "w-full rounded-2xl border border-border bg-surface px-4 py-3.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-ink";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});
    setFeedback(null);

    const form = event.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setStatus("error");
        setErrors(result.errors ?? {});
        setFeedback(result.message ?? "Terjadi kesalahan. Silakan coba lagi.");
        return;
      }

      setStatus("success");
      setFeedback(result.message ?? "Terima kasih — pesan Anda telah terkirim.");
      form.reset();
    } catch {
      setStatus("error");
      setFeedback("Kesalahan jaringan. Silakan coba lagi nanti.");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-2 block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink/70">
          Nama Lengkap
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          placeholder="Masukkan nama lengkap Anda"
          className={inputStyles}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name ? (
          <p id="name-error" className="mt-1.5 text-xs text-accent">
            {errors.name[0]}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink/70">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="nama@email.com"
          className={inputStyles}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email ? (
          <p id="email-error" className="mt-1.5 text-xs text-accent">
            {errors.email[0]}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink/70">
          Pesan
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          minLength={10}
          placeholder="Ceritakan singkat mengenai kebutuhan project atau peluang Anda..."
          className={cn(inputStyles, "resize-none")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-xs text-accent">
            {errors.message[0]}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-surface transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : null}
        {status === "submitting" ? "Mengirim..." : "Kirim Pesan"}
      </button>

      <div role="status" aria-live="polite" className="min-h-[1.5rem]">
        {status === "success" && feedback ? (
          <p className="flex items-center gap-2 text-sm font-medium text-[#2f8f52]">
            <CheckCircle2 className="h-4 w-4" aria-hidden />
            {feedback}
          </p>
        ) : null}
        {status === "error" && feedback ? (
          <p className="flex items-center gap-2 text-sm font-medium text-accent">
            <AlertCircle className="h-4 w-4" aria-hidden />
            {feedback}
          </p>
        ) : null}
      </div>
    </form>
  );
}