import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import { Plus, Search, ShieldCheck, X } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { OfferCard, OfferCardSkeleton } from "@/components/offers/OfferCard";
import { OfferDetailsSheet } from "@/components/offers/OfferDetailsSheet";
import { OfferFormSheet } from "@/components/offers/OfferFormSheet";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAuth } from "@/context/AuthContext";
import type { Offer, OfferType } from "@/data/offers";
import { filterOffers, offerHeading, uniqueValues, type OfferFilters } from "@/lib/offer-utils";
import { cn } from "@/lib/utils";
import { offersService, type OfferInput } from "@/services/offersService";

interface OffersBoardProps {
  type: OfferType;
  /** When given, the search bar and country / branch chips are shown. */
  filters?: OfferFilters;
  onFiltersChange?: (filters: OfferFilters) => void;
}

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-9 items-center rounded-full px-3.5 py-1.5 text-left text-sm font-semibold transition-colors",
        active
          ? "bg-liquid text-primary-foreground shadow-soft"
          : "border border-royal/20 bg-card/80 text-navy hover:border-royal/50 hover:bg-mist",
      )}
    >
      {label}
    </button>
  );
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

export function OffersBoard({ type, filters, onFiltersChange }: OffersBoardProps) {
  const { user, isAdmin } = useAuth();
  const queryClient = useQueryClient();

  const [viewing, setViewing] = useState<Offer | null>(null);
  const [form, setForm] = useState<{ open: boolean; offer: Offer | null }>({ open: false, offer: null });
  const [deleting, setDeleting] = useState<Offer | null>(null);

  const query = useQuery({
    queryKey: ["offers", type, user?.role ?? "member"],
    queryFn: () => offersService.getOffers(type),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["offers"] });

  const saveMutation = useMutation({
    mutationFn: (input: OfferInput) =>
      form.offer ? offersService.updateOffer(form.offer.id, input) : offersService.addOffer(input),
    onSuccess: async () => {
      await invalidate();
      toast.success(form.offer ? "Offer updated" : "Offer added");
      setForm((prev) => ({ ...prev, open: false }));
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => offersService.deleteOffer(id),
    onSuccess: async () => {
      await invalidate();
      toast.success("Offer deleted");
      setDeleting(null);
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  const offers = useMemo(() => query.data ?? [], [query.data]);
  const hasFilters = filters !== undefined && onFiltersChange !== undefined;
  const countries = useMemo(() => uniqueValues(offers, "country"), [offers]);
  const branches = useMemo(() => uniqueValues(offers, "field"), [offers]);
  const visible = useMemo(() => (filters ? filterOffers(offers, filters) : offers), [offers, filters]);
  const filtersActive = Boolean(filters && (filters.q || filters.country || filters.branch));
  const hiddenCount = offers.filter((offer) => !offer.isActive).length;

  const setFilter = (patch: OfferFilters) => {
    if (!filters || !onFiltersChange) return;
    onFiltersChange({ ...filters, ...patch });
  };

  const openForm = (offer: Offer | null) => {
    saveMutation.reset();
    setForm({ open: true, offer });
  };

  return (
    <section aria-label="Offers" className="space-y-5">
      {isAdmin && (
        <div className="glass grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-3xl px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="bg-liquid flex size-10 shrink-0 items-center justify-center rounded-2xl text-primary-foreground">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-navy">Admin panel</p>
              <p className="text-xs text-muted-foreground">
                {offers.length} {offers.length === 1 ? "offer" : "offers"}
                {hiddenCount > 0 ? ` · ${hiddenCount} hidden from members` : ""}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openForm(null)}
            className="btn-liquid inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-bold sm:px-5"
          >
            <Plus className="size-4" aria-hidden="true" /> Add offer
          </button>
        </div>
      )}

      {hasFilters && (
        <div className="surface space-y-4 rounded-3xl p-4 sm:p-5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-royal"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filters.q ?? ""}
              onChange={(event) => setFilter({ q: event.target.value })}
              placeholder="Search country, code or field"
              aria-label="Search offers"
              maxLength={80}
              className="h-12 w-full rounded-full border border-input bg-card pr-4 pl-11 text-[0.95rem] text-navy placeholder:text-muted-foreground focus-visible:border-royal focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-royal/20"
            />
          </div>
          {countries.length > 0 && (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:items-start">
              <p className="pt-1.5 text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">Country</p>
              <div className="flex flex-wrap gap-2">
                <Chip label="All" active={!filters.country} onClick={() => setFilter({ country: "" })} />
                {countries.map((country) => (
                  <Chip
                    key={country}
                    label={country}
                    active={filters.country === country}
                    onClick={() => setFilter({ country: filters.country === country ? "" : country })}
                  />
                ))}
              </div>
            </div>
          )}
          {branches.length > 0 && (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:items-start">
              <p className="pt-1.5 text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase">Branch</p>
              <div className="flex flex-wrap gap-2">
                <Chip label="All" active={!filters.branch} onClick={() => setFilter({ branch: "" })} />
                {branches.map((branch) => (
                  <Chip
                    key={branch}
                    label={branch}
                    active={filters.branch === branch}
                    onClick={() => setFilter({ branch: filters.branch === branch ? "" : branch })}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {query.isPending ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading offers">
          <OfferCardSkeleton />
          <OfferCardSkeleton />
          <OfferCardSkeleton />
        </div>
      ) : query.isError ? (
        <div className="surface rounded-3xl p-8 text-center">
          <p className="text-lg font-bold text-navy">The offers could not be loaded</p>
          <p className="mt-1 text-sm text-muted-foreground">Check your connection and try again.</p>
          <button
            type="button"
            onClick={() => void query.refetch()}
            className="btn-liquid mt-5 inline-flex h-11 items-center rounded-full px-6 text-sm font-bold"
          >
            Try again
          </button>
        </div>
      ) : visible.length === 0 ? (
        <div className="surface rounded-3xl p-8 text-center">
          <p className="text-lg font-bold text-navy">
            {filtersActive ? "No offers match your search" : "No offers here yet"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {filtersActive
              ? "Try a different word or clear the filters."
              : isAdmin
                ? "Add the first offer with the button above."
                : "New offers will appear here as soon as they are released."}
          </p>
          {filtersActive && onFiltersChange && (
            <button
              type="button"
              onClick={() => onFiltersChange({})}
              className="mt-5 inline-flex h-11 items-center gap-1.5 rounded-full border border-royal/30 bg-card px-5 text-sm font-semibold text-royal transition-colors hover:bg-mist"
            >
              <X className="size-4" aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((offer, index) => (
              <OfferCard
                key={offer.id}
                offer={offer}
                index={index}
                isAdmin={isAdmin}
                onView={setViewing}
                onEdit={openForm}
                onDelete={setDeleting}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      <OfferDetailsSheet offer={viewing} onClose={() => setViewing(null)} />

      {isAdmin && (
        <>
          <OfferFormSheet
            open={form.open}
            type={type}
            offer={form.offer}
            saving={saveMutation.isPending}
            error={saveMutation.isError ? errorMessage(saveMutation.error) : null}
            onClose={() => setForm((prev) => ({ ...prev, open: false }))}
            onSubmit={(input) => saveMutation.mutate(input)}
          />
          <AlertDialog
            open={deleting !== null}
            onOpenChange={(open) => {
              if (!open && !deleteMutation.isPending) setDeleting(null);
            }}
          >
            <AlertDialogContent className="rounded-3xl">
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this offer?</AlertDialogTitle>
                <AlertDialogDescription>
                  {deleting ? `"${offerHeading(deleting)}" will be removed for everyone. This cannot be undone.` : ""}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="rounded-full" disabled={deleteMutation.isPending}>
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  className="rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  disabled={deleteMutation.isPending}
                  onClick={(event) => {
                    event.preventDefault();
                    if (deleting) deleteMutation.mutate(deleting.id);
                  }}
                >
                  {deleteMutation.isPending ? "Deleting…" : "Delete offer"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}
    </section>
  );
}
