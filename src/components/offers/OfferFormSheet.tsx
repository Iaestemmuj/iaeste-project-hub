import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";

import { ResponsiveSheet } from "@/components/offers/ResponsiveSheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { Offer, OfferType } from "@/data/offers";
import { isSafeApplyUrl } from "@/lib/offer-utils";
import type { OfferInput } from "@/services/offersService";

const text = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters`);

export const offerFormSchema = z
  .object({
    title: text(120),
    subtitle: text(160),
    country: text(80),
    offerCode: text(40),
    field: text(160),
    description: text(2000),
    duration: text(80),
    suitableYear: text(80),
    deadline: z
      .string()
      .trim()
      .refine((value) => value === "" || /^\d{4}-\d{2}-\d{2}$/.test(value), "Pick a valid date"),
    applyUrl: z
      .string()
      .trim()
      .max(500, "Keep this under 500 characters")
      .refine((value) => value === "" || isSafeApplyUrl(value), "Enter a full link starting with https://"),
    isActive: z.boolean(),
  })
  .refine((value) => value.title !== "" || value.country !== "", {
    message: "Add a title or a country",
    path: ["title"],
  });

type FormValues = z.infer<typeof offerFormSchema>;
type TextField = Exclude<keyof FormValues, "isActive">;

const emptyValues: FormValues = {
  title: "",
  subtitle: "",
  country: "",
  offerCode: "",
  field: "",
  description: "",
  duration: "",
  suitableYear: "",
  deadline: "",
  applyUrl: "",
  isActive: true,
};

function toValues(offer: Offer): FormValues {
  return {
    title: offer.title,
    subtitle: offer.subtitle ?? "",
    country: offer.country,
    offerCode: offer.offerCode,
    field: offer.field,
    description: offer.description,
    duration: offer.duration,
    suitableYear: offer.suitableYear,
    deadline: offer.deadline,
    applyUrl: offer.applyUrl,
    isActive: offer.isActive,
  };
}

interface OfferFormSheetProps {
  open: boolean;
  type: OfferType;
  /** The offer being edited, or null to add a new one. */
  offer: Offer | null;
  saving: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (input: OfferInput) => void;
}

const fields: { name: TextField; label: string; placeholder: string; kind?: "date" | "url" | "textarea"; wide?: boolean }[] = [
  { name: "title", label: "Title", placeholder: "e.g. Sample NP" },
  { name: "subtitle", label: "Subtitle", placeholder: "Optional second line" },
  { name: "country", label: "Country", placeholder: "e.g. Germany" },
  { name: "offerCode", label: "Offer code", placeholder: "e.g. DE-2026-1006-4" },
  { name: "field", label: "Field / branch", placeholder: "e.g. Computer Science", wide: true },
  { name: "duration", label: "Duration", placeholder: "e.g. 8–12 weeks" },
  { name: "suitableYear", label: "Suitable year", placeholder: "e.g. 3rd and 4th year" },
  { name: "deadline", label: "Deadline", placeholder: "", kind: "date" },
  { name: "applyUrl", label: "Application form link", placeholder: "https://forms.gle/…", kind: "url" },
  { name: "description", label: "Description", placeholder: "What members should know about this offer", kind: "textarea", wide: true },
];

export function OfferFormSheet({ open, type, offer, saving, error, onClose, onSubmit }: OfferFormSheetProps) {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});

  useEffect(() => {
    if (!open) return;
    setValues(offer ? toValues(offer) : emptyValues);
    setErrors({});
  }, [open, offer]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = offerFormSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<keyof FormValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormValues | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    const { subtitle, ...rest } = parsed.data;
    onSubmit({ ...rest, type, ...(subtitle ? { subtitle } : {}) });
  };

  const inputClass = "h-11 rounded-xl bg-card";

  return (
    <ResponsiveSheet
      open={open}
      onOpenChange={(next) => {
        if (!next && !saving) onClose();
      }}
      title={offer ? "Edit offer" : `Add ${type} offer`}
      description={
        offer ? "Changes show to members as soon as you save." : "Fill in what you know; the rest can be added later."
      }
      footer={
        <div className="flex flex-col gap-2">
          {error && (
            <p role="alert" className="text-sm font-medium text-destructive">
              {error}
            </p>
          )}
          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="inline-flex h-11 items-center justify-center rounded-full border border-royal/30 px-5 text-sm font-semibold text-navy transition-colors hover:bg-mist disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="offer-form"
              disabled={saving}
              data-loading={saving}
              className="btn-liquid inline-flex h-11 min-w-32 items-center justify-center rounded-full px-6 text-sm font-bold"
            >
              {saving ? (
                <span className="liquid-dots" aria-label="Saving">
                  <span />
                  <span />
                  <span />
                </span>
              ) : offer ? (
                "Save changes"
              ) : (
                "Add offer"
              )}
            </button>
          </div>
        </div>
      }
    >
      <form id="offer-form" onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {fields.map((field) => {
          const id = `offer-${field.name}`;
          const message = errors[field.name];
          const common = {
            id,
            value: values[field.name],
            placeholder: field.placeholder,
            "aria-invalid": message ? true : undefined,
            "aria-describedby": message ? `${id}-error` : undefined,
          };
          const update = (value: string) => setValues((prev) => ({ ...prev, [field.name]: value }));
          return (
            <div key={field.name} className={field.wide ? "sm:col-span-2" : undefined}>
              <Label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
                {field.label}
              </Label>
              {field.kind === "textarea" ? (
                <Textarea
                  {...common}
                  rows={4}
                  className="rounded-xl bg-card"
                  onChange={(event) => update(event.target.value)}
                />
              ) : (
                <Input
                  {...common}
                  type={field.kind === "date" ? "date" : field.kind === "url" ? "url" : "text"}
                  inputMode={field.kind === "url" ? "url" : undefined}
                  className={inputClass}
                  onChange={(event) => update(event.target.value)}
                />
              )}
              {message && (
                <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-destructive">
                  {message}
                </p>
              )}
            </div>
          );
        })}
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-mist/60 px-4 py-3 sm:col-span-2">
          <div className="min-w-0">
            <Label htmlFor="offer-active" className="text-sm font-semibold text-navy">
              Visible to members
            </Label>
            <p className="text-xs text-muted-foreground">Turn off to hide this offer without deleting it.</p>
          </div>
          <Switch
            id="offer-active"
            checked={values.isActive}
            onCheckedChange={(checked) => setValues((prev) => ({ ...prev, isActive: checked }))}
          />
        </div>
      </form>
    </ResponsiveSheet>
  );
}
