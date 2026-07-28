"use client";

import { useActionState, useEffect, useRef } from "react";
import { Upload } from "lucide-react";
import { uploadDocumentAction } from "@/app/actions/documents";
import type { FormState } from "@/lib/form";

const initial: FormState = {};

export default function UploadForm({
  applicationId,
  requirementId,
  label = "Upload",
}: {
  applicationId: string;
  requirementId?: string;
  label?: string;
}) {
  const [state, action, pending] = useActionState(uploadDocumentAction, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={action} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="applicationId" value={applicationId} />
      {requirementId && (
        <input type="hidden" name="requirementId" value={requirementId} />
      )}
      <input
        type="file"
        name="file"
        required
        accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
        className="max-w-full text-xs text-slate-600 file:mr-3 file:rounded-full file:border-0 file:bg-ivory file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-navy-900 hover:file:bg-slate-200"
      />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-navy-700 disabled:opacity-60"
      >
        <Upload className="size-3.5" aria-hidden />
        {pending ? "Uploading…" : label}
      </button>
      {state.error && (
        <span className="text-xs font-medium text-red-600">{state.error}</span>
      )}
    </form>
  );
}
