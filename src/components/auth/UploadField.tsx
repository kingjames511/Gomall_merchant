import { useId, useRef } from "react";

interface UploadFieldProps {
  label: string;
  file: File | null;
  onFile: (file: File | null) => void;
  error?: string;
  /** Figma renders these labels at 14px. */
  labelSize?: 14 | 16;
}

/**
 * The dashed box is a label wrapping a hidden input — Figma has no button state.
 * shortcut: backend /merchants/documents only accepts cac|national_id|passport, so
 * these six files are validated and held in state but never uploaded.
 */
export function UploadField({ label, file, onFile, error, labelSize = 14 }: UploadFieldProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="flex min-h-5 items-center text-label"
        style={{ fontSize: labelSize }}
      >
        <span className="font-medium leading-[1.45]">{label}</span>
        <span className="ml-1 text-required">*</span>
      </label>
      <button
        type="button"
        onClick={() => input.current?.click()}
        className={`flex h-32 sm:h-37.25 w-full flex-col items-center justify-center rounded-[10px] border border-dashed bg-upload-bg px-3 sm:px-4 text-center transition-colors ${
          error ? "border-required" : "border-upload-line hover:border-primary"
        }`}
      >
        <span className="flex items-center gap-2">
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-upload-icon-line bg-upload-icon-bg">
            <img src="/assets/icon-document-upload.svg" alt="" className="size-4" />
          </span>
          <span className="flex flex-col gap-1">
            <span className="font-lato max-w-40 wrap-break-word text-[14px] font-medium text-upload-title sm:max-w-none">
              {file ? file.name : "Upload Image"}
            </span>
            <span className="font-lato text-[12px] leading-6 font-medium text-upload-hint">
              {file ? "Tap to replace —" : "Drag & drop your image "}
              <span className="font-lato text-[12px] leading-6 font-medium text-upload-action">
                {file ? "Remove" : "choose file"}
              </span>
            </span>
          </span>
        </span>
      </button>
      <input
        ref={input}
        id={id}
        type="file"
        accept="image/*,.pdf"
        className="sr-only"
        onChange={(e) => {
          const next = e.target.files?.[0] ?? null;
          if (!next) {
            onFile(null);
            return;
          }
          onFile(next);
        }}
      />
      {file && (
        <button
          type="button"
          onClick={() => {
            onFile(null);
            if (input.current) input.current.value = "";
          }}
          className="self-start text-[12px] font-medium text-primary underline"
        >
          Remove file
        </button>
      )}
      {error && (
        <p className="text-[12px] leading-[1.45] text-required" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
