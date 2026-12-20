/**
 * Offers data layer. Pages and components call only the functions exported
 * here. Today the adapter reads the local seed (src/data/offers.ts) and keeps
 * admin edits in this browser's storage; to move to Firestore, write an
 * OffersAdapter and call setOffersAdapter() once (see src/lib/firebase.ts).
 *
 * The admin checks below only keep the UI honest. Real protection has to be
 * Firestore security rules once the data lives on a server.
 */
import { seedOffers, type Offer, type OfferType } from "@/data/offers";
import { getCurrentUser } from "@/services/authService";

export type { Offer, OfferType };

export type OfferInput = Omit<Offer, "id">;

export interface OffersAdapter {
  list(): Promise<Offer[]>;
  add(input: OfferInput): Promise<Offer>;
  update(id: string, patch: Partial<OfferInput>): Promise<Offer>;
  remove(id: string): Promise<void>;
}

export class OffersError extends Error {
  readonly code: "forbidden" | "not-found" | "invalid";

  constructor(code: "forbidden" | "not-found" | "invalid", message: string) {
    super(message);
    this.name = "OffersError";
    this.code = code;
  }
}

const STORAGE_KEY = "iaeste-lc-muj.offers.v1";
const MOCK_DELAY_MS = 350;

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function newId(type: OfferType): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
  return `${type.toLowerCase()}-${random}`;
}

export function createLocalOffersAdapter(delayMs: number = MOCK_DELAY_MS): OffersAdapter {
  let cache: Offer[] | null = null;

  const load = (): Offer[] => {
    if (cache) return cache;
    let stored: Offer[] | null = null;
    if (typeof window !== "undefined") {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const parsed: unknown = raw ? JSON.parse(raw) : null;
        if (Array.isArray(parsed)) stored = parsed as Offer[];
      } catch {
        stored = null;
      }
    }
    cache = stored ?? seedOffers.map((offer) => ({ ...offer }));
    return cache;
  };

  const save = (offers: Offer[]) => {
    cache = offers;
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(offers));
    } catch {
      // Storage unavailable: edits last until the tab closes.
    }
  };

  return {
    async list() {
      await wait(delayMs);
      return load().map((offer) => ({ ...offer }));
    },
    async add(input) {
      await wait(delayMs);
      const offer: Offer = { ...input, id: newId(input.type) };
      save([offer, ...load()]);
      return { ...offer };
    },
    async update(id, patch) {
      await wait(delayMs);
      const offers = load();
      const existing = offers.find((offer) => offer.id === id);
      if (!existing) throw new OffersError("not-found", "This offer no longer exists.");
      const updated: Offer = { ...existing, ...patch, id };
      save(offers.map((offer) => (offer.id === id ? updated : offer)));
      return { ...updated };
    },
    async remove(id) {
      await wait(delayMs);
      const offers = load();
      if (!offers.some((offer) => offer.id === id)) {
        throw new OffersError("not-found", "This offer no longer exists.");
      }
      save(offers.filter((offer) => offer.id !== id));
    },
  };
}

let adapter: OffersAdapter | null = null;

function getAdapter(): OffersAdapter {
  adapter ??= createLocalOffersAdapter();
  return adapter;
}

/** Swap the data source (for example to Firestore). Call once, before first use. */
export function setOffersAdapter(next: OffersAdapter): void {
  adapter = next;
}

function isAdmin(): boolean {
  return getCurrentUser()?.role === "admin";
}

function requireAdmin(): void {
  if (!isAdmin()) {
    throw new OffersError("forbidden", "Only admins can change offers.");
  }
}

/** Members get active offers only; admins also get the hidden ones. */
export async function getOffers(type: OfferType): Promise<Offer[]> {
  const offers = await getAdapter().list();
  const admin = isAdmin();
  return offers.filter((offer) => offer.type === type && (admin || offer.isActive));
}

export async function getOfferById(id: string): Promise<Offer | null> {
  const offers = await getAdapter().list();
  const offer = offers.find((item) => item.id === id);
  if (!offer) return null;
  return offer.isActive || isAdmin() ? offer : null;
}

export async function addOffer(input: OfferInput): Promise<Offer> {
  requireAdmin();
  return getAdapter().add(input);
}

export async function updateOffer(id: string, patch: Partial<OfferInput>): Promise<Offer> {
  requireAdmin();
  return getAdapter().update(id, patch);
}

export async function deleteOffer(id: string): Promise<void> {
  requireAdmin();
  return getAdapter().remove(id);
}

export const offersService = { getOffers, getOfferById, addOffer, updateOffer, deleteOffer };
