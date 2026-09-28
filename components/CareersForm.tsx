"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  EMAIL_REGEX,
  FILE_ACCEPT_ATTRIBUTE,
  MAX_FILES,
  MAX_FILE_BYTES,
  MAX_TOTAL_BYTES,
  OTHER_POSITION,
  POSITIONS,
  UPLOAD_HINT,
  formatBytes,
  hasAcceptedExtension,
  isValidPhone,
} from "@/lib/careers";

type Status = "idle" | "loading" | "success" | "error";

/** Field styling matches the contact form so the two read as one system. */
const FIELD_CLASS =
  "w-full rounded-md bg-charcoal px-4 py-3 text-cream placeholder:text-cream/50 border focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold disabled:opacity-60";

export default function CareersForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    otherPosition: "",
  });
  const [positions, setPositions] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [errorMessage, setErrorMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const wantsOther = positions.includes(OTHER_POSITION);

  function togglePosition(position: string) {
    setPositions((prev) =>
      prev.includes(position)
        ? prev.filter((p) => p !== position)
        : [...prev, position]
    );
  }

  /** Checks each chosen file and keeps the ones that pass, up to the limit. */
  function addFiles(incoming: FileList | null) {
    if (!incoming || incoming.length === 0) return;

    const accepted = [...files];
    let problem = "";

    for (const file of Array.from(incoming)) {
      if (accepted.length >= MAX_FILES) {
        problem = `You can attach up to ${MAX_FILES} files.`;
        break;
      }
      if (!hasAcceptedExtension(file.name)) {
        problem = `"${file.name}" is not a PDF, DOC, or DOCX file.`;
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        problem = `"${file.name}" is ${formatBytes(
          file.size
        )}. Each file must be ${formatBytes(MAX_FILE_BYTES)} or smaller.`;
        continue;
      }
      if (accepted.some((f) => f.name === file.name && f.size === file.size)) {
        continue; // already attached
      }
      const total = accepted.reduce((sum, f) => sum + f.size, 0) + file.size;
      if (total > MAX_TOTAL_BYTES) {
        problem = `Your files would total ${formatBytes(
          total
        )}. Please keep them under ${formatBytes(MAX_TOTAL_BYTES)} combined.`;
        continue;
      }
      accepted.push(file);
    }

    setFiles(accepted);
    setErrors((prev) => ({ ...prev, documents: problem }));

    // Cleared so re-picking the same filename still fires a change event.
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setErrors((prev) => ({ ...prev, documents: "" }));
  }

  function validate() {
    const next: Record<string, string> = {};
    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const email = formData.email.trim();

    if (!name) next.name = "Name is required";
    if (!phone) next.phone = "Phone number is required";
    else if (!isValidPhone(phone))
      next.phone = "Please enter a valid phone number";
    if (!email) next.email = "Email is required";
    else if (!EMAIL_REGEX.test(email))
      next.email = "Please enter a valid email address";
    if (positions.length === 0)
      next.positions = "Please choose at least one position";
    if (wantsOther && !formData.otherPosition.trim())
      next.otherPosition = "Please tell us which role you're interested in";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (honeypot) return;
    // Guards against a double click or a second Enter press.
    if (status === "loading") return;

    setErrorMessage("");
    if (!validate()) return;

    setStatus("loading");

    try {
      // FormData rather than JSON, because the documents travel with it.
      const payload = new FormData();
      payload.append("name", formData.name.trim());
      payload.append("phone", formData.phone.trim());
      payload.append("email", formData.email.trim());
      if (wantsOther)
        payload.append("otherPosition", formData.otherPosition.trim());
      positions.forEach((p) => payload.append("positions", p));
      files.forEach((f) => payload.append("documents", f));
      payload.append("website", honeypot);

      const response = await fetch("/api/careers", {
        method: "POST",
        body: payload,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error ||
            "We couldn't submit your application. Please try again later."
        );
      }

      setStatus("success");
    } catch (err) {
      // Entries stay in state, so the applicant can correct and resubmit
      // without retyping. Files are the exception: browsers do not let a file
      // input be repopulated programmatically, so those must be re-chosen.
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        role="status"
        className="rounded-lg border border-gold/30 bg-charcoal-light p-8 text-center"
      >
        <p className="heading-sm text-gold">Application received.</p>
        <p className="mt-2 text-cream/80">
          Thanks for your interest in joining Toby! We&apos;ve received your
          application and will be in touch if there&apos;s a suitable
          opportunity.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-lg bg-charcoal-light p-6 md:p-8"
    >
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label
          htmlFor="careers-name"
          className="mb-2 block text-sm font-medium text-cream/90"
        >
          Full Name
        </label>
        <input
          id="careers-name"
          type="text"
          autoComplete="name"
          value={formData.name}
          onChange={(e) =>
            setFormData((p) => ({ ...p, name: e.target.value }))
          }
          disabled={status === "loading"}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "careers-name-error" : undefined}
          className={`${FIELD_CLASS} ${
            errors.name ? "border-burgundy" : "border-cream/20"
          }`}
          placeholder="Your full name"
        />
        {errors.name && (
          <p id="careers-name-error" className="mt-1 text-sm text-burgundy">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="careers-phone"
          className="mb-2 block text-sm font-medium text-cream/90"
        >
          Phone Number
        </label>
        <input
          id="careers-phone"
          type="tel"
          autoComplete="tel"
          value={formData.phone}
          onChange={(e) =>
            setFormData((p) => ({ ...p, phone: e.target.value }))
          }
          disabled={status === "loading"}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "careers-phone-error" : undefined}
          className={`${FIELD_CLASS} ${
            errors.phone ? "border-burgundy" : "border-cream/20"
          }`}
          placeholder="(555) 555-5555"
        />
        {errors.phone && (
          <p id="careers-phone-error" className="mt-1 text-sm text-burgundy">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="careers-email"
          className="mb-2 block text-sm font-medium text-cream/90"
        >
          Email
        </label>
        <input
          id="careers-email"
          type="email"
          autoComplete="email"
          value={formData.email}
          onChange={(e) =>
            setFormData((p) => ({ ...p, email: e.target.value }))
          }
          disabled={status === "loading"}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "careers-email-error" : undefined}
          className={`${FIELD_CLASS} ${
            errors.email ? "border-burgundy" : "border-cream/20"
          }`}
          placeholder="your@email.com"
        />
        {errors.email && (
          <p id="careers-email-error" className="mt-1 text-sm text-burgundy">
            {errors.email}
          </p>
        )}
      </div>

      {/* Multiple selection, so checkboxes in a labelled group. */}
      <fieldset
        aria-invalid={errors.positions ? true : undefined}
        aria-describedby={
          errors.positions ? "careers-positions-error" : undefined
        }
      >
        <legend className="mb-2 block text-sm font-medium text-cream/90">
          Position(s) You&apos;re Interested In
        </legend>
        <p className="mb-3 text-sm text-cream/60">
          Choose as many as you like.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {POSITIONS.map((position) => {
            const id = `careers-position-${position
              .toLowerCase()
              .replace(/[^a-z]+/g, "-")}`;
            return (
              <label
                key={position}
                htmlFor={id}
                className="flex cursor-pointer items-center gap-3 rounded-md border border-cream/20 bg-charcoal px-4 py-3 text-cream/90 transition-colors hover:border-cream/40"
              >
                <input
                  id={id}
                  type="checkbox"
                  checked={positions.includes(position)}
                  onChange={() => togglePosition(position)}
                  disabled={status === "loading"}
                  className="h-4 w-4 shrink-0 accent-gold"
                />
                <span className="text-sm">{position}</span>
              </label>
            );
          })}
        </div>
        {errors.positions && (
          <p
            id="careers-positions-error"
            className="mt-2 text-sm text-burgundy"
          >
            {errors.positions}
          </p>
        )}
      </fieldset>

      {wantsOther && (
        <div>
          <label
            htmlFor="careers-other"
            className="mb-2 block text-sm font-medium text-cream/90"
          >
            Which role?
          </label>
          <input
            id="careers-other"
            type="text"
            value={formData.otherPosition}
            onChange={(e) =>
              setFormData((p) => ({ ...p, otherPosition: e.target.value }))
            }
            disabled={status === "loading"}
            aria-invalid={errors.otherPosition ? true : undefined}
            aria-describedby={
              errors.otherPosition ? "careers-other-error" : undefined
            }
            className={`${FIELD_CLASS} ${
              errors.otherPosition ? "border-burgundy" : "border-cream/20"
            }`}
            placeholder="Tell us the role you have in mind"
          />
          {errors.otherPosition && (
            <p id="careers-other-error" className="mt-1 text-sm text-burgundy">
              {errors.otherPosition}
            </p>
          )}
        </div>
      )}

      <div>
        <label
          htmlFor="careers-documents"
          className="mb-2 block text-sm font-medium text-cream/90"
        >
          Résumé &amp; Cover Letter{" "}
          <span className="font-normal text-cream/50">(optional)</span>
        </label>
        <input
          ref={fileInputRef}
          id="careers-documents"
          type="file"
          multiple
          accept={FILE_ACCEPT_ATTRIBUTE}
          onChange={(e) => addFiles(e.target.files)}
          disabled={status === "loading" || files.length >= MAX_FILES}
          aria-describedby="careers-documents-hint"
          className="w-full cursor-pointer rounded-md border border-cream/20 bg-charcoal px-4 py-3 text-sm text-cream/90 file:mr-4 file:rounded file:border-0 file:bg-cream/10 file:px-4 file:py-2 file:text-sm file:text-cream hover:file:bg-cream/20 focus:outline-none focus:ring-2 focus:ring-gold disabled:opacity-60"
        />
        <p id="careers-documents-hint" className="mt-2 text-sm text-cream/60">
          {UPLOAD_HINT}
        </p>

        {files.length > 0 && (
          <ul className="mt-3 space-y-2">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${file.size}`}
                className="flex items-center justify-between gap-3 rounded-md border border-cream/15 bg-charcoal px-4 py-2.5"
              >
                <span className="min-w-0 text-sm text-cream/90">
                  <span className="block truncate">{file.name}</span>
                  <span className="text-cream/50">
                    {formatBytes(file.size)}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  disabled={status === "loading"}
                  className="shrink-0 rounded px-2 py-1 text-sm text-cream/70 underline transition-colors hover:text-cream focus:outline-none focus:ring-2 focus:ring-gold disabled:opacity-60"
                >
                  Remove
                  <span className="sr-only"> {file.name}</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {errors.documents && (
          <p role="alert" className="mt-2 text-sm text-burgundy">
            {errors.documents}
          </p>
        )}
      </div>

      <p className="text-sm leading-relaxed text-cream/60">
        The details and documents you send are used to review your employment
        inquiry and are shared only with the people involved in hiring at Toby
        Grill and Bar.
      </p>

      {status === "error" && errorMessage && (
        <p role="alert" className="text-sm text-burgundy">
          {errorMessage}
          {files.length > 0 && " Please re-attach your documents and resubmit."}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-md bg-gold px-6 py-3 font-sans font-medium text-charcoal transition-colors hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? "Submitting…" : "Submit Application"}
      </button>
    </motion.form>
  );
}
