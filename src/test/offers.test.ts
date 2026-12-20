import { beforeEach, describe, expect, it } from "vitest";

import { seedOffers } from "@/data/offers";
import { filterOffers, isSafeApplyUrl } from "@/lib/offer-utils";
import { createMockAuthAdapter, setAuthAdapter } from "@/services/authService";
import {
  addOffer,
  createLocalOffersAdapter,
  deleteOffer,
  getOffers,
  setOffersAdapter,
  updateOffer,
  type OfferInput,
} from "@/services/offersService";

const newOffer: OfferInput = {
  type: "COBE",
  country: "Poland",
  offerCode: "PL-2026-1",
  title: "",
  field: "Civil Engineering",
  description: "",
  duration: "",
  suitableYear: "",
  deadline: "",
  applyUrl: "https://forms.gle/example",
  isActive: false,
};

describe("offers", () => {
  const auth = createMockAuthAdapter(0);

  beforeEach(async () => {
    window.localStorage.clear();
    setAuthAdapter(auth);
    setOffersAdapter(createLocalOffersAdapter(0));
    await auth.logout();
  });

  it("seeds one AC offer and two COBE offers", async () => {
    await auth.login("demo001", "demo123");
    expect((await getOffers("AC")).map((o) => o.title)).toEqual(["Sample NP"]);
    expect((await getOffers("COBE")).map((o) => o.offerCode)).toEqual(["CZ-2026-100011", "DE-2026-1006-4"]);
  });

  it("lets only admins add, edit and delete offers", async () => {
    await auth.login("demo001", "demo123");
    await expect(addOffer(newOffer)).rejects.toThrow("Only admins can change offers.");
    await expect(updateOffer("ac-sample-np", { title: "x" })).rejects.toThrow("Only admins");
    await expect(deleteOffer("ac-sample-np")).rejects.toThrow("Only admins");

    await auth.logout();
    await auth.login("admin001", "admin123");
    const created = await addOffer(newOffer);
    await updateOffer(created.id, { country: "Poland (Warsaw)" });
    expect((await getOffers("COBE")).find((o) => o.id === created.id)?.country).toBe("Poland (Warsaw)");
    await deleteOffer(created.id);
    expect((await getOffers("COBE")).some((o) => o.id === created.id)).toBe(false);
  });

  it("hides inactive offers from members but not from admins", async () => {
    await auth.login("admin001", "admin123");
    await addOffer(newOffer);
    expect(await getOffers("COBE")).toHaveLength(3);
    await auth.logout();
    await auth.login("demo001", "demo123");
    expect(await getOffers("COBE")).toHaveLength(2);
  });

  it("filters COBE offers by search text, country and branch", () => {
    const cobe = seedOffers.filter((o) => o.type === "COBE");
    expect(filterOffers(cobe, { q: "cz-2026" }).map((o) => o.country)).toEqual(["Czech Republic"]);
    expect(filterOffers(cobe, { country: "Germany" }).map((o) => o.offerCode)).toEqual(["DE-2026-1006-4"]);
    expect(filterOffers(cobe, { branch: "Computer Science" }).map((o) => o.country)).toEqual(["Czech Republic"]);
    expect(filterOffers(cobe, { country: "Germany", branch: "Computer Science" })).toEqual([]);
  });

  it("only opens http(s) apply links", () => {
    expect(isSafeApplyUrl("https://forms.gle/abc")).toBe(true);
    expect(isSafeApplyUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeApplyUrl("")).toBe(false);
  });
});
